"use client";

import Link from "next/link";
import Script from "next/script";
import { useMemo, useState } from "react";
import type { SyllabusEntry } from "@/lib/syllabus";

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => {
      open: () => void;
      on: (event: string, callback: (response: unknown) => void) => void;
    };
  }
}

type AccessState = {
  hasAccess: boolean;
  isTrialActive: boolean;
  daysLeft: number;
  reason: "active_subscription" | "trial" | "expired";
};

type SyllabusAccessClientProps = {
  syllabus: SyllabusEntry;
  isAuthenticated: boolean;
  userName?: string;
  access?: AccessState;
};

export function SyllabusAccessClient({ syllabus, isAuthenticated, userName, access }: SyllabusAccessClientProps) {
  const [isPaying, setIsPaying] = useState(false);
  const [paymentMessage, setPaymentMessage] = useState<string>("");

  const nextLoginUrl = useMemo(() => `/auth?next=/syllabus/${syllabus.id}`, [syllabus.id]);

  const startPayment = async () => {
    setIsPaying(true);
    setPaymentMessage("");

    try {
      const orderRes = await fetch("/api/payments/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({})
      });

      const orderData = (await orderRes.json()) as {
        orderId?: string;
        amount?: number;
        currency?: string;
        keyId?: string;
        error?: string;
      };

      if (!orderRes.ok || !orderData.orderId || !orderData.keyId || !orderData.amount || !orderData.currency) {
        throw new Error(orderData.error ?? "Unable to create payment order");
      }

      if (!window.Razorpay) {
        throw new Error("Razorpay SDK not loaded");
      }

      const rz = new window.Razorpay({
        key: orderData.keyId,
        amount: orderData.amount,
        currency: orderData.currency,
        name: "Online Compiler",
        description: "Syllabus Pro Access",
        order_id: orderData.orderId,
        handler: async (response: Record<string, unknown>) => {
          const verifyRes = await fetch("/api/payments/verify", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
              payload: response
            })
          });

          const verifyData = (await verifyRes.json()) as { error?: string };

          if (!verifyRes.ok) {
            throw new Error(verifyData.error ?? "Payment verification failed");
          }

          setPaymentMessage("Payment successful. Reloading access...");
          window.location.reload();
        },
        prefill: {
          name: userName ?? ""
        },
        theme: {
          color: "#1f67ff"
        }
      });

      rz.on("payment.failed", () => {
        setPaymentMessage("Payment failed. Please retry.");
      });

      rz.open();
    } catch (error) {
      setPaymentMessage(error instanceof Error ? error.message : "Unable to start payment");
    } finally {
      setIsPaying(false);
    }
  };

  if (isAuthenticated && access?.hasAccess) {
    return (
      <div>
        {access.reason === "trial" ? (
          <p className="trial-banner">Free trial active: {access.daysLeft} day(s) remaining.</p>
        ) : (
          <p className="trial-banner">Paid subscription active.</p>
        )}
      </div>
    );
  }

  return (
    <section className="paywall-card">
      <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="lazyOnload" />
      <h3>Syllabus Access Locked</h3>
      {!isAuthenticated ? (
        <>
          <p>7 din ka free trial lene ke liye login/signup karein.</p>
          <Link href={nextLoginUrl} className="run-btn">
            Login / Signup
          </Link>
        </>
      ) : (
        <>
          <p>Free trial expire ho gaya hai. Full syllabus dekhne ke liye payment karein.</p>
          <button type="button" className="run-btn" onClick={startPayment} disabled={isPaying}>
            {isPaying ? "Processing..." : "Buy Pro Plan"}
          </button>
        </>
      )}
      {paymentMessage ? <p className="db-error">{paymentMessage}</p> : null}
    </section>
  );
}

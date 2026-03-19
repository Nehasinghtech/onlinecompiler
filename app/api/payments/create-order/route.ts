import { NextRequest, NextResponse } from "next/server";
import { randomUUID } from "node:crypto";
import { connectToDatabase } from "@/lib/db";
import { getAuthUserFromRequest } from "@/lib/auth";
import { Payment } from "@/lib/models/payment";

type CreateOrderBody = {
  amount?: number;
  currency?: string;
};

const getRazorpayConfig = () => {
  const keyId = process.env.RAZORPAY_KEY_ID;
  const keySecret = process.env.RAZORPAY_KEY_SECRET;
  if (!keyId || !keySecret) {
    throw new Error("Missing Razorpay keys");
  }
  return { keyId, keySecret };
};

export async function POST(req: NextRequest) {
  const user = await getAuthUserFromRequest(req);
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = (await req.json()) as CreateOrderBody;
  const amount = Number(body.amount ?? process.env.PRO_PLAN_AMOUNT ?? 49900);
  const currency = (body.currency ?? "INR").toUpperCase();

  if (!Number.isFinite(amount) || amount <= 0) {
    return NextResponse.json({ error: "Invalid amount" }, { status: 400 });
  }

  let keyId: string;
  let keySecret: string;

  try {
    ({ keyId, keySecret } = getRazorpayConfig());
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Payment not configured" }, { status: 503 });
  }

  const receipt = `receipt_${randomUUID()}`;
  const auth = Buffer.from(`${keyId}:${keySecret}`).toString("base64");

  const orderRes = await fetch("https://api.razorpay.com/v1/orders", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Basic ${auth}`
    },
    body: JSON.stringify({
      amount,
      currency,
      receipt,
      notes: {
        userId: user._id.toString(),
        email: user.email
      }
    })
  });

  const orderData = await orderRes.json();

  if (!orderRes.ok || !orderData?.id) {
    return NextResponse.json({ error: "Unable to create payment order", details: orderData }, { status: 502 });
  }

  await connectToDatabase();
  await Payment.create({
    userId: user._id,
    orderId: orderData.id,
    amount,
    currency,
    status: "pending",
    raw: orderData
  });

  return NextResponse.json({
    orderId: orderData.id,
    amount,
    currency,
    keyId
  });
}

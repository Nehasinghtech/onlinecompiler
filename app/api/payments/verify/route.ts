import { NextRequest, NextResponse } from "next/server";
import { createHmac, timingSafeEqual } from "node:crypto";
import { connectToDatabase } from "@/lib/db";
import { getAuthUserFromRequest } from "@/lib/auth";
import { Payment } from "@/lib/models/payment";
import { User } from "@/lib/models/user";

type VerifyBody = {
  razorpay_order_id?: string;
  razorpay_payment_id?: string;
  razorpay_signature?: string;
  method?: string;
  payload?: unknown;
};

export async function POST(req: NextRequest) {
  const user = await getAuthUserFromRequest(req);
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = (await req.json()) as VerifyBody;

  if (!body.razorpay_order_id || !body.razorpay_payment_id || !body.razorpay_signature) {
    return NextResponse.json({ error: "Invalid payment payload" }, { status: 400 });
  }

  const secret = process.env.RAZORPAY_KEY_SECRET;
  if (!secret) {
    return NextResponse.json({ error: "Missing Razorpay secret" }, { status: 503 });
  }

  const data = `${body.razorpay_order_id}|${body.razorpay_payment_id}`;
  const generated = createHmac("sha256", secret).update(data).digest("hex");
  const providedBuffer = Buffer.from(body.razorpay_signature);
  const generatedBuffer = Buffer.from(generated);

  if (
    providedBuffer.length !== generatedBuffer.length ||
    !timingSafeEqual(providedBuffer, generatedBuffer)
  ) {
    return NextResponse.json({ error: "Payment signature mismatch" }, { status: 400 });
  }

  await connectToDatabase();

  const payment = await Payment.findOne({ orderId: body.razorpay_order_id, userId: user._id });

  if (!payment) {
    return NextResponse.json({ error: "Order not found" }, { status: 404 });
  }

  payment.status = "paid";
  payment.paymentId = body.razorpay_payment_id;
  payment.signature = body.razorpay_signature;
  payment.method = body.method ?? "";
  payment.raw = body.payload ?? body;
  await payment.save();

  await User.findByIdAndUpdate(user._id, {
    subscriptionStatus: "active",
    subscriptionActivatedAt: new Date()
  });

  return NextResponse.json({ success: true });
}

import { Schema, model, models, Types, type InferSchemaType } from "mongoose";

const paymentSchema = new Schema(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    provider: {
      type: String,
      enum: ["razorpay"],
      default: "razorpay"
    },
    orderId: {
      type: String,
      required: true,
      unique: true
    },
    paymentId: {
      type: String,
      default: null
    },
    signature: {
      type: String,
      default: null
    },
    amount: {
      type: Number,
      required: true
    },
    currency: {
      type: String,
      default: "INR"
    },
    status: {
      type: String,
      enum: ["pending", "paid", "failed"],
      default: "pending"
    },
    method: {
      type: String,
      default: ""
    },
    raw: {
      type: Schema.Types.Mixed,
      default: null
    }
  },
  { timestamps: true }
);

export type PaymentDocument = InferSchemaType<typeof paymentSchema> & {
  _id: string;
  userId: Types.ObjectId;
};

export const Payment = models.Payment || model("Payment", paymentSchema);

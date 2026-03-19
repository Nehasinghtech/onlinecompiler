import { model, models, Schema, type InferSchemaType } from "mongoose";

const userSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    },
    image: {
      type: String,
      default: ""
    },
    passwordHash: {
      type: String,
      default: null
    },
    googleSub: {
      type: String,
      default: null
    },
    providers: {
      type: [String],
      default: []
    },
    trialStartAt: {
      type: Date,
      required: true
    },
    trialEndsAt: {
      type: Date,
      required: true
    },
    subscriptionStatus: {
      type: String,
      enum: ["trial", "active", "expired"],
      default: "trial"
    },
    subscriptionActivatedAt: {
      type: Date,
      default: null
    }
  },
  {
    timestamps: true
  }
);

export type UserDocument = InferSchemaType<typeof userSchema> & {
  _id: string;
};

export const User = models.User || model("User", userSchema);

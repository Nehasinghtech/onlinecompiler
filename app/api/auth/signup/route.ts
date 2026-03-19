import { NextRequest, NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/db";
import { User } from "@/lib/models/user";
import { getTrialEndDate, hashPassword, setAuthCookie, signAuthToken } from "@/lib/auth";

type SignupBody = {
  name?: string;
  email?: string;
  password?: string;
};

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as SignupBody;
    const name = body.name?.trim();
    const email = body.email?.trim().toLowerCase();
    const password = body.password?.trim();

    if (!name || !email || !password) {
      return NextResponse.json({ error: "Name, email and password are required" }, { status: 400 });
    }

    if (password.length < 6) {
      return NextResponse.json({ error: "Password must be at least 6 characters" }, { status: 400 });
    }

    await connectToDatabase();

    const existing = await User.findOne({ email }).lean();
    if (existing) {
      return NextResponse.json({ error: "Email already registered" }, { status: 409 });
    }

    const now = new Date();
    const user = await User.create({
      name,
      email,
      passwordHash: hashPassword(password),
      providers: ["credentials"],
      trialStartAt: now,
      trialEndsAt: getTrialEndDate(now),
      subscriptionStatus: "trial"
    });

    const token = signAuthToken({
      userId: user._id.toString(),
      email: user.email,
      name: user.name
    });

    const res = NextResponse.json({
      user: {
        id: user._id.toString(),
        name: user.name,
        email: user.email,
        trialEndsAt: user.trialEndsAt,
        subscriptionStatus: user.subscriptionStatus
      }
    });

    setAuthCookie(res, token);
    return res;
  } catch (error) {
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : "Signup failed"
      },
      { status: 500 }
    );
  }
}

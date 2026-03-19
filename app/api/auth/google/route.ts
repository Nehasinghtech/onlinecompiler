import { NextRequest, NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/db";
import { User } from "@/lib/models/user";
import { getTrialEndDate, setAuthCookie, signAuthToken } from "@/lib/auth";

type GoogleLoginBody = {
  credential?: string;
};

type GoogleTokenInfo = {
  sub: string;
  email: string;
  name?: string;
  picture?: string;
  aud?: string;
};

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as GoogleLoginBody;

    if (!body.credential) {
      return NextResponse.json({ error: "Missing Google credential" }, { status: 400 });
    }

    const tokenInfoRes = await fetch(`https://oauth2.googleapis.com/tokeninfo?id_token=${body.credential}`, {
      method: "GET",
      cache: "no-store"
    });

    if (!tokenInfoRes.ok) {
      return NextResponse.json({ error: "Google token validation failed" }, { status: 401 });
    }

    const tokenInfo = (await tokenInfoRes.json()) as GoogleTokenInfo;

    if (!tokenInfo.email || !tokenInfo.sub) {
      return NextResponse.json({ error: "Invalid Google user data" }, { status: 401 });
    }

    const allowedAudience = process.env.GOOGLE_CLIENT_ID;
    if (allowedAudience && tokenInfo.aud !== allowedAudience) {
      return NextResponse.json({ error: "Google client mismatch" }, { status: 401 });
    }

    await connectToDatabase();

    let user = await User.findOne({ email: tokenInfo.email });

    if (!user) {
      const now = new Date();
      user = await User.create({
        name: tokenInfo.name || tokenInfo.email.split("@")[0],
        email: tokenInfo.email,
        image: tokenInfo.picture || "",
        googleSub: tokenInfo.sub,
        providers: ["google"],
        trialStartAt: now,
        trialEndsAt: getTrialEndDate(now),
        subscriptionStatus: "trial"
      });
    } else {
      const providers = new Set<string>([...(user.providers ?? []), "google"]);
      user.googleSub = tokenInfo.sub;
      user.image = tokenInfo.picture || user.image;
      user.providers = [...providers];
      if (!user.trialStartAt || !user.trialEndsAt) {
        const now = new Date();
        user.trialStartAt = now;
        user.trialEndsAt = getTrialEndDate(now);
        user.subscriptionStatus = user.subscriptionStatus ?? "trial";
      }
      await user.save();
    }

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
        image: user.image,
        trialEndsAt: user.trialEndsAt,
        subscriptionStatus: user.subscriptionStatus
      }
    });

    setAuthCookie(res, token);
    return res;
  } catch (error) {
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : "Google login failed"
      },
      { status: 500 }
    );
  }
}

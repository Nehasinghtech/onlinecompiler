import { NextRequest, NextResponse } from "next/server";
import { getAuthUserFromRequest } from "@/lib/auth";
import { getAccessState } from "@/lib/subscription";

export async function GET(req: NextRequest) {
  const user = await getAuthUserFromRequest(req);

  if (!user) {
    return NextResponse.json({ user: null });
  }

  const access = getAccessState(user);

  return NextResponse.json({
    user: {
      id: user._id.toString(),
      name: user.name,
      email: user.email,
      image: user.image,
      trialEndsAt: user.trialEndsAt,
      subscriptionStatus: user.subscriptionStatus,
      access
    }
  });
}

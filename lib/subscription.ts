import type { UserDocument } from "@/lib/models/user";

export type AccessState = {
  hasAccess: boolean;
  isTrialActive: boolean;
  daysLeft: number;
  reason: "active_subscription" | "trial" | "expired";
};

export const getAccessState = (user: Pick<UserDocument, "trialEndsAt" | "subscriptionStatus">): AccessState => {
  const now = Date.now();
  const trialEnds = new Date(user.trialEndsAt).getTime();
  const remainingMs = trialEnds - now;
  const daysLeft = Math.max(0, Math.ceil(remainingMs / (1000 * 60 * 60 * 24)));
  const isTrialActive = remainingMs > 0;

  if (user.subscriptionStatus === "active") {
    return { hasAccess: true, isTrialActive: false, daysLeft: 0, reason: "active_subscription" };
  }

  if (isTrialActive) {
    return { hasAccess: true, isTrialActive: true, daysLeft, reason: "trial" };
  }

  return { hasAccess: false, isTrialActive: false, daysLeft: 0, reason: "expired" };
};

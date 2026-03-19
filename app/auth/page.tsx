import { Suspense } from "react";
import { AuthPageClient } from "@/components/auth-page-client";

export const dynamic = "force-dynamic";

export default function AuthPage() {
  return (
    <Suspense fallback={<main className="auth-page-shell">Loading...</main>}>
      <AuthPageClient />
    </Suspense>
  );
}

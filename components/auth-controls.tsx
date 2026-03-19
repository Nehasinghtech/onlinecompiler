"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type MeResponse = {
  user: {
    name: string;
    email: string;
  } | null;
};

export function AuthControls() {
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<MeResponse["user"]>(null);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch("/api/auth/me", { cache: "no-store" });
        const data = (await res.json()) as MeResponse;
        setUser(data.user);
      } catch {
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, []);

  const logout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    window.location.reload();
  };

  if (loading) {
    return <span className="auth-loading">Loading...</span>;
  }

  if (!user) {
    return (
      <Link href="/auth" className="pro-btn">
        Login / Signup
      </Link>
    );
  }

  return (
    <div className="auth-user-wrap">
      <span className="auth-user-name">{user.name}</span>
      <button type="button" className="ghost-btn" onClick={logout}>
        Logout
      </button>
    </div>
  );
}

"use client";

import Link from "next/link";
import Script from "next/script";
import { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

declare global {
  interface Window {
    google?: {
      accounts: {
        id: {
          initialize: (options: Record<string, unknown>) => void;
          renderButton: (element: HTMLElement, options: Record<string, unknown>) => void;
        };
      };
    };
  }
}

type ApiError = {
  error?: string;
};

const readApiError = async (res: Response) => {
  const raw = await res.text();
  if (!raw) {
    return "Empty response from server";
  }

  try {
    const parsed = JSON.parse(raw) as ApiError;
    return parsed.error ?? raw;
  } catch {
    return raw;
  }
};

export function AuthPageClient() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const next = useMemo(() => searchParams.get("next") || "/", [searchParams]);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setError("");

    try {
      const endpoint = mode === "signup" ? "/api/auth/signup" : "/api/auth/login";
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password })
      });

      if (!res.ok) {
        throw new Error(await readApiError(res));
      }

      router.push(next);
      router.refresh();
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "Unable to continue");
    } finally {
      setLoading(false);
    }
  };

  const onGoogleLoaded = () => {
    const googleClientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;
    const buttonHost = document.getElementById("google-btn-host");

    if (!googleClientId || !window.google || !buttonHost) {
      return;
    }

    window.google.accounts.id.initialize({
      client_id: googleClientId,
      callback: async (response: { credential?: string }) => {
        if (!response.credential) {
          setError("Google login failed");
          return;
        }

        const res = await fetch("/api/auth/google", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ credential: response.credential })
        });

        if (!res.ok) {
          setError(await readApiError(res));
          return;
        }

        router.push(next);
        router.refresh();
      }
    });

    buttonHost.innerHTML = "";
    window.google.accounts.id.renderButton(buttonHost, {
      theme: "outline",
      size: "large",
      text: "continue_with",
      width: 300
    });
  };

  return (
    <main className="auth-page-shell">
      <Script src="https://accounts.google.com/gsi/client" strategy="afterInteractive" onLoad={onGoogleLoaded} />
      <section className="auth-card">
        <h1>{mode === "signup" ? "Create Account" : "Login"}</h1>
        <p>7 din free trial, uske baad paid syllabus access.</p>

        <div className="auth-switch">
          <button type="button" className={mode === "login" ? "auth-switch-active" : ""} onClick={() => setMode("login")}>
            Login
          </button>
          <button type="button" className={mode === "signup" ? "auth-switch-active" : ""} onClick={() => setMode("signup")}>
            Signup
          </button>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          {mode === "signup" ? (
            <input type="text" placeholder="Full name" value={name} onChange={(e) => setName(e.target.value)} required />
          ) : null}
          <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            minLength={6}
          />
          <button type="submit" className="run-btn" disabled={loading}>
            {loading ? "Please wait..." : mode === "signup" ? "Create Account" : "Login"}
          </button>
        </form>

        <div className="auth-divider">or</div>
        <div id="google-btn-host" className="google-btn-host" />

        {error ? <p className="db-error">{error}</p> : null}

        <Link href={next} className="ghost-btn">
          Back
        </Link>
      </section>
    </main>
  );
}

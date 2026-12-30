"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Script from "next/script";
import { api } from "@/lib/api";

declare global {
  interface Window {
    google?: {
      accounts?: {
        id?: {
          initialize: (config: {
            client_id: string;
            callback: (res: { credential?: string }) => void;
          }) => void;
          renderButton: (
            parent: HTMLElement,
            options: {
              theme?: "outline" | "filled_blue" | "filled_black";
              size?: "large" | "medium" | "small";
              width?: number;
              text?: "signin_with" | "signup_with" | "continue_with" | "signin";
              shape?: "rectangular" | "pill" | "circle" | "square";
            },
          ) => void;
        };
      };
    };
  }
}

const GOOGLE_CLIENT_ID = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID?.trim() || "";

export function GoogleSignInButton({
  fallbackEmail,
  fallbackName,
  disabled,
  onSuccess,
  onError,
}: {
  fallbackEmail?: string;
  fallbackName?: string;
  disabled?: boolean;
  onSuccess: () => void;
  onError: (msg: string) => void;
}) {
  const buttonContainerRef = useRef<HTMLDivElement>(null);
  const [scriptLoaded, setScriptLoaded] = useState(false);
  const [signingIn, setSigningIn] = useState(false);

  const handleCredential = useCallback(
    async (credential?: string) => {
      if (!credential) {
        onError("Google sign-in did not return a credential");
        return;
      }
      setSigningIn(true);
      onError("");
      try {
        await api.googleLogin({ idToken: credential });
        onSuccess();
      } catch (err) {
        onError((err as Error).message || "Google sign-in failed");
      } finally {
        setSigningIn(false);
      }
    },
    [onError, onSuccess],
  );

  const renderGoogleButton = useCallback(() => {
    const gsi = window.google?.accounts?.id;
    const container = buttonContainerRef.current;
    if (!gsi || !container || !GOOGLE_CLIENT_ID) return;

    container.innerHTML = "";
    gsi.initialize({
      client_id: GOOGLE_CLIENT_ID,
      callback: (res) => {
        void handleCredential(res.credential);
      },
    });
    gsi.renderButton(container, {
      theme: "outline",
      size: "large",
      text: "continue_with",
      shape: "rectangular",
      width: Math.min(360, container.clientWidth || 340),
    });
  }, [handleCredential]);

  useEffect(() => {
    if (!GOOGLE_CLIENT_ID) return;
    if (window.google?.accounts?.id) {
      setScriptLoaded(true);
      renderGoogleButton();
    }
  }, [renderGoogleButton, scriptLoaded]);

  async function handleDevFallback() {
    setSigningIn(true);
    onError("");
    try {
      await api.googleLogin({
        email: fallbackEmail?.trim() || "owner@gmail.com",
        name: fallbackName?.trim() || "Shop Owner",
      });
      onSuccess();
    } catch (err) {
      onError((err as Error).message || "Google sign-in failed");
    } finally {
      setSigningIn(false);
    }
  }

  if (!GOOGLE_CLIENT_ID) {
    return (
      <button
        type="button"
        disabled={disabled || signingIn}
        onClick={handleDevFallback}
        className="w-full rounded-xl border border-[var(--border)] bg-white px-4 py-2.5 text-sm font-bold text-[#1C1F1D] hover:bg-slate-50 disabled:opacity-60"
      >
        {signingIn ? "Signing in..." : "Continue with Google (Dev)"}
      </button>
    );
  }

  return (
    <div className="space-y-2">
      <Script
        src="https://accounts.google.com/gsi/client"
        strategy="afterInteractive"
        onLoad={() => {
          setScriptLoaded(true);
          renderGoogleButton();
        }}
      />
      <div
        ref={buttonContainerRef}
        className="flex min-h-[44px] w-full items-center justify-center"
      />
      {signingIn && (
        <p className="text-center text-xs font-semibold text-[var(--muted)]">
          Signing you in with Google...
        </p>
      )}
    </div>
  );
}

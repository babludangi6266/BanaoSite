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

const BUILD_GOOGLE_CLIENT_ID =
  process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID?.trim() || "";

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
  const [clientId, setClientId] = useState<string>(BUILD_GOOGLE_CLIENT_ID);
  const [configChecked, setConfigChecked] = useState<boolean>(
    Boolean(BUILD_GOOGLE_CLIENT_ID),
  );
  const [scriptLoaded, setScriptLoaded] = useState(false);
  const [signingIn, setSigningIn] = useState(false);

  // If NEXT_PUBLIC_GOOGLE_CLIENT_ID wasn't baked in at build time (e.g. set only as Runtime variable),
  // fetch the public Google Client ID from the backend at runtime.
  useEffect(() => {
    if (BUILD_GOOGLE_CLIENT_ID) return;
    let active = true;
    api
      .getPublicConfig()
      .then((cfg) => {
        if (!active) return;
        if (cfg.googleClientId) setClientId(cfg.googleClientId);
      })
      .catch(() => {})
      .finally(() => {
        if (active) setConfigChecked(true);
      });
    return () => {
      active = false;
    };
  }, []);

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
    if (!gsi || !container || !clientId) return;

    container.innerHTML = "";
    gsi.initialize({
      client_id: clientId,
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
  }, [clientId, handleCredential]);

  useEffect(() => {
    if (!clientId) return;
    if (window.google?.accounts?.id) {
      setScriptLoaded(true);
      renderGoogleButton();
    }
  }, [clientId, renderGoogleButton, scriptLoaded]);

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

  if (!configChecked) {
    return (
      <div className="flex h-[44px] w-full items-center justify-center rounded-xl border border-[var(--border)] bg-white text-xs font-semibold text-[var(--muted)]">
        Loading Google Sign-In...
      </div>
    );
  }

  if (!clientId) {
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

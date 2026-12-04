"use client";

import React, { useSyncExternalStore } from "react";
import Link from "next/link";
import { ShieldCheck, X } from "lucide-react";

const STORAGE_KEY = "octopus_games_cookie_ack_v1";
const EVENT_NAME = "octopus-cookie-pref-change";

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(EVENT_NAME, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(EVENT_NAME, callback);
  };
}

function getClientSnapshot(): boolean {
  try {
    return !window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return false;
  }
}

function getServerSnapshot(): boolean {
  return false;
}

export function CookieNotice() {
  const visible = useSyncExternalStore(
    subscribe,
    getClientSnapshot,
    getServerSnapshot
  );

  function dismiss(choice: "essential" | "accepted") {
    try {
      window.localStorage.setItem(STORAGE_KEY, choice);
      window.dispatchEvent(new Event(EVENT_NAME));
    } catch {
      // Ignore storage write failures
    }
  }

  if (!visible) return null;

  return (
    <aside
      aria-label="Privacy and cookie notice"
      className="fixed right-4 bottom-4 left-4 z-50 mx-auto max-w-md rounded-2xl border border-white/12 bg-[#0b1118]/95 p-4 shadow-2xl shadow-black/60 backdrop-blur-xl sm:left-auto sm:right-6 sm:bottom-6"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2 text-cyan-300">
          <ShieldCheck className="h-4 w-4 shrink-0" />
          <span className="font-display text-xs font-semibold tracking-wider uppercase">
            Zero Ad-Tracking Notice
          </span>
        </div>
        <button
          type="button"
          onClick={() => dismiss("essential")}
          aria-label="Dismiss notice"
          className="rounded-md p-1 text-slate-400 transition-colors hover:bg-white/[0.06] hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <p className="mt-2 text-xs leading-relaxed text-slate-300">
        Just like our games, this site uses{" "}
        <strong className="font-semibold text-white">zero third-party advertising trackers</strong>.
        Only minimal local storage is used for essential site preferences.{" "}
        <Link
          href="/privacy-policy"
          className="text-cyan-300 underline underline-offset-2 hover:text-cyan-200"
        >
          Read Privacy Policy
        </Link>
        .
      </p>

      <div className="mt-3.5 flex items-center justify-end gap-2">
        <button
          type="button"
          onClick={() => dismiss("essential")}
          className="rounded-lg border border-white/12 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:bg-white/[0.09] hover:text-white"
        >
          Essential Only
        </button>
        <button
          type="button"
          onClick={() => dismiss("accepted")}
          className="rounded-lg bg-cyan-400 px-3.5 py-1.5 text-xs font-bold text-[#051016] transition-colors hover:bg-cyan-300"
        >
          Got It
        </button>
      </div>
    </aside>
  );
}

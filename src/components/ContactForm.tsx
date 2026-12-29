"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  Copy,
  ExternalLink,
  Mail,
  Send,
} from "lucide-react";
import { STUDIO_INFO } from "@/data/studio";

const INQUIRY_TOPICS = [
  "Player Feedback — Octa Color : Sort Puzzle",
  "Player Feedback — Octa Arrow : Sort Puzzle",
  "Player Feedback — Octa Block : Board Game",
  "Player Feedback — Snake Hunter: Hunting Game",
  "Partnerships & Publishing",
  "Press & Media",
  "General Studio Inquiry",
] as const;

type SubmitMode = "smtp" | "mailto" | null;

export function ContactForm() {
  const [topic, setTopic] = useState<string>(INQUIRY_TOPICS[0]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  const [submitMode, setSubmitMode] = useState<SubmitMode>(null);
  const [copied, setCopied] = useState(false);

  const emailSubject = `[Octopus Games] ${topic} — ${name.trim() || "Inquiry"}`;
  const emailBody = [
    `Inquiry Category: ${topic}`,
    `Name: ${name.trim()}`,
    `Email: ${email.trim()}`,
    "",
    message.trim(),
  ].join("\n");

  const mailtoHref = `mailto:${STUDIO_INFO.email}?subject=${encodeURIComponent(
    emailSubject
  )}&body=${encodeURIComponent(emailBody)}`;

  const gmailHref = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    STUDIO_INFO.email
  )}&su=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(
    emailBody
  )}`;

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    if (!name.trim() || !email.trim() || !message.trim()) {
      setError("Please fill in your name, email address, and message.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }

    setSending(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic,
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
        }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        delivered?: boolean;
        mode?: "smtp" | "mailto";
        error?: string;
      };

      if (!response.ok || !data.ok) {
        setError(
          data.error ||
            `Could not send automatically. Please email ${STUDIO_INFO.email} directly.`
        );
        return;
      }

      if (data.delivered && data.mode === "smtp") {
        setSubmitMode("smtp");
      } else {
        setSubmitMode("mailto");
      }
    } catch {
      setSubmitMode("mailto");
    } finally {
      setSending(false);
    }
  }

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(
        `To: ${STUDIO_INFO.email}\nSubject: ${emailSubject}\n\n${emailBody}`
      );
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Ignore clipboard errors
    }
  }

  function resetForm() {
    setName("");
    setEmail("");
    setMessage("");
    setSubmitMode(null);
    setCopied(false);
  }

  if (submitMode === "smtp") {
    return (
      <div className="rounded-3xl border border-emerald-400/30 bg-emerald-400/10 p-8">
        <div className="flex items-center gap-3 text-emerald-300">
          <CheckCircle2 className="h-6 w-6 shrink-0" />
          <h3 className="font-display text-xl font-bold text-white">
            Email Sent to Octopus Games
          </h3>
        </div>
        <p className="mt-3 text-sm leading-relaxed text-slate-300">
          Thank you, <strong className="text-white">{name}</strong>. Your{" "}
          <span className="text-cyan-300">{topic}</span> inquiry has been
          delivered to{" "}
          <a
            href={`mailto:${STUDIO_INFO.email}`}
            className="text-cyan-300 underline underline-offset-2"
          >
            {STUDIO_INFO.email}
          </a>
          .
        </p>
        <button
          type="button"
          onClick={resetForm}
          className="mt-6 rounded-xl border border-white/15 bg-white/[0.06] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/[0.12]"
        >
          Send Another Note
        </button>
      </div>
    );
  }

  if (submitMode === "mailto") {
    return (
      <div className="rounded-3xl border border-cyan-400/30 bg-[#0b1118] p-6 sm:p-8">
        <div className="flex items-center gap-3 text-cyan-300">
          <Mail className="h-6 w-6 shrink-0" />
          <h3 className="font-display text-xl font-bold text-white">
            Send Your Inquiry via Email
          </h3>
        </div>
        <p className="mt-3 text-sm leading-relaxed text-slate-300">
          Automatic server SMTP is not configured on this environment yet, so
          we prepared your message below for{" "}
          <strong className="text-cyan-300">{STUDIO_INFO.email}</strong>. Click{" "}
          <strong>Send via Gmail</strong> or <strong>Open Mail App</strong> to
          deliver it now:
        </p>

        <div className="mt-5 rounded-2xl border border-white/10 bg-[#06090d] p-4 text-xs text-slate-300">
          <div>
            <span className="text-slate-500">To:</span> {STUDIO_INFO.email}
          </div>
          <div className="mt-1">
            <span className="text-slate-500">Subject:</span> {emailSubject}
          </div>
          <pre className="mt-3 whitespace-pre-wrap font-sans text-slate-200">
            {emailBody}
          </pre>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <a
            href={gmailHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 to-teal-400 px-6 py-3 text-sm font-bold text-[#051016] transition-transform hover:scale-[1.02]"
          >
            <span>Send via Gmail</span>
            <ExternalLink className="h-4 w-4" />
          </a>

          <a
            href={mailtoHref}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/[0.09]"
          >
            <Mail className="h-4 w-4 text-cyan-400" />
            <span>Open Mail App</span>
          </a>

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-3 text-sm font-semibold text-slate-200 transition-colors hover:bg-white/[0.09]"
          >
            <Copy className="h-4 w-4 text-cyan-400" />
            <span>{copied ? "Copied!" : "Copy Text"}</span>
          </button>

          <button
            type="button"
            onClick={() => setSubmitMode(null)}
            className="ml-auto text-xs font-medium text-slate-400 hover:text-white"
          >
            Edit Message
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-3xl border border-white/10 bg-[#0b1118] p-6 sm:p-8"
    >
      <div>
        <span className="font-mono text-xs tracking-wider text-slate-400 uppercase">
          Inquiry Category
        </span>
        <div className="mt-3 flex flex-wrap gap-2">
          {INQUIRY_TOPICS.map((item) => {
            const active = topic === item;
            return (
              <button
                key={item}
                type="button"
                onClick={() => setTopic(item)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-all ${
                  active
                    ? "bg-cyan-400 text-[#051016] font-semibold"
                    : "border border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25 hover:text-white"
                }`}
              >
                {item}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-xs font-medium text-slate-300"
          >
            Your Name
          </label>
          <input
            id="contact-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Alex Rivera"
            required
            className="mt-2 w-full rounded-xl border border-white/12 bg-[#06090d] px-4 py-3 text-sm text-white placeholder-slate-500 transition-colors focus:border-cyan-400 focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block text-xs font-medium text-slate-300"
          >
            Email Address
          </label>
          <input
            id="contact-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="alex@example.com"
            required
            className="mt-2 w-full rounded-xl border border-white/12 bg-[#06090d] px-4 py-3 text-sm text-white placeholder-slate-500 transition-colors focus:border-cyan-400 focus:outline-none"
          />
        </div>
      </div>

      <div className="mt-5">
        <label
          htmlFor="contact-message"
          className="block text-xs font-medium text-slate-300"
        >
          Message
        </label>
        <textarea
          id="contact-message"
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Share feedback on Octa Color : Sort Puzzle, ask about partnerships, or reach out to the studio..."
          required
          className="mt-2 w-full rounded-xl border border-white/12 bg-[#06090d] px-4 py-3 text-sm text-white placeholder-slate-500 transition-colors focus:border-cyan-400 focus:outline-none"
        />
      </div>

      {error && (
        <p role="alert" className="mt-4 text-sm text-rose-400">
          {error}
        </p>
      )}

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <p className="text-xs text-slate-500">
          For players 16+ · Direct studio inbox: {STUDIO_INFO.email}
        </p>
        <button
          type="submit"
          disabled={sending}
          className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 to-teal-400 px-6 py-3 text-sm font-bold text-[#051016] transition-transform duration-200 hover:scale-[1.02] focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <span>{sending ? "Sending..." : "Send Message"}</span>
          <Send className="h-4 w-4" />
        </button>
      </div>
    </form>
  );
}

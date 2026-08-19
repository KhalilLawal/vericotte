"use client";

import { useState } from "react";

interface SubscribeFormProps {
  inputClassName?: string;
  buttonClassName?: string;
  formClassName?: string;
  placeholder?: string;
  buttonLabel?: string;
  messageClassName?: string;
}

export default function SubscribeForm({
  inputClassName = "flex-1 rounded-lg border border-white/15 bg-white/10 px-4 py-2.5 text-sm text-white placeholder-white/35 outline-none focus:border-orange/50 focus:ring-2 focus:ring-orange/20",
  buttonClassName = "rounded-lg bg-orange px-6 py-2.5 text-sm font-bold text-white transition-all duration-200 hover:bg-warm-orange hover:scale-105 disabled:opacity-60 disabled:hover:scale-100",
  formClassName = "mx-auto mt-6 flex max-w-md flex-col gap-3 sm:flex-row",
  placeholder = "Enter your email",
  buttonLabel = "Subscribe",
  messageClassName = "mx-auto mt-3 max-w-md text-center text-xs",
}: SubscribeFormProps) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    setStatus("sending");
    // No newsletter backend yet — hand the subscriber off by email.
    window.location.href = `mailto:info@vericotte.com?subject=${encodeURIComponent(
      "Subscribe: Vericotte Intelligence Brief",
    )}&body=${encodeURIComponent(
      `Please add ${email} to the Vericotte Intelligence Brief mailing list.`,
    )}`;
    setStatus("done");
    setEmail("");
  }

  return (
    <>
      <form className={formClassName} onSubmit={handleSubmit}>
        <input
          type="email"
          required
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (status === "done") setStatus("idle");
          }}
          placeholder={placeholder}
          aria-label="Email address"
          className={inputClassName}
        />
        <button
          type="submit"
          disabled={status === "sending"}
          className={buttonClassName}
        >
          {buttonLabel}
        </button>
      </form>
      {status === "done" && (
        <p className={`${messageClassName} text-orange`} role="status">
          Thanks — your email app should open to confirm your subscription.
        </p>
      )}
    </>
  );
}

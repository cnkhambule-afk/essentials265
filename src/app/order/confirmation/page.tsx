"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function OrderConfirmation() {
  const [orderText, setOrderText] = useState<string>("");
  const [copied, setCopied] = useState<boolean>(false);

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }
    const stored = window.localStorage.getItem("seasone-order");
    if (stored) {
      setOrderText(stored);
    }
  }, []);

  const handleCopy = async () => {
    if (!orderText) {
      return;
    }
    await navigator.clipboard.writeText(orderText);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  const encodedMessage = encodeURIComponent(orderText);
  const whatsappHref = `https://wa.me/265995436104?text=${encodedMessage}`;
  const mailtoHref = `mailto:cnkhambule@gmail.com?subject=${encodeURIComponent(
    "Seasoné Essentials Order"
  )}&body=${encodedMessage}`;

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-3xl items-center justify-center px-4 py-12 sm:px-6 sm:py-16">
      <div className="w-full rounded-3xl border border-white/10 bg-[#111827] p-6 text-center shadow-xl shadow-[#2f6d5b]/10 sm:p-10">
        <p className="text-xs uppercase tracking-[0.3em] text-[#e5e7eb]">
          Seasoné (seh-ZON-ay)
        </p>
        <h1 className="mt-4 text-3xl font-semibold text-[#f8fafc]">
          Order sent
        </h1>
        <p className="mt-3 text-sm text-[#e5e7eb]">
          Thank you. We will confirm your order and delivery shortly.
        </p>
        <p className="mt-3 text-xs text-[#e5e7eb]">
          Delivery fee is confirmed at drop-off (COD).
        </p>

        <div className="mt-8 text-left">
          <p className="text-sm font-semibold text-[#f8fafc]">
            WhatsApp order template
          </p>
          <p className="mt-1 text-xs text-[#e5e7eb]">
            If you need to resend the order, copy this message or open it in
            WhatsApp.
          </p>
          <textarea
            readOnly
            value={orderText || "Order details will appear here."}
            className="mt-3 min-h-[180px] w-full rounded-2xl border border-white/10 bg-[#1e293b] p-4 text-xs text-[#f8fafc] outline-none"
          />
          <div className="mt-3 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={handleCopy}
              className="rounded-full bg-[#2f6d5b] px-5 py-2 text-xs font-semibold text-[#e5e7eb] shadow-lg shadow-[#2f6d5b]/20 transition hover:bg-[#275b4d]"
            >
              {copied ? "Copied!" : "Copy order details"}
            </button>
            <a
              href={whatsappHref}
              className="rounded-full bg-[#2f6d5b] px-5 py-2 text-xs font-semibold text-[#e5e7eb] shadow-lg shadow-[#2f6d5b]/20 transition hover:bg-[#275b4d]"
            >
              Open WhatsApp
            </a>
            <a
              href={mailtoHref}
              className="rounded-full border border-white/10 bg-[#111827] px-5 py-2 text-xs font-semibold text-[#e5e7eb] transition hover:border-[#2f6d5b] hover:text-[#2f6d5b]"
            >
              Open Email
            </a>
          </div>
        </div>

        <div className="mt-8 rounded-2xl border border-white/10 bg-[#111827] px-5 py-4 text-left text-sm text-[#e5e7eb]">
          <p className="font-semibold text-[#f8fafc]">Send proof of payment</p>
          <p className="mt-2">
            If you want to share proof later, send it via WhatsApp or email.
          </p>
          <div className="mt-3 flex flex-wrap gap-3 text-xs">
            <span className="rounded-full bg-[#1e293b] px-3 py-1 text-[#f8fafc]">
              WhatsApp: +265 995 436 104
            </span>
            <span className="rounded-full metallic-gold px-3 py-1 text-[#f8fafc]">
              Email: cnkhambule@gmail.com
            </span>
          </div>
        </div>

        <Link
          className="mt-6 inline-flex rounded-full bg-[#2f6d5b] px-6 py-3 text-sm font-semibold text-[#e5e7eb] shadow-lg shadow-[#2f6d5b]/20 transition hover:bg-[#275b4d]"
          href="/"
        >
          Back to shop
        </Link>
      </div>
    </main>
  );
}

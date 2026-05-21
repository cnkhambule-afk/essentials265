"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const deliveryAreas = [
  "CTS Blantyre Main",
  "CTS Ginnery Corner",
  "CTS Machinjiri",
  "CTS GreenCorner",
  "CTS Limbe",
  "CTS Lilongwe",
  "CTS Kanengo",
  "Speed Courier Lilongwe",
  "Speed Courier Blantyre",
  "Speed Courier Mzuzu",
  "CTS Zomba",
  "VIP Courier",
  "Ankolo Courier",
  "Other",
];

export default function ContactPage() {
  const [deliveryArea, setDeliveryArea] = useState<string>(deliveryAreas[0]);
  const [otherAddress, setOtherAddress] = useState<string>("");

  return (
    <div className="min-h-screen">
      <header className="border-b border-white/10 bg-[#1e293b]/95">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-3 sm:px-6 sm:py-4">
          <Link className="flex items-center gap-3" href="/">
            <div className="h-10 w-10 overflow-hidden rounded-2xl border border-white/10 bg-[#111827] shadow-sm sm:h-12 sm:w-12">
              <Image
                src="/Logo.png"
                alt="Seasoné Essentials logo"
                width={96}
                height={96}
                priority
              />
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.28em] text-[#e5e7eb] sm:text-sm">
                Seasoné Essentials
              </p>
              <p className="text-[10px] text-[#e5e7eb] sm:text-xs">
                Seasoné (seh-ZON-ay)
              </p>
            </div>
          </Link>
          <Link
            className="rounded-full border border-white/10 bg-[#111827] px-4 py-2 text-sm font-semibold text-[#e5e7eb] transition hover:border-[#2f6d5b] hover:text-[#2f6d5b]"
            href="/"
          >
            Back to shop
          </Link>
        </div>
      </header>

      <main className="mx-auto w-full max-w-4xl px-4 pb-16 pt-8 sm:px-6 sm:pb-20 sm:pt-12">
        <section className="rounded-3xl border border-white/10 bg-[#111827] p-6 shadow-xl shadow-[#2f6d5b]/10 sm:p-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h1 className="text-2xl font-semibold text-[#f8fafc] sm:text-3xl md:text-4xl">
                Contact + Delivery
              </h1>
              <p className="text-sm text-[#e5e7eb]">
                We keep it cute, bold, and on time. Seasoné (seh-ZON-ay).
              </p>
            </div>
            <span className="rounded-full border border-white/10 bg-[#111827] px-4 py-2 text-xs uppercase tracking-[0.3em] text-[#e5e7eb]">
              Provision, in its season. 🍯
            </span>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <div className="space-y-3 rounded-2xl border border-white/10 bg-[#1e293b] p-5">
              <p className="text-sm font-semibold text-[#f8fafc]">
                Customer care
              </p>
              <p className="text-sm text-[#e5e7eb]">
                For order help, product questions, or delivery updates, send us
                a message and we will reply quickly.
              </p>
              <div className="text-sm text-[#e5e7eb]">
                Email: cnkhambule@gmail.com
              </div>
              <div className="text-sm text-[#e5e7eb]">
                Phone: +265 995 436 104
              </div>
            </div>
            <div className="space-y-3 rounded-2xl border border-white/10 bg-[#1e293b] p-5">
              <p className="text-sm font-semibold text-[#f8fafc]">
                Delivery hours
              </p>
              <p className="text-sm text-[#e5e7eb]">
                Same-day delivery for in-stock items placed before 2pm for those
                within 5 kilometres of the CBD. 1-2 days deliveries for those
                outside Blantyre. Choose your courier and add notes below.
              </p>
              <div className="text-sm text-[#e5e7eb]">
                Mon - Sat: 9am - 6pm
              </div>
              <div className="text-sm text-[#e5e7eb]">Sunday: 11am - 4pm</div>
              <div className="text-xs text-[#e5e7eb]">
                Delivery fee is confirmed at drop-off (COD) for now.
              </div>
            </div>
          </div>

          <form className="mt-10 grid gap-4 md:grid-cols-2">
            <label className="flex flex-col gap-2 text-sm text-[#e5e7eb]">
              Full name
              <input
                required
                className="rounded-2xl border border-white/10 bg-[#111827] px-4 py-3 text-sm text-[#f8fafc] outline-none transition focus:border-[#2f6d5b]"
                placeholder="Customer name"
              />
            </label>
            <label className="flex flex-col gap-2 text-sm text-[#e5e7eb]">
              Phone number
              <input
                required
                className="rounded-2xl border border-white/10 bg-[#111827] px-4 py-3 text-sm text-[#f8fafc] outline-none transition focus:border-[#2f6d5b]"
                placeholder="+265..."
              />
            </label>
            <label className="flex flex-col gap-2 text-sm text-[#e5e7eb] md:col-span-2">
              Delivery area
              <select
                value={deliveryArea}
                onChange={(event) => {
                  const nextValue = event.target.value;
                  setDeliveryArea(nextValue);
                  if (nextValue !== "Other") {
                    setOtherAddress("");
                  }
                }}
                className="rounded-2xl border border-white/10 bg-[#111827] px-4 py-3 text-sm text-[#f8fafc] outline-none transition focus:border-[#2f6d5b]"
              >
                {deliveryAreas.map((area) => (
                  <option key={area} value={area}>
                    {area}
                  </option>
                ))}
              </select>
            </label>
            {deliveryArea === "Other" ? (
              <label className="flex flex-col gap-2 text-sm text-[#e5e7eb] md:col-span-2">
                Other delivery address
                <input
                  value={otherAddress}
                  onChange={(event) => setOtherAddress(event.target.value)}
                  className="rounded-2xl border border-white/10 bg-[#111827] px-4 py-3 text-sm text-[#f8fafc] outline-none transition focus:border-[#2f6d5b]"
                  placeholder="Type your full address"
                />
              </label>
            ) : null}
            <label className="flex flex-col gap-2 text-sm text-[#e5e7eb] md:col-span-2">
              Delivery address details
              <input
                required
                className="rounded-2xl border border-white/10 bg-[#111827] px-4 py-3 text-sm text-[#f8fafc] outline-none transition focus:border-[#2f6d5b]"
                placeholder="Area, street, and notes"
              />
            </label>
            <label className="flex flex-col gap-2 text-sm text-[#e5e7eb] md:col-span-2">
              Message
              <textarea
                className="min-h-[140px] rounded-2xl border border-white/10 bg-[#111827] px-4 py-3 text-sm text-[#f8fafc] outline-none transition focus:border-[#2f6d5b]"
                placeholder="Tell us about your order or delivery preferences."
              />
            </label>
            <button
              type="button"
              className="md:col-span-2 rounded-full bg-[#2f6d5b] px-6 py-4 text-sm font-semibold text-[#e5e7eb] shadow-lg shadow-[#2f6d5b]/20 transition hover:bg-[#275b4d]"
            >
              Send message
            </button>
          </form>
        </section>
      </main>
    </div>
  );
}

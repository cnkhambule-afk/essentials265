import Image from "next/image";
import Link from "next/link";

export default function AboutPage() {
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
          <p className="text-xs uppercase tracking-[0.3em] text-[#e5e7eb]">
            About Seasoné
          </p>
          <h1 className="mt-4 text-2xl font-semibold text-[#f8fafc] sm:text-3xl md:text-4xl">
            Cute, Bold, Clean for everyday glow.
          </h1>
          <p className="mt-4 text-sm text-[#e5e7eb]">
            Seasoné Essentials is rooted in the promise of timely provision and
            grace-filled abundance. Inspired by Deuteronomy 28:12 and Proverbs
            10:22, we believe care should feel gentle, thoughtful, and perfectly
            timed.
          </p>
          <p className="mt-3 text-sm text-[#e5e7eb]">
            From skincare to wellness and baby essentials, everything we offer
            is about living life in fullness — slowly, softly, and with
            intention.
          </p>
          <div className="mt-6 rounded-2xl border border-white/10 metallic-gold p-5 text-sm text-[#f8fafc]">
            <p className="text-xs uppercase tracking-[0.3em] text-[#e5e7eb]">
              Inspired by
            </p>
            <p className="mt-2 font-semibold">
              Deuteronomy 28:12 · Proverbs 10:22
            </p>
            <p className="mt-2 text-xs text-[#e5e7eb]">
              Provision, in its season — abundance with grace and intention.
            </p>
          </div>
          <div className="mt-6 rounded-3xl border border-[#2f6d5b]/30 bg-[#111827] p-6 shadow-lg shadow-[#2f6d5b]/10">
            <div className="flex items-start gap-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#2f6d5b] text-lg font-semibold text-[#e5e7eb]">
                ✿
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-[#e5e7eb]">
                  Scripture
                </p>
                <p className="mt-3 text-sm text-[#f8fafc]">
                  “The Lord will open the heavens, the storehouse of his bounty,
                  to send rain on your land in season and to bless all the work
                  of your hands.”
                </p>
                <p className="mt-2 text-xs text-[#e5e7eb]">
                  Deuteronomy 28:12
                </p>
                <div className="mt-4 h-px w-full bg-[#111827]" />
                <p className="mt-4 text-sm text-[#f8fafc]">
                  “The blessing of the Lord brings wealth, without painful toil
                  for it.”
                </p>
                <p className="mt-2 text-xs text-[#e5e7eb]">
                  Proverbs 10:22
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {[
              {
                title: "Curated care",
                text: "Every product is selected for comfort, effectiveness, and daily use.",
              },
              {
                title: "Gentle + bold",
                text: "Clean, simple routines with bold results and soft textures.",
              },
              {
                title: "Delivered with love",
                text: "We confirm each order personally and deliver with care.",
              },
            ].map((card) => (
              <div
                key={card.title}
                className="rounded-2xl border border-white/10 bg-[#1e293b] p-4 text-sm text-[#e5e7eb]"
              >
                <p className="font-semibold text-[#f8fafc]">{card.title}</p>
                <p className="mt-2 text-xs">{card.text}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-2xl border border-white/10 bg-[#1e293b] p-5 text-sm text-[#f8fafc]">
            <p className="font-semibold">Provision, in its season. 🍯</p>
            <p className="mt-2 text-xs text-[#e5e7eb]">
              We believe care should be simple, soothing, and always in season.
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}

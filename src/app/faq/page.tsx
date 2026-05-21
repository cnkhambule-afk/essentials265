import Image from "next/image";
import Link from "next/link";

const faqs = [
  {
    question: "How do I place an order?",
    answer:
      "Add items to your cart, complete the checkout form, then send your order by email or WhatsApp. We will confirm details and delivery.",
  },
  {
    question: "How long does delivery take?",
    answer:
      "Same-day delivery for in-stock items placed before 2pm within 5km of the CBD. Outside Blantyre is typically 1–2 days.",
  },
  {
    question: "How are delivery fees calculated?",
    answer:
      "Delivery fees are confirmed at drop-off (COD). We will share the fee before delivery.",
  },
  {
    question: "What payment methods do you accept?",
    answer:
      "Airtel Money or National Bank transfer. Details are shown during checkout.",
  },
  {
    question: "What if an item is out of stock?",
    answer:
      "We will confirm availability by message and suggest a replacement if needed.",
  },
];

export default function FaqPage() {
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
            FAQ + Returns
          </p>
          <h1 className="mt-4 text-2xl font-semibold text-[#f8fafc] sm:text-3xl md:text-4xl">
            Quick answers, clear returns.
          </h1>
          <p className="mt-3 text-sm text-[#e5e7eb]">
            We keep orders simple and transparent. If you need help, contact us
            anytime.
          </p>

          <div className="mt-8 grid gap-4">
            {faqs.map((item) => (
              <div
                key={item.question}
                className="rounded-2xl border border-white/10 bg-[#1e293b] p-4 text-sm text-[#e5e7eb]"
              >
                <p className="font-semibold text-[#f8fafc]">
                  {item.question}
                </p>
                <p className="mt-2 text-xs">{item.answer}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-2xl border border-white/10 bg-[#111827] p-5 text-sm text-[#e5e7eb]">
            <p className="font-semibold text-[#f8fafc]">Returns & exchanges</p>
            <p className="mt-2 text-xs">
              If there is a damaged or incorrect item, notify us within 24
              hours. We will arrange a replacement or refund after verification.
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}

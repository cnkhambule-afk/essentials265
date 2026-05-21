"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";

type Product = {
  id: string;
  name: string;
  price: number;
  description: string;
  tag: string;
  image: string;
  stockLabel: string;
};

const products: Product[] = [
  {
    id: "cerave-sa-cleanser",
    name: "CeraVe SA Cleanser",
    price: 46000,
    description:
      "Salicylic acid helps unclog pores for acne-prone skin, and it is dermatologist-developed.",
    tag: "Body",
    image: "/cerave SA cleanser.jpg",
    stockLabel: "1 in stock",
  },
  {
    id: "cerave-blemish-control",
    name: "CeraVe Blemish Control Cleanser",
    price: 50000,
    description:
      "Gentle cleanser for blemish-prone skin that helps clarify without stripping the skin barrier.",
    tag: "Body",
    image: "/Cera Ve Blemish Control Cleanser.jpg",
    stockLabel: "2 in stock",
  },
  {
    id: "dove-pomegranate-shower-cream",
    name: "Dove Pomegranate Shower Cream",
    price: 21000,
    description:
      "Smells amazing and leaves you feeling clean, soft, and refreshed.",
    tag: "Body",
    image: "/Dove Pomegrante Shower Cream.jpg",
    stockLabel: "3 in stock",
  },
  {
    id: "garnier-even-bright-water-gel",
    name: "Garnier Even Bright Water Gel",
    price: 28000,
    description: "Brightening and refreshingly gentle on the skin.",
    tag: "Wellness",
    image: "/Garnier Even Bright water gel .jpg",
    stockLabel: "3 in stock",
  },
  {
    id: "vitamin-c-niacinamide-serum",
    name: "Vitamin C + Niacinamide Serum",
    price: 45000,
    description: "Helps fade the look of acne marks and brighten skin tone.",
    tag: "Wellness",
    image: "/Vitamin C * Niacinamide.jpg",
    stockLabel: "1 in stock",
  },
  {
    id: "vitamin-c-sunscreen-spf50",
    name: "Vitamin C Brightening Sunscreen SPF 50",
    price: 40000,
    description:
      "Sunscreen is good manners—protect your skin at all times while helping it heal.",
    tag: "Body",
    image: "/Vitamin C brightening Sunscreen.jpg",
    stockLabel: "2 in stock",
  },
  {
    id: "huggies-wipes",
    name: "Huggies Gentle Wet Wipes",
    price: 9000,
    description: "Soft, everyday wipes with a fresh, light finish.",
    tag: "Body",
    image: "/window.svg",
    stockLabel: "In stock",
  },
  {
    id: "neutrogena-lotion",
    name: "Neutrogena Body Lotion",
    price: 25000,
    description: "Fast-absorbing moisture that keeps skin comfortable all day.",
    tag: "Body",
    image: "/globe.svg",
    stockLabel: "In stock",
  },
];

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

const formatPrice = (amount: number) => `MK${amount.toLocaleString("en-US")}`;

export default function Home() {
  const router = useRouter();
  const [cart, setCart] = useState<Record<string, number>>({});
  const [deliveryArea, setDeliveryArea] = useState<string>(deliveryAreas[0]);
  const [otherAddress, setOtherAddress] = useState<string>("");
  const [fullName, setFullName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [address, setAddress] = useState<string>("");
  const [notes, setNotes] = useState<string>("");
  const [paymentMethod, setPaymentMethod] = useState<"airtel" | "bank">(
    "airtel"
  );
  const [errorMessage, setErrorMessage] = useState<string>("");
  const [toastMessage, setToastMessage] = useState<string>("");
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [inStockOnly, setInStockOnly] = useState<boolean>(false);
  const [minPrice, setMinPrice] = useState<string>("");
  const [maxPrice, setMaxPrice] = useState<string>("");

  const cartItems = useMemo(
    () =>
      Object.entries(cart)
        .map(([id, qty]) => ({
          product: products.find((item) => item.id === id),
          qty,
        }))
        .filter((item) => item.product),
    [cart]
  );

  const categories = [
    "All",
    "Food",
    "Detergents",
    "Electronics",
    "Body",
    "Home",
    "Wellness",
    "Kitchen",
    "Snacks",
  ];

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const min = Number(minPrice);
    const max = Number(maxPrice);

    return products.filter((product) => {
      if (activeCategory !== "All" && product.tag !== activeCategory) {
        return false;
      }

      if (query) {
        const haystack = `${product.name} ${product.description}`.toLowerCase();
        if (!haystack.includes(query)) {
          return false;
        }
      }

      if (inStockOnly && product.stockLabel.toLowerCase().includes("out")) {
        return false;
      }

      if (minPrice && !Number.isNaN(min) && product.price < min) {
        return false;
      }

      if (maxPrice && !Number.isNaN(max) && product.price > max) {
        return false;
      }

      return true;
    });
  }, [activeCategory, searchQuery, inStockOnly, minPrice, maxPrice]);

  const missingCategories = useMemo(() => {
    const available = new Set(products.map((product) => product.tag));
    return categories.filter(
      (category) => category !== "All" && !available.has(category)
    );
  }, []);

  const itemCount = cartItems.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = cartItems.reduce(
    (sum, item) => sum + (item.product?.price ?? 0) * item.qty,
    0
  );
  const discountRate = 0.07;
  const discountAmount =
    itemCount >= 3 ? Math.round(subtotal * discountRate) : 0;
  const totalAfterDiscount = Math.max(subtotal - discountAmount, 0);

  const updateQty = (id: string, delta: number) => {
    setCart((prev) => {
      const next = { ...prev };
      const current = next[id] ?? 0;
      const updated = current + delta;
      if (updated <= 0) {
        delete next[id];
      } else {
        next[id] = updated;
      }
      return next;
    });
  };


  const canSubmit =
    Boolean(fullName.trim()) &&
    Boolean(email.trim()) &&
    Boolean(phone.trim()) &&
    Boolean(address.trim()) &&
    cartItems.length > 0;

  const validateBeforeSend = () => {
    if (!fullName.trim() || !email.trim() || !phone.trim() || !address.trim()) {
      setErrorMessage("Please complete the required checkout fields.");
      return false;
    }

    if (!cartItems.length) {
      setErrorMessage("Your cart is empty.");
      return false;
    }

    setErrorMessage("");
    return true;
  };

  const orderLines = cartItems
    .map(
      (item) =>
        `• ${item.product?.name} x${item.qty} — ${formatPrice(
          (item.product?.price ?? 0) * item.qty
        )}`
    )
    .join("\n");

  const paymentLabel =
    paymentMethod === "airtel"
      ? "Airtel Money (+265 995 436 104)"
      : "National Bank (Collina Nkhambule, Victoria Avenue Branch, 1011270642)";

  const orderMessage = [
    "Seasoné Essentials Order",
    "",
    `Name: ${fullName}`,
    `Email: ${email}`,
    `Phone: ${phone}`,
    `Delivery area: ${deliveryArea}`,
    deliveryArea === "Other" && otherAddress
      ? `Other area: ${otherAddress}`
      : null,
    `Address: ${address}`,
    notes ? `Notes: ${notes}` : null,
    "",
    "Items:",
    orderLines || "No items",
    "",
    `Subtotal: ${formatPrice(subtotal)}`,
    discountAmount > 0
      ? `Discount (7% off 3+ items): -${formatPrice(discountAmount)}`
      : null,
    `Total: ${formatPrice(totalAfterDiscount)}`,
    "Delivery fee: COD (confirmed at drop-off)",
    `Payment method: ${paymentLabel}`,
  ]
    .filter(Boolean)
    .join("\n");

  const encodedMessage = encodeURIComponent(orderMessage);
  const mailtoHref = `mailto:cnkhambule@gmail.com?subject=${encodeURIComponent(
    "Seasoné Essentials Order"
  )}&body=${encodedMessage}`;
  const whatsappHref = `https://wa.me/265995436104?text=${encodedMessage}`;

  const handleSendOrder = (channel: "email" | "whatsapp") => {
    if (!validateBeforeSend()) {
      return;
    }

    if (typeof window !== "undefined") {
      window.localStorage.setItem("seasone-order", orderMessage);
    }

    const link = channel === "email" ? mailtoHref : whatsappHref;
    window.open(link, "_blank", "noopener,noreferrer");
    setToastMessage("Order sent! We will confirm your delivery shortly.");
    setCart({});
    router.push("/order/confirmation");
  };

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#1e293b]/95 backdrop-blur">
        <div className="mx-auto w-full max-w-6xl px-4 py-3 sm:px-6 sm:py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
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
          </div>
            <nav className="hidden items-center gap-6 text-sm text-[#e5e7eb] md:flex">
              <Link className="hover:text-[#2f6d5b]" href="#shop">
                Shop
              </Link>
              <Link className="hover:text-[#2f6d5b]" href="#checkout">
                Checkout
              </Link>
            <Link className="hover:text-[#2f6d5b]" href="/about">
              About
            </Link>
            <Link className="hover:text-[#2f6d5b]" href="/faq">
              FAQ + Returns
            </Link>
            <Link className="hover:text-[#2f6d5b]" href="/contact">
              Contact + Delivery
            </Link>
              <span className="rounded-full border border-white/10 bg-[#111827] px-3 py-1">
                {itemCount} item{itemCount === 1 ? "" : "s"} in cart
              </span>
            </nav>
          </div>
          <div className="mt-3 flex flex-wrap gap-2 text-[10px] text-[#e5e7eb] sm:text-xs md:hidden">
            <Link
              className="rounded-full border border-white/10 bg-[#111827] px-3 py-1"
              href="#shop"
            >
              Shop
            </Link>
            <Link
              className="rounded-full border border-white/10 bg-[#111827] px-3 py-1"
              href="#checkout"
            >
              Checkout
            </Link>
            <Link
              className="rounded-full border border-white/10 bg-[#111827] px-3 py-1"
              href="/about"
            >
              About
            </Link>
            <Link
              className="rounded-full border border-white/10 bg-[#111827] px-3 py-1"
              href="/faq"
            >
              FAQ + Returns
            </Link>
            <Link
              className="rounded-full border border-white/10 bg-[#111827] px-3 py-1"
              href="/contact"
            >
              Contact + Delivery
            </Link>
            <span className="rounded-full border border-white/10 bg-[#111827] px-3 py-1">
              {itemCount} item{itemCount === 1 ? "" : "s"}
            </span>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl px-4 pb-16 pt-8 sm:px-6 sm:pb-20 sm:pt-12">
        <section className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="space-y-6 rounded-3xl bg-[#111827] p-6 shadow-lg shadow-[#2f6d5b]/20">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#111827] px-4 py-2 text-[10px] uppercase tracking-[0.3em] text-[#e5e7eb] sm:text-xs">
              General store
              <span className="h-1.5 w-1.5 rounded-full bg-[#2f6d5b]" />
              Seasoné (seh-ZON-ay)
            </p>
            <h1 className="text-3xl font-semibold text-[#e5e7eb] sm:text-4xl md:text-5xl">
              A general store for modern life—simple, warm, and dependable.
            </h1>
            <p className="max-w-xl text-base text-[#e5e7eb] sm:text-lg">
              Stocked with everyday essentials across home, body, wellness,
              kitchen, snacks, and more—always in season.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="#shop"
                className="w-full rounded-full bg-[#2f6d5b] px-6 py-3 text-sm font-semibold text-[#e5e7eb] shadow-lg shadow-[#2f6d5b]/25 transition hover:bg-[#275b4d] sm:w-auto"
              >
                Shop essentials
              </Link>
              <Link
                href="/contact"
                className="w-full rounded-full border border-white/10 bg-[#111827] px-6 py-3 text-sm font-semibold text-[#e5e7eb] transition hover:border-[#2f6d5b] hover:text-[#2f6d5b] sm:w-auto"
              >
                Contact + delivery
              </Link>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              {[
                "Everyday essentials, curated",
                "Fast restocks across categories",
                "Thoughtful care for home + life",
              ].map((text) => (
                <div
                  key={text}
                  className="rounded-2xl border border-white/10 bg-[#111827] p-4 text-sm text-[#e5e7eb] shadow-sm"
                >
                  {text}
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-3xl border border-white/10 bg-[#111827] p-5 shadow-xl shadow-[#2f6d5b]/10 sm:p-6">
            <div className="flex items-center justify-between">
              <p className="text-[10px] uppercase tracking-[0.3em] text-[#e5e7eb] sm:text-xs">
                Storewide
              </p>
              <span className="rounded-full metallic-gold px-3 py-1 text-xs text-[#e5e7eb]">
                Auto-applied
              </span>
            </div>
            <div className="mt-6 space-y-4">
              <div className="rounded-2xl bg-gradient-to-br from-[#2f6d5b] via-[#1e293b] to-[#e5e7eb] p-5 sm:p-6">
                <p className="text-xl font-semibold text-[#f8fafc] sm:text-2xl">
                  7% off when you buy 3+ items
                </p>
                <p className="mt-2 text-sm text-[#e5e7eb]">
                  Mix and match across categories—your discount is applied
                  automatically at checkout.
                </p>
                <p className="mt-4 text-2xl font-semibold text-[#2f6d5b] sm:text-3xl">
                  Stock up and save
                </p>
              </div>
              <div className="rounded-2xl border border-dashed border-white/20 bg-[#111827] px-4 py-3 text-sm text-[#e5e7eb]">
                Say it with us: Seasoné (seh-ZON-ay).
              </div>
            </div>
          </div>
        </section>

        <section
          id="shop"
          className="mt-16 grid gap-8 lg:grid-cols-[2fr_1fr]"
        >
          <div className="space-y-6">
            <div className="flex items-end justify-between gap-4">
              <div>
                <h2 className="text-3xl font-semibold text-[#f8fafc]">
                  Shop essentials
                </h2>
                <p className="text-sm text-[#e5e7eb]">
                  Carefully sourced basics for skin, home, and care.
                </p>
              </div>
              <div className="hidden rounded-full border border-white/10 bg-[#111827] px-4 py-2 text-xs uppercase tracking-[0.3em] text-[#e5e7eb] md:block">
                Seasoné (seh-ZON-ay)
              </div>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] transition ${
                    activeCategory === category
                      ? "bg-[#2f6d5b] text-[#e5e7eb]"
                      : "border border-white/10 bg-[#111827] text-[#e5e7eb] hover:border-[#2f6d5b] hover:text-[#2f6d5b]"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
            <div className="mt-4 grid gap-3 rounded-2xl border border-white/10 bg-[#111827] p-4 text-sm text-[#e5e7eb] sm:grid-cols-2 lg:grid-cols-4">
              <label className="flex flex-col gap-2 text-xs uppercase tracking-[0.2em] text-[#e5e7eb]">
                Search
                <input
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                  placeholder="Search products"
                  className="rounded-2xl border border-white/10 bg-[#111827] px-3 py-2 text-sm text-[#f8fafc] outline-none transition focus:border-[#2f6d5b]"
                />
              </label>
              <label className="flex flex-col gap-2 text-xs uppercase tracking-[0.2em] text-[#e5e7eb]">
                Min price
                <input
                  value={minPrice}
                  onChange={(event) => setMinPrice(event.target.value)}
                  placeholder="0"
                  inputMode="numeric"
                  className="rounded-2xl border border-white/10 bg-[#111827] px-3 py-2 text-sm text-[#f8fafc] outline-none transition focus:border-[#2f6d5b]"
                />
              </label>
              <label className="flex flex-col gap-2 text-xs uppercase tracking-[0.2em] text-[#e5e7eb]">
                Max price
                <input
                  value={maxPrice}
                  onChange={(event) => setMaxPrice(event.target.value)}
                  placeholder="100000"
                  inputMode="numeric"
                  className="rounded-2xl border border-white/10 bg-[#111827] px-3 py-2 text-sm text-[#f8fafc] outline-none transition focus:border-[#2f6d5b]"
                />
              </label>
              <label className="flex items-center gap-2 rounded-2xl border border-white/10 bg-[#1e293b] px-3 py-2 text-xs uppercase tracking-[0.2em] text-[#e5e7eb]">
                <input
                  type="checkbox"
                  checked={inStockOnly}
                  onChange={(event) => setInStockOnly(event.target.checked)}
                />
                In stock only
              </label>
            </div>
            {(searchQuery || minPrice || maxPrice || inStockOnly) && (
              <div className="mt-3">
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery("");
                    setMinPrice("");
                    setMaxPrice("");
                    setInStockOnly(false);
                  }}
                  className="rounded-full border border-white/10 bg-[#111827] px-4 py-2 text-xs font-semibold text-[#e5e7eb] transition hover:border-[#2f6d5b] hover:text-[#2f6d5b]"
                >
                  Clear filters
                </button>
              </div>
            )}
            <div className="grid gap-6 md:grid-cols-2">
              {filteredProducts.map((product) => (
                <div
                  key={product.id}
                  className="group rounded-3xl border border-white/10 bg-[#111827] p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="flex items-center justify-between">
                    <span className="rounded-full border border-white/10 metallic-gold px-3 py-1 text-xs uppercase tracking-[0.2em] text-[#e5e7eb]">
                      {product.tag}
                    </span>
                    <span className="text-sm font-semibold text-[#2f6d5b]">
                      {product.stockLabel}
                    </span>
                  </div>
                  <div className="mt-5 overflow-hidden rounded-2xl border border-white/10 bg-[#111827]">
                    <div className="relative h-32 w-full bg-gradient-to-br from-[#1e293b] via-white to-[#e5e7eb] sm:h-40">
                      <Image
                        src={encodeURI(product.image)}
                        alt={product.name}
                        fill
                        className="object-contain p-4"
                        sizes="(min-width: 768px) 240px, 70vw"
                      />
                    </div>
                    <div className="p-5">
                      <p className="text-base font-semibold text-[#f8fafc] sm:text-lg">
                        {product.name}
                      </p>
                      <p className="mt-2 text-sm text-[#e5e7eb]">
                        {product.description}
                      </p>
                    </div>
                  </div>
                  <div className="mt-5 flex items-center justify-between">
                    <p className="text-2xl font-semibold text-[#f8fafc]">
                      {formatPrice(product.price)}
                    </p>
                    <button
                      onClick={() => updateQty(product.id, 1)}
                      className="rounded-full bg-[#2f6d5b] px-5 py-2 text-sm font-semibold text-[#e5e7eb] transition hover:bg-[#275b4d]"
                    >
                      Add to cart
                    </button>
                  </div>
                </div>
              ))}
              {filteredProducts.length === 0 ? (
                <>
                  {Array.from({ length: 2 }).map((_, index) => (
                    <div
                      key={`coming-soon-${index}`}
                      className="rounded-3xl border border-dashed border-white/20 bg-[#111827] p-6 text-center text-sm text-[#e5e7eb]"
                    >
                      <p className="text-xs uppercase tracking-[0.3em] text-[#e5e7eb]">
                        Coming soon
                      </p>
                      <p className="mt-3 text-lg font-semibold text-[#f8fafc]">
                        {activeCategory} essentials
                      </p>
                      <p className="mt-2 text-xs text-[#e5e7eb]">
                        We are stocking this category now. Check back shortly.
                      </p>
                    </div>
                  ))}
                </>
              ) : null}
            </div>
            {filteredProducts.length === 0 && searchQuery ? (
              <div className="mt-4 rounded-2xl border border-white/10 bg-[#111827] px-4 py-3 text-sm text-[#e5e7eb]">
                No products match “{searchQuery}”. Try a different term.
              </div>
            ) : null}
            {activeCategory === "All" && missingCategories.length > 0 ? (
              <div className="mt-10">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-[#f8fafc]">
                    Coming soon
                  </h3>
                  <span className="text-xs text-[#e5e7eb]">
                    More categories on the way
                  </span>
                </div>
                <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {missingCategories.map((category) => (
                    <div
                      key={category}
                      className="rounded-2xl border border-dashed border-white/20 bg-[#111827] p-4 text-sm text-[#e5e7eb]"
                    >
                      <p className="text-xs uppercase tracking-[0.3em] text-[#e5e7eb]">
                        Coming soon
                      </p>
                      <p className="mt-2 font-semibold text-[#f8fafc]">
                        {category}
                      </p>
                      <p className="mt-2 text-xs">
                        We are building this category now.
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ) : null}
          </div>

          <aside className="h-fit space-y-4 rounded-3xl border border-white/10 bg-[#111827] p-6 shadow-xl shadow-[#2f6d5b]/10 md:sticky md:top-24">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-semibold text-[#f8fafc]">Your cart</h3>
              <span className="rounded-full metallic-gold px-3 py-1 text-xs text-[#e5e7eb]">
                {itemCount} item{itemCount === 1 ? "" : "s"}
              </span>
            </div>
            <div className="space-y-4">
              {cartItems.length === 0 ? (
                <p className="rounded-2xl border border-dashed border-white/20 bg-[#111827] px-4 py-6 text-sm text-[#e5e7eb]">
                  Your cart is empty. Add a few essentials to begin.
                </p>
              ) : (
                cartItems.map((item) => (
                  <div
                    key={item.product?.id}
                    className="rounded-2xl border border-white/10 bg-[#1e293b] p-4"
                  >
                    <p className="text-sm font-semibold text-[#f8fafc]">
                      {item.product?.name}
                    </p>
                    <p className="text-xs text-[#e5e7eb]">
                      {formatPrice(item.product?.price ?? 0)}
                    </p>
                    <div className="mt-3 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() =>
                            updateQty(item.product?.id ?? "", -1)
                          }
                          className="h-8 w-8 rounded-full border border-white/10 bg-[#111827] text-[#e5e7eb] transition hover:border-[#2f6d5b]"
                        >
                          -
                        </button>
                        <span className="text-sm font-semibold text-[#f8fafc]">
                          {item.qty}
                        </span>
                        <button
                          onClick={() =>
                            updateQty(item.product?.id ?? "", 1)
                          }
                          className="h-8 w-8 rounded-full border border-white/10 bg-[#111827] text-[#e5e7eb] transition hover:border-[#2f6d5b]"
                        >
                          +
                        </button>
                      </div>
                      <p className="text-sm font-semibold text-[#f8fafc]">
                        {formatPrice((item.product?.price ?? 0) * item.qty)}
                      </p>
                    </div>
                  </div>
                ))
              )}
            </div>
            <div className="rounded-2xl border border-white/10 bg-[#111827] p-4">
              <div className="flex items-center justify-between text-sm text-[#e5e7eb]">
                <span>Subtotal</span>
                <span className="font-semibold text-[#f8fafc]">
                  {formatPrice(subtotal)}
                </span>
              </div>
              {discountAmount > 0 ? (
                <div className="mt-2 flex items-center justify-between text-sm text-[#e5e7eb]">
                  <span>Discount (7% off 3+)</span>
                  <span className="font-semibold text-[#f8fafc]">
                    -{formatPrice(discountAmount)}
                  </span>
                </div>
              ) : null}
              <div className="mt-2 flex items-center justify-between text-sm text-[#e5e7eb]">
                <span>Total</span>
                <span className="font-semibold text-[#f8fafc]">
                  {formatPrice(totalAfterDiscount)}
                </span>
              </div>
              <p className="mt-2 text-xs text-[#e5e7eb]">
                Taxes and delivery calculated at checkout.
              </p>
              <a
                href="#checkout"
                className="mt-4 block w-full rounded-full bg-[#2f6d5b] px-4 py-3 text-center text-sm font-semibold text-[#e5e7eb] transition hover:bg-[#275b4d]"
              >
                Proceed to checkout
              </a>
            </div>
          </aside>
        </section>

        <section
          id="checkout"
          className="mt-16 rounded-3xl border border-white/10 bg-[#111827] p-6 shadow-xl shadow-[#2f6d5b]/10 sm:p-8"
        >
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-2xl font-semibold text-[#f8fafc] sm:text-3xl">
                Checkout
              </h2>
              <p className="text-sm text-[#e5e7eb]">
                Pay by Airtel Money or bank transfer, then we confirm delivery.
              </p>
            </div>
            <span className="rounded-full border border-white/10 bg-[#111827] px-4 py-2 text-xs uppercase tracking-[0.3em] text-[#e5e7eb]">
              Provision, in its season. 🍯
            </span>
          </div>

          <form className="mt-8 grid gap-4 md:grid-cols-2">
            <label className="flex flex-col gap-2 text-sm text-[#e5e7eb]">
              Full name
              <input
                required
                value={fullName}
                onChange={(event) => setFullName(event.target.value)}
                className="rounded-2xl border border-white/10 bg-[#111827] px-4 py-3 text-sm text-[#f8fafc] outline-none transition focus:border-[#2f6d5b]"
                placeholder="Customer name"
              />
            </label>
            <label className="flex flex-col gap-2 text-sm text-[#e5e7eb]">
              Email address
              <input
                required
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="rounded-2xl border border-white/10 bg-[#111827] px-4 py-3 text-sm text-[#f8fafc] outline-none transition focus:border-[#2f6d5b]"
                placeholder="name@email.com"
              />
            </label>
            <label className="flex flex-col gap-2 text-sm text-[#e5e7eb]">
              Phone number
              <input
                required
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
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
              Delivery address
              <input
                required
                value={address}
                onChange={(event) => setAddress(event.target.value)}
                className="rounded-2xl border border-white/10 bg-[#111827] px-4 py-3 text-sm text-[#f8fafc] outline-none transition focus:border-[#2f6d5b]"
                placeholder="Area, street, and notes"
              />
            </label>
            <div className="md:col-span-2 rounded-2xl border border-white/10 bg-[#111827] px-4 py-4 text-sm text-[#e5e7eb]">
              <p className="font-semibold text-[#f8fafc]">Payment options</p>
              <p className="mt-1 text-xs text-[#e5e7eb]">
                Choose how you will pay. You can send proof after placing the
                order if needed.
              </p>
              <div className="mt-3 grid gap-3 md:grid-cols-2">
                <label className="flex cursor-pointer items-start gap-3 rounded-2xl border border-white/10 bg-[#1e293b] p-4">
                  <input
                    type="radio"
                    name="paymentMethod"
                    checked={paymentMethod === "airtel"}
                    onChange={() => setPaymentMethod("airtel")}
                    className="mt-1"
                  />
                  <div>
                    <p className="text-sm font-semibold text-[#f8fafc]">
                      Airtel Money
                    </p>
                    <p className="text-xs text-[#e5e7eb]">
                      Pay to +265 995 436 104
                    </p>
                    <p className="text-xs text-[#e5e7eb]">
                      Withdrawal confirmed after delivery.
                    </p>
                  </div>
                </label>
                <label className="flex cursor-pointer items-start gap-3 rounded-2xl border border-white/10 bg-[#1e293b] p-4">
                  <input
                    type="radio"
                    name="paymentMethod"
                    checked={paymentMethod === "bank"}
                    onChange={() => setPaymentMethod("bank")}
                    className="mt-1"
                  />
                  <div>
                    <p className="text-sm font-semibold text-[#f8fafc]">
                      National Bank Transfer
                    </p>
                    <p className="text-xs text-[#e5e7eb]">
                      Collina Nkhambule
                    </p>
                    <p className="text-xs text-[#e5e7eb]">
                      Victoria Avenue Branch
                    </p>
                    <p className="text-xs text-[#e5e7eb]">
                      Account: 1011270642
                    </p>
                  </div>
                </label>
              </div>
            </div>
            <div className="md:col-span-2 rounded-2xl border border-white/10 bg-[#1e293b] px-4 py-3 text-sm text-[#e5e7eb]">
              Delivery fee will be confirmed at drop-off (COD) for now.
            </div>
            <label className="flex flex-col gap-2 text-sm text-[#e5e7eb] md:col-span-2">
              Delivery notes
              <textarea
                className="min-h-[120px] rounded-2xl border border-white/10 bg-[#111827] px-4 py-3 text-sm text-[#f8fafc] outline-none transition focus:border-[#2f6d5b]"
                placeholder="Preferred drop-off time, gate instructions, etc."
                value={notes}
                onChange={(event) => setNotes(event.target.value)}
              />
            </label>
            {errorMessage ? (
              <div className="md:col-span-2 rounded-2xl border border-[#2f6d5b]/40 bg-[#1e293b] px-4 py-3 text-sm text-[#dc2626]">
                {errorMessage}
              </div>
            ) : null}
            {toastMessage ? (
              <div className="md:col-span-2 rounded-2xl border border-[#2f6d5b]/40 bg-[#1e293b] px-4 py-3 text-sm text-[#f8fafc]">
                {toastMessage}
              </div>
            ) : null}
            <div className="md:col-span-2 grid gap-3 md:grid-cols-2">
              <button
                type="button"
                onClick={() => handleSendOrder("email")}
                className="flex items-center justify-center rounded-full bg-[#2f6d5b] px-6 py-4 text-sm font-semibold text-[#e5e7eb] shadow-lg shadow-[#2f6d5b]/20 transition hover:bg-[#275b4d]"
              >
                Send order by email
              </button>
              <button
                type="button"
                onClick={() => handleSendOrder("whatsapp")}
                className="flex items-center justify-center rounded-full bg-[#2f6d5b] px-6 py-4 text-sm font-semibold text-[#e5e7eb] shadow-lg shadow-[#2f6d5b]/20 transition hover:bg-[#275b4d]"
              >
                Send order on WhatsApp
              </button>
            </div>
          </form>
        </section>
      </main>

      <footer className="border-t border-white/10 bg-[#1e293b]/95">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-6 py-10 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 overflow-hidden rounded-2xl border border-white/10 bg-[#111827]">
              <Image
                src="/Logo.png"
                alt="Seasoné Essentials logo"
                width={96}
                height={96}
              />
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.28em] text-[#e5e7eb]">
                Seasoné Essentials
              </p>
              <p className="text-xs text-[#e5e7eb]">
                Seasoné (seh-ZON-ay)
              </p>
            </div>
          </div>
          <div className="text-sm text-[#e5e7eb]">
            Provision, in its season. 🍯
          </div>
        </div>
      </footer>
    </div>
  );
}

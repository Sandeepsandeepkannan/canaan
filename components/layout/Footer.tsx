import Link from "next/link";
import { MapPin, Phone, Mail, Clock, ShieldCheck } from "lucide-react";

const CATEGORY_LINKS = [
  { label: "Rosaries", href: "/categories?category=rosaries" },
  { label: "Crucifixes", href: "/categories?category=crucifixes" },
  { label: "Sacred Statues & Cribs", href: "/categories?category=statues" },
  { label: "Altar & Beeswax Candles", href: "/categories?category=candles" },
  {
    label: "Church Accessories",
    href: "/categories?category=church-accessories",
  },
  {
    label: "Religious Gifts & Hampers",
    href: "/categories?category=religious-gifts",
  },
];

const QUICK_LINKS = [
  { label: "Home", href: "/" },
  { label: "Christmas Special Offers", href: "/offers" },
  {
    label: "Wholesale & Parish Bulk Orders",
    href: "/contact?enquiry=wholesale",
  },
  { label: "About mycanon.in", href: "/about" },
  { label: "Contact Us", href: "/contact" },
  { label: "Shopping Cart", href: "/cart" },
];

const POLICY_LINKS = [
  { label: "Shipping & Delivery Policy", href: "/about#policies" },
  { label: "Returns & Replacement Policy", href: "/about#policies" },
  { label: "Privacy Policy", href: "/about#policies" },
  { label: "Terms & Conditions", href: "/about#policies" },
  { label: "GST & Parish Invoicing", href: "/contact?enquiry=wholesale" },
];

export function Footer() {
  return (
    <footer className="bg-[#3b0000] text-white border-t-4 border-[#D4AF37]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand & Contact */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 ring-1 ring-[#D4AF37]/60">
                <svg
                  viewBox="0 0 24 24"
                  className="h-5 w-5 text-[#D4AF37]"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 2v20" />
                  <path d="M6 8h12" />
                </svg>
              </div>
              <div>
                <span className="font-serif text-2xl font-bold tracking-tight text-white">
                  mycanon<span className="text-[#D4AF37]">.in</span>
                </span>
                <p className="text-[11px] uppercase tracking-[0.16em] text-[#F7E7B4]/80">
                  Church Essentials &amp; Sacred Gifts
                </p>
              </div>
            </Link>

            <p className="text-sm leading-relaxed text-white/80 max-w-sm">
              India&apos;s trusted destination for handcrafted church brassware,
              devotional rosaries, hand-painted statues, beeswax candles, and
              meaningful Christmas gifts for families and parishes.
            </p>

            <div className="space-y-2.5 text-sm text-white/85">
              <p className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" />
                <span>
                  Cathedral Arcade, Broadway, Ernakulam, Kochi, Kerala 682031
                </span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#D4AF37]" />
                <span>+91 484 239 8410 / +91 98470 55100</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#D4AF37]" />
                <span>care@mycanon.in</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 shrink-0 text-[#D4AF37]" />
                <span>Mon – Sat: 9:30 AM – 7:30 PM IST</span>
              </p>
            </div>

            {/* Social Media Links */}
            <div className="flex items-center gap-3 pt-1">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="mycanon.in on Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-white/90 hover:bg-[#D4AF37] hover:text-[#2a0a0a] transition-colors"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-4 w-4 fill-current"
                  aria-hidden="true"
                >
                  <path d="M13.5 9H16V6h-2.5C11.6 6 10 7.6 10 9.5V11H8v3h2v7h3v-7h2.5l.5-3H13V9.5c0-.3.2-.5.5-.5Z" />
                </svg>
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="mycanon.in on Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-white/90 hover:bg-[#D4AF37] hover:text-[#2a0a0a] transition-colors"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-4 w-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="mycanon.in on YouTube"
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-white/90 hover:bg-[#D4AF37] hover:text-[#2a0a0a] transition-colors"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-4 w-4 fill-current"
                  aria-hidden="true"
                >
                  <path d="M21.6 7.2a2.7 2.7 0 0 0-1.9-1.9C18 4.8 12 4.8 12 4.8s-6 0-7.7.5A2.7 2.7 0 0 0 2.4 7.2 28.6 28.6 0 0 0 2 12a28.6 28.6 0 0 0 .4 4.8 2.7 2.7 0 0 0 1.9 1.9c1.7.5 7.7.5 7.7.5s6 0 7.7-.5a2.7 2.7 0 0 0 1.9-1.9A28.6 28.6 0 0 0 22 12a28.6 28.6 0 0 0-.4-4.8ZM10 15.2V8.8L15.5 12 10 15.2Z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Shop Categories */}
          <div className="lg:col-span-3">
            <h3 className="font-serif text-base font-semibold text-[#F7E7B4]">
              Shop Categories
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {CATEGORY_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-white/80 hover:text-[#D4AF37] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Useful Links */}
          <div className="lg:col-span-3">
            <h3 className="font-serif text-base font-semibold text-[#F7E7B4]">
              Useful Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {QUICK_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-white/80 hover:text-[#D4AF37] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Policies & Trust */}
          <div className="lg:col-span-2">
            <h3 className="font-serif text-base font-semibold text-[#F7E7B4]">
              Customer Policies
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {POLICY_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-white/80 hover:text-[#D4AF37] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col gap-4 border-t border-white/15 pt-7 text-xs text-white/75 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © 2026 <strong className="text-white">mycanon.in</strong>. All rights
            reserved. Serving parishes &amp; Christian homes across India.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <span className="inline-flex items-center gap-1.5 text-[#F7E7B4]">
              <ShieldCheck className="h-4 w-4 text-[#D4AF37]" />
              UPI, Cards &amp; NetBanking Protected
            </span>
            <span className="inline-flex items-center gap-1.5 text-white/80">
              Christmas Collection 2026
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

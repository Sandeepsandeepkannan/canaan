import { Suspense } from "react";
import type { Metadata } from "next";
import { Building2, Clock, Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/store/ContactForm";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = {
  title: "Contact Us & Bulk Enquiries",
  description:
    "Reach mycanon.in for retail support, parish bulk orders, wholesale pricing, and custom Christmas gift hampers.",
};

export default function ContactPage() {
  return (
    <div className="flex flex-col">
      {/* Header */}
      <section className="bg-[#550000] text-white border-b-4 border-[#D4AF37]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-14">
          <Badge variant="goldSolid" className="mb-3 px-3.5 py-1 text-xs">
            Parish &amp; Customer Support
          </Badge>
          <h1 className="font-serif text-3xl font-bold sm:text-5xl">
            Contact <span className="text-[#D4AF37]">mycanon.in</span>
          </h1>
          <p className="mt-3 max-w-2xl text-base text-white/85">
            Questions about a Nativity crib set, custom choir gift packs, or
            wholesale church brassware? Our team is honoured to assist you.
          </p>
        </div>
      </section>

      {/* Main Contact Grid */}
      <section className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Info Column */}
          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-3xl border border-[#eadfd7] bg-white p-6 shadow-sm space-y-5">
              <h2 className="font-serif text-xl font-bold text-[#550000]">
                Store &amp; Dispatch Details
              </h2>

              <div className="space-y-4 text-sm text-[#3b2b2b]">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#550000]" />
                  <div>
                    <p className="font-bold text-[#1f1616]">
                      Flagship Showroom &amp; Fulfillment Hub
                    </p>
                    <p className="text-[#6b5656]">
                      14/482 Broadway Sacred Arcade, Ernakulam, Kochi, Kerala
                      682031
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#550000]" />
                  <div>
                    <p className="font-bold text-[#1f1616]">
                      Phone &amp; WhatsApp Desk
                    </p>
                    <a
                      href="tel:+919847055100"
                      className="text-[#550000] font-semibold hover:underline"
                    >
                      +91 98470 55100
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#550000]" />
                  <div>
                    <p className="font-bold text-[#1f1616]">Email Support</p>
                    <a
                      href="mailto:care@mycanon.in"
                      className="text-[#550000] font-semibold hover:underline"
                    >
                      care@mycanon.in
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#165B35]" />
                  <div>
                    <p className="font-bold text-[#1f1616]">Working Hours</p>
                    <p className="text-[#6b5656]">
                      Monday – Saturday: 9:00 AM – 7:00 PM IST
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-3xl bg-[#550000] p-6 text-white space-y-3">
              <div className="flex items-center gap-2 text-[#D4AF37]">
                <Building2 className="h-5 w-5" />
                <h3 className="font-serif text-lg font-bold">
                  Wholesale &amp; Bulk Orders
                </h3>
              </div>
              <p className="text-sm text-white/85 leading-relaxed">
                Ordering for a parish feast, First Holy Communion batch, or
                Christmas choir celebration? Enjoy 15%–25% wholesale pricing,
                custom organza pouches, and formal GST invoices.
              </p>
            </div>
          </div>

          {/* Right Form Column */}
          <div className="lg:col-span-7">
            <Suspense
              fallback={
                <div className="h-96 rounded-3xl bg-[#f5eee8] animate-pulse" />
              }
            >
              <ContactForm />
            </Suspense>
          </div>
        </div>
      </section>
    </div>
  );
}

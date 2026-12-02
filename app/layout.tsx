import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/context/StoreContext";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WishlistDrawer } from "@/components/store/WishlistDrawer";
import { AccountDrawer } from "@/components/store/AccountDrawer";
import { ToastViewport } from "@/components/store/ToastViewport";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "mycanon.in | Church Products, Rosaries & Religious Gifts Store",
    template: "%s | mycanon.in",
  },
  description:
    "Discover handcrafted rosaries, rosewood crucifixes, Nativity sets, pure beeswax church candles, liturgical brassware, and meaningful Christmas religious gifts across India.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${jakarta.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#FFFDFB] text-[#1f1616]">
        <StoreProvider>
          <AnnouncementBar />
          <Navbar />
          <main className="flex-1 overflow-x-clip">{children}</main>
          <Footer />
          <WishlistDrawer />
          <AccountDrawer />
          <ToastViewport />
        </StoreProvider>
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import Script from "next/script";
import { Instrument_Sans, Prata } from "next/font/google";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { ScrollBar } from "@/components/ScrollBar";
import { StorePricesProvider } from "@/components/StorePrices";
import { getStorePrices } from "@/data/store-prices";
import "./globals.css";

// Prata ships in one weight and no italic, so headings set in "light" render at 400.
const serif = Prata({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const sans = Instrument_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  // Set NEXT_PUBLIC_SITE_URL to the production domain before launch.
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: {
    default: "Vitality Elite Club — Longevity, refined.",
    template: "%s | Vitality Elite Club",
  },
  description:
    "Premium IV NAD+ therapy and wellness. A more considered approach to cellular health and healthy ageing.",
};

/** The store's current prices (cached, refreshed every 15 minutes) for the sections that render in the browser. */
async function StorePrices({ children }: { children: React.ReactNode }) {
  return <StorePricesProvider prices={await getStorePrices()}>{children}</StorePricesProvider>;
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable} antialiased`}>
      <body className="min-h-screen bg-ivory text-charcoal font-sans">
        {/* A refresh always starts at the top of the page (unless the link points to a #section).
            Runs before first paint, so the browser never jumps back to the old scroll position. */}
        <Script id="scroll-to-top" strategy="beforeInteractive">
          {"history.scrollRestoration='manual';if(!location.hash)window.scrollTo(0,0);"}
        </Script>
        <SmoothScroll />
        <ScrollBar />
        <StorePrices>{children}</StorePrices>
      </body>
    </html>
  );
}

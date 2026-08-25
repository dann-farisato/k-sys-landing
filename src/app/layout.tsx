import type { Metadata, Viewport } from "next";
import {
  Bodoni_Moda,
  Lexend,
  Plus_Jakarta_Sans,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";

/* Loaded for one job only: the wordmark, which must match the app. */
const lexend = Lexend({
  subsets: ["latin"],
  weight: ["800"],
  variable: "--font-lexend",
  display: "swap",
});

/* Body and mono are the app's own faces, so the landing page and the
   product still read as one brand. Display is the exception: a
   high-contrast Didone carries the editorial half of the design. */
const bodoni = Bodoni_Moda({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  variable: "--font-bodoni",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const jbMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-jbmono",
  display: "swap",
});

const DESCRIPTION =
  "K—System is the multi-tenant restaurant management system for fine dining. " +
  "Recipe bible, live inventory, and AI forecasting on one pass. " +
  "Pilot kitchens cut stock-outs 40% and food waste 15%.";

export const metadata: Metadata = {
  metadataBase: new URL("https://k-system.io"),
  title: {
    default: "K—System · Restaurant Intelligence",
    template: "%s · K—System",
  },
  description: DESCRIPTION,
  keywords: [
    "restaurant management system",
    "kitchen inventory software",
    "fine dining",
    "food cost control",
    "recipe management",
    "food waste reduction",
  ],
  openGraph: {
    type: "website",
    siteName: "K—System",
    title: "K—System · Restaurant Intelligence",
    description: DESCRIPTION,
    locale: "en_IE",
  },
  twitter: {
    card: "summary_large_image",
    title: "K—System · Restaurant Intelligence",
    description: DESCRIPTION,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#131210",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${bodoni.variable} ${lexend.variable} ${jakarta.variable} ${jbMono.variable}`}
    >
      <body className="antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:bg-lemon focus:px-4 focus:py-3 focus:text-night label"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}

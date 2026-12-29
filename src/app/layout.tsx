import type { Metadata, Viewport } from "next";
import {
  Bodoni_Moda,
  Lexend,
  Plus_Jakarta_Sans,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";

const lexend = Lexend({
  subsets: ["latin"],
  weight: ["800"],
  variable: "--font-lexend",
  display: "swap",
});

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
  "K—System connects restaurant recipes, inventory, purchasing and sales intelligence. " +
  "A clearer operating picture for chefs, owners and hospitality teams.";

export const metadata: Metadata = {
  metadataBase: new URL("https://ksystem.ai"),
  title: {
    default: "K—System · Restaurant Intelligence Operating System",
    template: "%s · K—System",
  },
  description: DESCRIPTION,
  keywords: [
    "restaurant intelligence",
    "restaurant operations software",
    "recipe costing",
    "restaurant inventory management",
    "food cost control",
    "menu planning",
    "restaurant purchasing",
    "hospitality analytics",
  ],
  openGraph: {
    type: "website",
    siteName: "K—System",
    title: "K—System · Restaurant Intelligence Operating System",
    description: DESCRIPTION,
    locale: "en_IE",
    url: "https://ksystem.ai",
  },
  twitter: {
    card: "summary_large_image",
    title: "K—System · Restaurant Intelligence Operating System",
    description: DESCRIPTION,
  },
  alternates: {
    canonical: "https://ksystem.ai",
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

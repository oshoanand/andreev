import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

// Inter is a clean, modern sans-serif with excellent Cyrillic support
const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin", "cyrillic"],
  display: "swap",
});

// Playfair Display adds the "elegant/artisanal" look for headings
const playfair = Playfair_Display({
  variable: "--font-serif",
  subsets: ["latin", "cyrillic"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://andreev-one.vercel.app"), // Replace with your actual domain
  title: {
    default: "Натуральные соусы и пасты | ООО ИЛЬИН ДЕНЬ",
    template: "%s | ООО ИЛЬИН ДЕНЬ",
  },
  description:
    "Натуральные фермерские продукты ручной работы: томатные соусы, фруктовые джемы и варенье. 100% органика, без консервантов. С грядки прямо в банку.",
  keywords: [
    "натуральные продукты",
    "томатный соус",
    "джем",
    "варенье",
    "фермерские продукты",
    "органика",
    "без консервантов",
    "Harvest & Hearth",
    "купить соус",
    "домашнее варенье",
  ],
  authors: [{ name: "Harvest & Hearth Team" }],
  creator: "Harvest & Hearth",
  publisher: "Harvest & Hearth",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: "Вкус настоящего лета | Harvest & Hearth ",
    description:
      "Премиальные соусы и джемы из свежайших ингредиентов. Откройте для себя вкус настоящей фермерской еды.",
    url: "https://andreev-one.vercel.app",
    siteName: "Harvest & Hearth",
    // Next.js automatically detects app/opengraph-image.tsx and adds it here
    locale: "ru_RU",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ООО ИЛЬИН ДЕНЬ | Натуральные продукты",
    description:
      "Фермерские соусы и джемы. Ручная работа, натуральные ингредиенты.",
    // Next.js automatically uses the opengraph-image for Twitter if no twitter image is provided
  },
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className="scroll-smooth" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${playfair.variable} antialiased font-sans text-stone-900 bg-white selection:bg-red-100 selection:text-red-900`}
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}

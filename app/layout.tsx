import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { AppProviders } from "@/components/providers/app-providers";
import { Navbar } from "@/components/layout/navbar";
import { SmartSearchProvider } from "@/components/search";
import { Footer } from "@/components/layout/footer";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://voltedge.com"),
  title: {
    default: "VoltEdge | Premium Electrical Appliances",
    template: "%s | VoltEdge",
  },
  description:
    "Discover premium electrical appliances with futuristic design and uncompromising performance. Shop TVs, kitchen, laundry, and smart home essentials.",
  keywords: [
    "premium appliances",
    "electrical appliances",
    "smart home",
    "OLED TV",
    "refrigerator",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "VoltEdge",
    title: "VoltEdge | Premium Electrical Appliances",
    description:
      "Premium electrical appliances engineered for the modern home.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafafa" },
    { media: "(prefers-color-scheme: dark)", color: "#050508" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${geistSans.variable} ${geistMono.variable} h-full`}>
      <body className="min-h-full flex flex-col antialiased">
        <ThemeProvider>
          <AppProviders>
            <SmartSearchProvider>
              <Navbar />
              <main className="flex-1">{children}</main>
              <Footer />
            </SmartSearchProvider>
          </AppProviders>
        </ThemeProvider>
      </body>
    </html>
  );
}

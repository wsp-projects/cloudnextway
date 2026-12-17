import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "@/styles/style.css";
import "@/styles/animations.css";
import { Config } from "@/components/Config";
import { ClientEffects } from "@/components/ClientEffects";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { DEFAULT_META, SITE_CONFIG } from "@/config/siteConfig";

function getMetadataBase(): URL | undefined {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!raw) return undefined;
  try {
    return new URL(raw);
  } catch {
    return undefined;
  }
}

export const metadata: Metadata = {
  metadataBase: getMetadataBase(),
  title: DEFAULT_META.title,
  description: DEFAULT_META.description,
  keywords: DEFAULT_META.keywords,
  authors: [{ name: SITE_CONFIG.author }],
  icons: {
    icon: "/assets/images/favicon.png",
    shortcut: "/assets/images/favicon.png",
    apple: "/assets/images/favicon.png",
  },
  openGraph: {
    type: "website",
    url: getMetadataBase()?.toString(),
    title: DEFAULT_META.title,
    description: DEFAULT_META.description,
    images: [{ url: DEFAULT_META.ogImage }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <Config>
          <ClientEffects />
          <Header />
          {children}
          <Footer />
        </Config>
        <Analytics />
      </body>
    </html>
  );
}

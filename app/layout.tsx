import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { ThemeProvider } from "@/providers/ThemeProvider";
import "./globals.css";

const geist = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-sans",
  display: "swap",
});

const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-mono",
  display: "swap",
});

const DESCRIPTION =
  "Alex Frank is a software engineer at Southwest Airlines, building the crew scheduling applications that more than 25,000 pilots and flight attendants depend on every day.";

export const metadata: Metadata = {
  metadataBase: new URL("https://alexfrankcodes.com"),
  title: {
    default: "Alex Frank | Software Engineer",
    template: "%s | Alex Frank",
  },
  description: DESCRIPTION,
  alternates: {
    canonical: "/",
  },
  manifest: "/site.webmanifest",
  openGraph: {
    title: "Alex Frank | Software Engineer",
    description: DESCRIPTION,
    url: "https://alexfrankcodes.com",
    siteName: "alexfrankcodes.com",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Alex Frank | Software Engineer",
    description: DESCRIPTION,
  },
};

// mirrors --background in globals.css so the browser chrome matches the page
export const viewport: Viewport = {
  // Dark is the default whatever the system setting, so the browser
  // chrome matches it.
  themeColor: "#111215",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${geist.variable} ${geistMono.variable} antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          themes={["light", "dark"]}
          enableSystem
          disableTransitionOnChange
        >
          <a
            href="#content"
            className="btn btn-primary sr-only focus-visible:not-sr-only focus-visible:fixed focus-visible:left-4 focus-visible:top-4 focus-visible:z-50"
          >
            Skip to content
          </a>
          {children}
          <Analytics />
          <SpeedInsights />
        </ThemeProvider>
      </body>
    </html>
  );
}

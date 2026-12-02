import { Theme } from "@radix-ui/themes";
import "@radix-ui/themes/styles.css";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import AuthProvider from "./auth/AuthProvider";
import "./globals.css";
import "./theme-config.css";
import QueryClientProvider from "./QueryClientProvider";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://your-domain.com"),
  title: {
    default: "Issue Tracker",
    template: "%s | Issue Tracker",
  },
  description: "Track, organize and resolve project issues in one place.",
  openGraph: {
    title: "Issue Tracker",
    description: "Track, organize, and resolve project issues in one place.",
    url: "/",
    siteName: "Issue Tracker",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Issue Tracker dashboard preview",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Issue Tracker",
    description: "Track, organize, and resolve project issues in one place.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full pb-7 mb:mb-0 flex flex-col">
        <Theme accentColor="yellow">
          <QueryClientProvider>
            <AuthProvider>
              <main>{children}</main>
            </AuthProvider>
          </QueryClientProvider>
        </Theme>
      </body>
    </html>
  );
}

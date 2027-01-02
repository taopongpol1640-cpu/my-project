import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Prompt } from "next/font/google";
import { channel, shareImage } from "./channel";
import "./globals.css";

const prompt = Prompt({
  variable: "--font-prompt",
  subsets: ["thai", "latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(channel.siteUrl),
  title: `${channel.name} | ${channel.tagline}`,
  description: channel.intro,
  openGraph: {
    title: `${channel.name} | ${channel.tagline}`,
    description: channel.intro,
    url: "/",
    siteName: channel.name,
    locale: "th_TH",
    type: "website",
    images: [shareImage],
  },
  twitter: { card: "summary_large_image", images: [shareImage.url] },
  ...(channel.googleSiteVerification && {
    verification: { google: channel.googleSiteVerification },
  }),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="th" className={`${prompt.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans">
        {children}
        <Analytics />
      </body>
    </html>
  );
}

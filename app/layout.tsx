import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://smallvec.rs"),
  title: "SmallVec — Support ongoing maintenance",
  description:
    "The $500 monthly goal supports SmallVec’s ongoing maintenance: issue triage, reviews, testing, security fixes, and releases. One-time sponsorships are appreciated too.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "SmallVec — Support ongoing maintenance",
    description:
      "Help fund SmallVec’s ongoing maintenance with the $500 monthly goal. SmallVec is used inside the Rust compiler and has more than 175,000 transitive dependents.",
    url: "https://smallvec.rs",
    siteName: "SmallVec",
    type: "website",
  },
  icons: {
    icon: "/smallvec-mark.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}

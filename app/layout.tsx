import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  weight: ["300", "400", "500", "600", "700", "900"],
  style: ["normal", "italic"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "The Jali Podcast | Melyssa Barrett",
  description:
    "The Jali Podcast with host Melyssa Barrett — conversations on diversity, inclusion, and equity, rooted in the principles of Kwanzaa and African American storytelling.",
  keywords: [
    "The Jali Podcast",
    "Melyssa Barrett",
    "diversity",
    "inclusion",
    "equity",
    "Kwanzaa",
    "African American history",
  ],
  openGraph: {
    title: "The Jali Podcast | Melyssa Barrett",
    description:
      "Conversations on diversity, inclusion, and equity — hosted by Melyssa Barrett.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${jakarta.variable}`}>
      <body>
        {children}
      </body>
    </html>
  );
}
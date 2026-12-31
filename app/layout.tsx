import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://planit-liart.vercel.app"),
  title: {
    default: "Planit | Collaborative Task Management Tool",
    template: `%s | Planit | Collaborative Task Management Tool`,
  },
  description:
    "Planit is a simple task board for teams. Plan work with boards, lists and cards, share them with your workspace, and see what changed.",
  openGraph: {
    title: "Planit | Collaborative Task Management Tool",
    images: [
      {
        url: "/OpenGraph.png",
        width: 1200,
        height: 630,
        alt: "Planit logo beside a task board with To do, Doing and Done lists",
      },
    ],
    description:
      "Planit is a simple task board for teams. Plan work with boards, lists and cards, share them with your workspace, and see what changed.",
    type: "website",
    url: "https://planit-liart.vercel.app/",
    siteName: "Planit",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
  },
  authors: {
    name: "Saikat Samanta",
    url: "https://portfolio-one-gilt-34.vercel.app/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={poppins.className}>
        {children}
        <Analytics />
      </body>
    </html>
  );
}

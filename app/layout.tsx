import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/app/theme-provider";
import { siteUrl } from "@/data";

const inter = Inter({ subsets: ["latin"] });

const siteDescription =
  "Frontend / Full-Stack Engineer with 5+ years in product teams, now building docmind, an AI assistant for German letters.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Zohaib's Portfolio",
  description: siteDescription,
  openGraph: {
    title: "Zohaib's Portfolio",
    description: siteDescription,
    images: [{ url: "/og.png", width: 1200, height: 630 }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}

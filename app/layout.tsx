import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/app/theme-provider";

const inter = Inter({ subsets: ["latin"] });

const siteDescription =
  "Senior Frontend Engineer with 5+ years in product teams, now building full-stack AI products.";

export const metadata: Metadata = {
  title: "Zohaib's Portfolio",
  description: siteDescription,
  openGraph: {
    title: "Zohaib's Portfolio",
    description: siteDescription,
    // TODO: add an Open Graph image (e.g. public/og.png, 1200x630) and reference it here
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

import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Menu from "@/components/Menu";
import Footer from "@/components/Footer";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Kaima Hotel & Resort",
  description: "Enjoy a luxurious stay at our hotel",
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
  openGraph: {
    title: "Kaima Hotel & Resort",
    description: "Enjoy a luxurious stay at our hotel",
    url: "https://kaimahotel.com",
    siteName: "Kaima Hotel & Resort",
    images: [
      {
        url: "/elegant-restaurant-interior-detail-brass-door-hand.jpg",
        width: 1200,
        height: 630,
        alt: "Kaima Hotel & Resort Interior",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <main className="dark bg-primary-main relative min-h-screen w-full overflow-hidden">
            <Menu />
            {children}
            <Footer />
          </main>
        </ThemeProvider>
      </body>
    </html>
  );
}

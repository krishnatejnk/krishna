import type { Metadata, Viewport } from "next";
import { Radio_Canada, Radio_Canada_Big } from "next/font/google";
import { Header } from "@/components/site/header";
import "./globals.css";

const text = Radio_Canada({ subsets: ["latin"], variable: "--font-radio-canada" });
const display = Radio_Canada_Big({ subsets: ["latin"], variable: "--font-radio-canada-big" });

export const metadata: Metadata = {
  metadataBase: new URL("https://krishnatejnk.com"),
  title: { default: "Krishna Tej, software engineer", template: "%s | Krishna Tej" },
  description: "Krishna Tej builds product interfaces and the systems behind them. Try the working demos.",
  openGraph: { type: "website", siteName: "Krishna Tej", images: ["/krishna.jpg"] },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#1a0b0e" },
  ],
};

// Runs before first paint, so a saved dark theme never flashes white.
const setTheme = `try{var t=localStorage.getItem("theme")}catch(e){}document.documentElement.dataset.theme=t==="dark"||t==="light"?t:matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-CA" className={`${text.variable} ${display.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: setTheme }} />
      </head>
      <body>
        <a href="#main" className="sr-only z-50 rounded-control bg-primary px-4 py-2.5 text-on-primary focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
          Skip to content
        </a>
        <Header />
        <main id="main" tabIndex={-1} className="outline-none">{children}</main>
        <footer className="mt-24 border-t">
          <div className="shell flex flex-wrap justify-between gap-x-8 gap-y-2 py-8 text-meta text-ink-soft">
            <p>Krishna Tej Nanda Kumar</p>
            <p>
              Built with Next.js, Tailwind and Radix.{" "}
              <a className="text-primary underline underline-offset-4" href="https://github.com/krishnatejnk/krishna">Read the code</a>
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}

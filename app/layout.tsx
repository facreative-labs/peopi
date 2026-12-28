import Link from "next/link";
import type { Metadata } from "next";
import localFont from "next/font/local";
import { Access, Header, Logo } from "@/components/site";
import { contact } from "@/lib/example";
import "./globals.css";

const sans = localFont({
  src: "../node_modules/@fontsource-variable/dm-sans/files/dm-sans-latin-wght-normal.woff2",
  weight: "100 1000",
  display: "swap",
});
export const metadata: Metadata = {
  metadataBase: new URL("https://peopi.com"),
  title: { default: "Peopi — AI usability testing for web apps", template: "%s | Peopi" },
  description:
    "Explore how AI personas navigate a web app. Replay their actions, see where they get stuck and plan your next usability test with Peopi.",
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={sans.className}>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Access />
        <footer>
          <Logo />
          <nav aria-label="Footer">
            <Link href="/about">About</Link>
            <Link href="/report">Sample report</Link>
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
            <a href={"mailto:" + contact}>Contact</a>
          </nav>
          <small>© {new Date().getFullYear()} Peopi</small>
        </footer>
      </body>
    </html>
  );
}

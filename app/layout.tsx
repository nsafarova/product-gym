import type { Metadata, Viewport } from "next";
import "./globals.css";
import Nav from "./nav";

export const metadata: Metadata = {
  title: "Product Gym",
  description: "Practice real product manager interview questions and get scored feedback on a clear rubric.",
};

export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="header">
          <div className="header-in">
            <a href="/" className="logo">
              <img src="/logo.svg" alt="" width={30} height={30} />
              <b>Product <span>Gym</span></b>
            </a>
            <Nav />
          </div>
        </header>
        <main className="wrap">{children}</main>
      </body>
    </html>
  );
}

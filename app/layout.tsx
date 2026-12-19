// The frame around every page: header at the top, footer at the bottom.

import type { Metadata, Viewport } from "next";
import "./globals.css";
import SiteHeader from "./components/SiteHeader";

export const metadata: Metadata = {
  title: "IFRS 18 Ready — moving from IAS 1 to IFRS 18",
  description:
    "A practice site to help a finance team in Pakistan prepare for the move from IAS 1 to IFRS 18.",
};

// Makes the site fit the width of a phone screen.
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>
        <SiteHeader />
        <main>{children}</main>
        <footer className="site-footer">
          <div className="site-footer-inner">
            <p>
              <strong>This is a practice site, not professional advice.</strong>{" "}
              Always check the IFRS 18 standard itself and take advice for your
              own company.
            </p>
            <p>Facts come from IFRS Foundation pages, listed on each page.</p>
          </div>
        </footer>
      </body>
    </html>
  );
}

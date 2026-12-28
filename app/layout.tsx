import type { Metadata } from "next";
import "@fontsource-variable/noto-serif-display/standard.css";
import "@fontsource-variable/noto-serif-display/standard-italic.css";
import "@fontsource-variable/crimson-pro/wght.css";
import "@fontsource-variable/crimson-pro/wght-italic.css";
import "@fontsource-variable/libre-franklin/wght.css";
import "./style.css";
export const metadata: Metadata = {
  metadataBase: new URL(process.env.SITE_URL || "http://localhost:3000"),
  title: "The Unsaid — Aakash Dilliwar",
  description:
    "Every room has two conversations. This manual hands you the second one.",
  icons: { icon: "/eye.png" },
  openGraph: { images: [{ url: "/social.jpg", width: 1200, height: 630 }] },
  robots: { index: process.env.LAUNCH_APPROVED === "true" },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN">
      <body>
        {children}
        <p className="site-copyright">
          Copyright © 2027 Aakash Dilliwar (@aakashrebuilds). All rights reserved.
        </p>
      </body>
    </html>
  );
}

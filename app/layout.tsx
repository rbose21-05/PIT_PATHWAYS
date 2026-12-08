import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PIT Pathways",
  description: "Explore courses and build your Public Interest Technology pathway.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="h-dvh overflow-hidden">{children}</body>
    </html>
  );
}

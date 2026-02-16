import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Skills Manager — OpenClaw",
  description: "管理你的 OpenClaw Skills",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-Hant">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}

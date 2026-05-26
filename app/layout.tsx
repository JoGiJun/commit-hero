import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Commit Hero",
  description: "GitHub 활동으로 만드는 RPG 개발자 카드",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}

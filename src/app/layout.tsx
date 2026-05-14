import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "자동차 보험료 비교 | 토스 스타일",
  description: "DB손해보험, KB손해보험, 삼성화재, 네이버페이 보험료를 한 번에 비교합니다."
};

export default function RootLayout({
  children
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}

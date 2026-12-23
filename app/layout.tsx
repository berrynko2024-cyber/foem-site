import type { Metadata } from "next";
import { Playfair_Display, Bebas_Neue, Oswald, Barlow_Condensed } from "next/font/google";
// 본문 글씨체 (한글·영문 공통) — 화면에 쓰인 글자 조각만 내려받음
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { CartProvider } from "@/store/CartContext";
import { Analytics } from "@vercel/analytics/react";
import Script from "next/script";

const playfair = Playfair_Display({
  variable: "--font-playfair-src",
  subsets: ["latin"],
  display: "swap",
});

const bebasNeue = Bebas_Neue({
  variable: "--font-bebas",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const oswald = Oswald({
  variable: "--font-oswald-src",
  subsets: ["latin"],
  weight: ["700"],
  display: "swap",
});

const barlowCondensed = Barlow_Condensed({
  variable: "--font-barlow",
  subsets: ["latin"],
  weight: ["900"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.foem.co.kr"),
  title: {
    default: "FOEM — Field of Emotion",
    template: "%s | FOEM",
  },
  description: "FOEM is a curated platform showcasing and selling original artworks — paintings, photographs, and crafts — by independent artists.",
  keywords: ["art gallery", "original artwork", "paintings", "photography", "art shop", "FOEM", "contemporary art", "Korean artists", "art consulting", "아트갤러리", "원화구매", "현대미술", "아트컨설팅", "갤러리", "그림구매", "베티문", "이영재", "서병관", "정재은", "정정훈", "정회윤", "임영수", "임세현", "아트페어"],
  authors: [{ name: "FOEM", url: "https://www.foem.co.kr" }],
  openGraph: {
    title: "FOEM — Field of Emotion",
    description: "Original artworks by independent artists. Paintings, photography, and crafts.",
    url: "https://www.foem.co.kr",
    siteName: "FOEM",
    type: "website",
    locale: "ko_KR",
    images: [
      {
        url: "/og-main.png",
        width: 2172,
        height: 1258,
        alt: "FOEM — Field of Emotion",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "FOEM — Field of Emotion",
    description: "Original artworks by independent artists.",
    images: ["/og-main.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    google: "-TZsycMQ-P2vgm3N",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" suppressHydrationWarning className={`${playfair.variable} ${bebasNeue.variable} ${oswald.variable} ${barlowCondensed.variable}`}>
      <head>
        {/* 저장해 둔 언어를 화면이 그려지기 전에 적용 (깜빡임 방지) — lib/lang.ts */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(localStorage.getItem("foem-lang")==="en"){document.documentElement.dataset.lang="en";document.documentElement.lang="en"}}catch(e){}`,
          }}
        />
        <meta name="naver-site-verification" content="cbcba41d399c86f33645e8cab8c3c33014d71d54" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "WebSite",
                  name: "FOEM",
                  alternateName: ["Field of Emotion", "포엠"],
                  url: "https://www.foem.co.kr",
                },
                {
                  "@type": "Organization",
                  name: "FOEM",
                  alternateName: "Field of Emotion",
                  url: "https://www.foem.co.kr",
                  logo: "https://www.foem.co.kr/og-main.png",
                  description: "FOEM is a curated platform showcasing and selling original artworks by independent artists.",
                  sameAs: [
                    "https://www.instagram.com/foem_korea",
                    "https://www.youtube.com/@foemart",
                  ],
                  contactPoint: {
                    "@type": "ContactPoint",
                    email: "berrynko2024@gmail.com",
                    contactType: "customer service",
                  },
                },
              ],
            }),
          }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-foem-cream text-foem-dark">
        <CartProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </CartProvider>
        <Analytics />
        {/* Google Analytics — next/script로 로드해 첫 화면 렌더링을 막지 않음 */}
        <Script src="https://www.googletagmanager.com/gtag/js?id=G-FDMPT09PHJ" strategy="afterInteractive" />
        <Script id="ga-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-FDMPT09PHJ');
          `}
        </Script>
      </body>
    </html>
  );
}

import Link from "next/link";
import Bi from "@/components/Bi";
import LangToggle from "@/components/LangToggle";
import MailingListForm from "@/components/MailingListForm";

const COLUMNS = [
  {
    title: "Gallery",
    links: [
      { href: "/about", label: "About" },
      { href: "/exhibitions", label: "Exhibitions" },
      { href: "/art-fair", label: "Art Fair" },
      { href: "/video", label: "Video" },
      { href: "/insights", label: "Insights" },
      { href: "/join", label: "Join" },
    ],
  },
  {
    title: "Works",
    links: [
      { href: "/artists", label: "Artists" },
      { href: "/shop", label: "Shop" },
      { href: "/consulting", label: "Consulting" },
      { href: "/cart", label: "Cart" },
    ],
  },
  {
    title: "Contact",
    links: [
      { href: "mailto:berrynko2024@gmail.com", label: "Email" },
      { href: "https://www.instagram.com/foem_korea/", label: "Instagram" },
      { href: "https://www.youtube.com/@foemart", label: "YouTube" },
    ],
  },
];

const linkClass =
  "text-[15px] hover:opacity-70 active:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F6F4EB] transition-opacity duration-200";

// globals.css가 h2·h3에 Playfair를 넣으므로 푸터 제목은 본문 글씨체로 되돌린다
const bodyFont = { fontFamily: "var(--font-body)" };

export default function Footer() {
  return (
    <footer className="mt-24 bg-[#268042] text-[#F6F4EB]">
      <div className="px-5 md:px-8 pt-14 md:pt-16 pb-8">
        <div className="flex flex-col lg:flex-row lg:justify-between gap-x-16 gap-y-16">
          {/* 메일 신청 */}
          <div className="w-full lg:max-w-[480px]">
            <h2 className="text-3xl md:text-[40px] font-semibold tracking-[-0.02em] leading-tight" style={bodyFont}>Stay in the field.</h2>
            <div className="mt-9">
              <MailingListForm variant="footer" />
            </div>
            <Bi
              as="p"
              className="mt-4 text-sm leading-relaxed break-keep"
              ko="새 작품과 작가 이야기, 아트페어 소식을 메일로 보내드립니다."
              en="New works, artist stories, and art fair updates, delivered to your inbox."
            />
          </div>

          {/* 링크 */}
          <nav aria-label="Footer" className="grid grid-cols-2 sm:grid-cols-3 gap-x-10 md:gap-x-20 gap-y-12">
            {COLUMNS.map(({ title, links }) => (
              <div key={title}>
                <h3 className="text-xl font-semibold mb-5" style={bodyFont}>{title}</h3>
                <ul className="flex flex-col gap-3">
                  {links.map(({ href, label }) => (
                    <li key={label}>
                      {href.startsWith("/") ? (
                        <Link href={href} className={linkClass}>{label}</Link>
                      ) : (
                        <a href={href} className={linkClass} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                          {label}
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        {/* 사업자 정보·언어 */}
        <div className="mt-20 md:mt-28 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="text-[13px] leading-relaxed break-keep">
            <p>포엠(FOEM KOREA) · 대표 고빛나 · 사업자등록번호 213-14-63869 · 통신판매업 신고번호 제2022-성남분당A-0703호</p>
            <p>
              <Bi ko="모든 작품은 정품 인증된 원화입니다." en="All works are original and authenticated." />{" "}
              <Bi ko="해외 배송이 가능합니다." en="Worldwide shipping available." />
            </p>
            <p>
              <Link href="/terms" className="mr-4 hover:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F6F4EB] transition-opacity duration-200"><Bi ko="이용약관" en="Terms" /></Link>
              <Link href="/privacy" className="mr-4 font-semibold hover:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F6F4EB] transition-opacity duration-200"><Bi ko="개인정보처리방침" en="Privacy" /></Link>
            </p>
            <p>
              © {new Date().getFullYear()} FOEM — Field of Emotion. All rights reserved.
              <Link href="/admin" className="ml-4 hover:opacity-70 active:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F6F4EB] transition-opacity duration-200">Admin</Link>
            </p>
          </div>
          <LangToggle className="-ml-1.5 md:ml-0 md:-mr-1.5 shrink-0 text-[#F6F4EB]" />
        </div>
      </div>
    </footer>
  );
}

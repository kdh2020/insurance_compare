"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Car, LockKeyhole, TimerReset, type LucideIcon } from "lucide-react";
import { useState } from "react";
import { AnimatedSection } from "@/components/animated-section";
import { Disclaimer } from "@/components/disclaimer";
import { SiteFooter } from "@/components/site-footer";
import { Toast } from "@/components/toast";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

const partners = [
  { name: "DB손해보험", logo: "/logos/db.svg" },
  { name: "KB손해보험", logo: "/logos/kb.svg" },
  { name: "삼성화재", logo: "/logos/samsung.svg" },
  { name: "네이버페이 보험", logo: "/logos/naver.svg" }
];

const featureCards: Array<[string, string, LucideIcon]> = [
  ["개인정보 보호", "필수 정보만 입력하고 API 키는 서버 환경변수로 관리합니다.", LockKeyhole],
  ["카드형 비교", "월 보험료, 연 보험료, 혜택을 모바일에서도 빠르게 훑어볼 수 있습니다.", Car],
  ["부드러운 전환", "폼 단계와 결과 카드에 Framer Motion 애니메이션을 적용했습니다.", TimerReset]
];

export default function Home() {
  const [toastOpen, setToastOpen] = useState(false);

  const showToast = () => {
    setToastOpen(true);
    window.setTimeout(() => setToastOpen(false), 1800);
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50">
      <section className="mx-auto grid min-h-[88vh] max-w-6xl gap-10 px-5 pb-10 pt-8 md:grid-cols-[1.05fr_0.95fr] md:items-center md:pt-14">
        <AnimatedSection className="flex flex-col gap-8">
          <div className="flex w-fit items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-bold text-toss-blue shadow-md">
            <TimerReset className="h-4 w-4" aria-hidden />
            2026년 자동차 보험료 비교
          </div>
          <div className="space-y-5">
            <h1 className="text-4xl font-extrabold leading-tight tracking-normal text-toss-text md:text-5xl">
              1분만에 자동차 보험료 비교하기
            </h1>
            <p className="max-w-xl text-lg font-semibold leading-8 text-toss-sub">
              네이버페이, DB손해보험, KB손해보험, 삼성화재의 예시 보험료를 한 화면에서 확인하고 공식 견적 채널로 이동하세요.
            </p>
          </div>
          <Card className="glass-panel max-w-xl">
            <CardContent className="space-y-4">
              <Input placeholder="차량번호 입력 예: 12가3456" inputMode="text" />
              <Input placeholder="주민번호 앞 6자리" inputMode="numeric" maxLength={6} />
              <div className="grid gap-3 sm:grid-cols-[1fr_auto]">
                <Button onClick={showToast} className="w-full" size="lg">
                  간편 조회 시작
                  <ArrowRight className="h-5 w-5" aria-hidden />
                </Button>
                <Button asChild variant="secondary" size="lg">
                  <Link href="/quote">상세 견적</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
          <Disclaimer />
        </AnimatedSection>

        <AnimatedSection delay={0.15} className="relative">
          <motion.div
            className="absolute -right-3 top-10 h-36 w-36 rounded-full bg-toss-green/20 blur-3xl"
            animate={{ scale: [1, 1.1, 1], opacity: [0.45, 0.65, 0.45] }}
            transition={{ repeat: Infinity, duration: 4 }}
          />
          <div className="relative grid gap-4">
            <Card className="bg-white/90">
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-bold text-toss-sub">예상 최저 월 보험료</p>
                    <p className="mt-2 text-4xl font-extrabold text-toss-text">75,000원</p>
                  </div>
                  <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-blue-50">
                    <Car className="h-8 w-8 text-toss-blue" aria-hidden />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-2xl bg-slate-50 p-4">
                    <p className="text-sm font-bold text-toss-sub">비교 보험사</p>
                    <p className="mt-1 text-2xl font-extrabold text-toss-text">4곳</p>
                  </div>
                  <div className="rounded-2xl bg-slate-50 p-4">
                    <p className="text-sm font-bold text-toss-sub">절약 가능액</p>
                    <p className="mt-1 text-2xl font-extrabold text-toss-green">최대 12%</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <div className="grid grid-cols-2 gap-4">
              {partners.map((partner) => (
                <Card key={partner.name} className="rounded-2xl">
                  <CardContent className="flex min-h-28 items-center justify-center p-5">
                    <Image src={partner.logo} alt={partner.name} width={120} height={42} className="h-10 w-auto" />
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </AnimatedSection>
      </section>

      <section className="mx-auto grid max-w-6xl gap-5 px-5 pb-20 md:grid-cols-3">
        {featureCards.map(([title, body, Icon]) => (
          <AnimatedSection key={String(title)}>
            <Card>
              <CardContent>
                <Icon className="mb-5 h-8 w-8 text-toss-blue" aria-hidden />
                <h2 className="text-xl font-extrabold text-toss-text">{title}</h2>
                <p className="mt-3 text-base font-semibold leading-7 text-toss-sub">{body}</p>
              </CardContent>
            </Card>
          </AnimatedSection>
        ))}
      </section>

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-100 bg-white/90 p-4 backdrop-blur-md md:hidden">
        <Button asChild className="w-full">
          <Link href="/quote">지금 비교하기</Link>
        </Button>
      </div>
      <Toast message="상세 입력 후 공식 견적 채널로 이어갈 수 있어요." open={toastOpen} />
      <SiteFooter />
    </main>
  );
}

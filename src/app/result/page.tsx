"use client";

import Image from "next/image";
import Link from "next/link";
import { Check, ChevronRight, Star } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { CountUp } from "@/components/count-up";
import { Disclaimer } from "@/components/disclaimer";
import { ResultChart } from "@/components/result-chart";
import { SiteFooter } from "@/components/site-footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { coverageRows, insuranceData } from "@/lib/insurance-data";
import type { InsuranceCompany } from "@/lib/insurance-data";
import { formatWon } from "@/lib/utils";

export default function ResultPage() {
  const [quotes, setQuotes] = useState<InsuranceCompany[]>(insuranceData);
  const [isLoading, setIsLoading] = useState(true);
  const [notice, setNotice] = useState("표시된 금액은 예시이며 실제 견적과 다를 수 있습니다.");
  const bestPremium = useMemo(() => Math.min(...quotes.map((item) => item.monthlyPremium)), [quotes]);

  useEffect(() => {
    const savedPayload = localStorage.getItem("insuranceQuoteRequest");
    let payload = {};

    try {
      payload = savedPayload ? JSON.parse(savedPayload) : {};
    } catch {
      payload = {};
    }

    fetch("/api/quotes", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(payload)
    })
      .then((response) => response.json())
      .then((data: { notice?: string; quotes?: InsuranceCompany[] }) => {
        if (data.quotes?.length) {
          setQuotes(data.quotes);
        }

        if (data.notice) {
          setNotice(data.notice);
        }
      })
      .finally(() => setIsLoading(false));
  }, []);

  return (
    <main className="min-h-screen bg-toss-bg">
      <section className="mx-auto max-w-7xl px-5 py-8 md:py-14">
        <div className="mb-8 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-extrabold text-toss-blue">자동차 보험료 비교 결과</p>
            <h1 className="mt-3 text-4xl font-extrabold tracking-normal text-toss-text md:text-5xl">월 보험료를 한눈에 비교하세요</h1>
            <p className="mt-4 text-lg font-semibold text-toss-sub">{notice}</p>
          </div>
          <Button asChild variant="secondary">
            <Link href="/quote">조건 다시 입력</Link>
          </Button>
        </div>

        <Disclaimer />

        <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {isLoading
            ? Array.from({ length: 4 }).map((_, index) => (
                <Card key={index} className="relative">
                  <CardContent className="flex min-h-[420px] flex-col gap-6">
                    <div className="h-14 w-40 animate-pulse rounded-2xl bg-slate-100" />
                    <div className="h-10 w-44 animate-pulse rounded-xl bg-slate-100" />
                    <div className="grid gap-3">
                      <div className="h-5 w-full animate-pulse rounded-lg bg-slate-100" />
                      <div className="h-5 w-4/5 animate-pulse rounded-lg bg-slate-100" />
                      <div className="h-5 w-3/4 animate-pulse rounded-lg bg-slate-100" />
                    </div>
                    <div className="mt-auto h-14 animate-pulse rounded-2xl bg-slate-100" />
                  </CardContent>
                </Card>
              ))
            : quotes
            .slice()
            .sort((a, b) => a.monthlyPremium - b.monthlyPremium)
            .map((item) => {
              const isBest = item.monthlyPremium === bestPremium;

              return (
                <Card key={item.company} className={isBest ? "relative -translate-y-2 border-toss-blue shadow-float" : "relative"}>
                  {isBest ? (
                    <div className="absolute right-5 top-5 rounded-full bg-toss-blue px-3 py-1 text-xs font-extrabold text-white">BEST</div>
                  ) : null}
                  <CardContent className="flex min-h-[420px] flex-col">
                    <div className="mb-7 flex items-center gap-3">
                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-50">
                        <Image src={item.logo} alt={item.company} width={92} height={34} className="h-8 w-auto" />
                      </div>
                      <div>
                        <h2 className="text-lg font-extrabold text-toss-text">{item.company}</h2>
                        <div className="mt-1 flex items-center gap-1 text-sm font-bold text-toss-sub">
                          <Star className="h-4 w-4 fill-[#FFBC00] text-[#FFBC00]" aria-hidden />
                          {item.rating}
                        </div>
                      </div>
                    </div>

                    <div>
                      <p className="text-sm font-bold text-toss-sub">월 보험료</p>
                      <p className="mt-2 text-4xl font-extrabold text-toss-text">
                        <CountUp value={item.monthlyPremium} />원
                      </p>
                      <p className="mt-2 text-base font-bold text-toss-sub">연 {formatWon(item.annualPremium)}원</p>
                    </div>

                    <ul className="mt-7 grid gap-3">
                      {item.benefits.map((benefit) => (
                        <li key={benefit} className="flex items-center gap-2 text-sm font-bold text-toss-text">
                          <Check className="h-5 w-5 text-toss-green" aria-hidden />
                          {benefit}
                        </li>
                      ))}
                    </ul>

                    <Button className="mt-auto w-full" variant="gradient">
                      가입하기
                      <ChevronRight className="h-5 w-5" aria-hidden />
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <Card>
            <CardContent>
              <h2 className="text-2xl font-extrabold text-toss-text">가격 비교 차트</h2>
              <p className="mt-2 text-sm font-bold text-toss-sub">월 보험료 기준</p>
              <ResultChart data={quotes} />
            </CardContent>
          </Card>

          <Card className="overflow-hidden">
            <CardContent className="p-0">
              <div className="p-6">
                <h2 className="text-2xl font-extrabold text-toss-text">보장 내용 상세 비교</h2>
                <p className="mt-2 text-sm font-bold text-toss-sub">주요 담보 기준</p>
              </div>
              <div className="max-h-[410px] overflow-auto">
                <table className="w-full min-w-[680px] border-collapse text-left text-sm font-bold">
                  <thead className="sticky top-0 z-10 bg-white text-toss-sub shadow-sm">
                    <tr>
                      <th className="px-6 py-4">항목</th>
                      <th className="px-6 py-4">DB</th>
                      <th className="px-6 py-4">KB</th>
                      <th className="px-6 py-4">삼성화재</th>
                      <th className="px-6 py-4">네이버페이</th>
                    </tr>
                  </thead>
                  <tbody>
                    {coverageRows.map((row) => (
                      <tr key={row.label} className="border-t border-slate-100">
                        <td className="px-6 py-4 text-toss-text">{row.label}</td>
                        <td className="px-6 py-4 text-toss-sub">{row.db}</td>
                        <td className="px-6 py-4 text-toss-sub">{row.kb}</td>
                        <td className="px-6 py-4 text-toss-sub">{row.samsung}</td>
                        <td className="px-6 py-4 text-toss-sub">{row.naver}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-100 bg-white/90 p-4 backdrop-blur-md md:hidden">
        <Button asChild className="w-full">
          <Link href="/quote">조건 다시 입력</Link>
        </Button>
      </div>
      <SiteFooter />
    </main>
  );
}

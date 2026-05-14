"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, CarFront, ClipboardCheck, ShieldCheck, UserRound, type LucideIcon } from "lucide-react";
import { useMemo, useState } from "react";
import { SiteFooter } from "@/components/site-footer";
import { Toast } from "@/components/toast";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ProgressBar } from "@/components/ui/progress-bar";
import type { QuoteRequest } from "@/lib/insmarket";

type QuoteField = {
  name: string;
  label: string;
  placeholder: string;
  inputMode?: "numeric" | "text";
};

type QuoteStep = {
  title: string;
  description: string;
  icon: LucideIcon;
  fields: QuoteField[];
};

const steps: QuoteStep[] = [
  {
    title: "차량 정보",
    description: "보험료 계산에 필요한 차량 기준 정보를 입력하세요.",
    icon: CarFront,
    fields: [
      { name: "carModel", label: "차종", placeholder: "예: 현대 아반떼" },
      { name: "carYear", label: "연식", placeholder: "예: 2026", inputMode: "numeric" },
      { name: "carValue", label: "차량가액", placeholder: "예: 28000000", inputMode: "numeric" }
    ]
  },
  {
    title: "운전자 정보",
    description: "생년월일과 면허 정보를 기준으로 할인 가능성을 확인합니다.",
    icon: UserRound,
    fields: [
      { name: "birthDate", label: "생년월일", placeholder: "예: 19900101", inputMode: "numeric" },
      { name: "gender", label: "성별", placeholder: "예: 남성 또는 여성" },
      { name: "licenseDate", label: "면허 취득일", placeholder: "예: 20150620", inputMode: "numeric" }
    ]
  },
  {
    title: "보장 옵션",
    description: "대인, 대물, 자차와 운전자 범위를 선택하세요.",
    icon: ShieldCheck,
    fields: [
      { name: "liabilityLimit", label: "대인 한도", placeholder: "예: 무한" },
      { name: "propertyLimit", label: "대물 한도", placeholder: "예: 10억" },
      { name: "selfCoverage", label: "자차 가입여부", placeholder: "예: 가입" },
      { name: "driverScope", label: "운전자 범위", placeholder: "예: 본인+배우자" }
    ]
  },
  {
    title: "사고 이력",
    description: "최근 사고 이력을 입력하면 예시 견적 정확도를 높일 수 있습니다.",
    icon: ClipboardCheck,
    fields: [{ name: "accidentHistory", label: "최근 3년 사고 이력", placeholder: "예: 없음" }]
  }
];

export default function QuotePage() {
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState<QuoteRequest>({});
  const [toastOpen, setToastOpen] = useState(false);
  const progress = useMemo(() => ((step + 1) / steps.length) * 100, [step]);
  const currentStep = steps[step];
  const Icon = currentStep.icon;

  const next = () => {
    if (step < steps.length - 1) {
      setStep((value) => value + 1);
      return;
    }

    localStorage.setItem("insuranceQuoteRequest", JSON.stringify(formData));
    setToastOpen(true);
    window.setTimeout(() => setToastOpen(false), 1600);
    window.setTimeout(() => {
      window.location.href = "/result";
    }, 500);
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50">
      <section className="mx-auto flex min-h-screen max-w-3xl flex-col px-5 py-6">
        <div className="mb-8 flex items-center justify-between">
          <Button asChild variant="ghost" size="icon" aria-label="홈으로 이동">
            <Link href="/">
              <ArrowLeft className="h-5 w-5" aria-hidden />
            </Link>
          </Button>
          <p className="text-sm font-extrabold text-toss-sub">
            {step + 1} / {steps.length}
          </p>
        </div>

        <ProgressBar value={progress} className="mb-10" />

        <div className="flex flex-1 items-center">
          <Card className="w-full overflow-hidden">
            <CardContent className="p-6 md:p-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentStep.title}
                  initial={{ opacity: 0, x: 32 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -32 }}
                  transition={{ duration: 0.32, ease: "easeOut" }}
                  className="space-y-8"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-blue-50">
                      <Icon className="h-7 w-7 text-toss-blue" aria-hidden />
                    </div>
                    <div>
                      <h1 className="text-3xl font-extrabold text-toss-text md:text-4xl">{currentStep.title}</h1>
                      <p className="mt-3 text-base font-semibold leading-7 text-toss-sub">{currentStep.description}</p>
                    </div>
                  </div>

                  <div className="grid gap-5">
                    {currentStep.fields.map((field) => (
                      <label key={field.name} className="grid gap-2">
                        <span className="text-sm font-extrabold text-toss-text">{field.label}</span>
                        <Input
                          placeholder={field.placeholder}
                          inputMode={field.inputMode}
                          value={formData[field.name as keyof QuoteRequest] ?? ""}
                          onChange={(event) =>
                            setFormData((value) => ({
                              ...value,
                              [field.name]: event.target.value
                            }))
                          }
                        />
                      </label>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>

              <div className="mt-10 flex gap-3">
                <Button
                  type="button"
                  variant="secondary"
                  className="flex-1"
                  disabled={step === 0}
                  onClick={() => setStep((value) => Math.max(0, value - 1))}
                >
                  이전
                </Button>
                <Button type="button" className="flex-[1.4]" onClick={next}>
                  {step === steps.length - 1 ? "결과 보기" : "다음"}
                  <ArrowRight className="h-5 w-5" aria-hidden />
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
      <Toast message="견적 결과를 불러오는 중입니다." open={toastOpen} />
      <SiteFooter />
    </main>
  );
}

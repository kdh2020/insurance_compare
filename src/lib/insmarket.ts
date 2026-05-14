import { insuranceData, type InsuranceCompany } from "@/lib/insurance-data";

export type QuoteRequest = {
  carNumber?: string;
  birthPrefix?: string;
  carModel?: string;
  carYear?: string;
  carValue?: string;
  birthDate?: string;
  gender?: string;
  licenseDate?: string;
  liabilityLimit?: string;
  propertyLimit?: string;
  selfCoverage?: string;
  driverScope?: string;
  accidentHistory?: string;
};

type StandardInsuranceQuoteRequest = {
  transactionId: string;
  serviceCode: "AUTO_INSURANCE_QUOTE";
  requestedAt: string;
  platform: {
    code: string;
    name: string;
  };
  applicant: {
    birthDate?: string;
    birthPrefix?: string;
    gender?: "MALE" | "FEMALE" | "UNKNOWN";
  };
  vehicle: {
    carNumber?: string;
    modelName?: string;
    modelYear?: number;
    vehicleValue?: number;
  };
  driver: {
    licenseAcquiredDate?: string;
    driverScope?: string;
  };
  coverage: {
    bodilyInjuryLimit?: string;
    propertyDamageLimit?: string;
    ownDamageYn?: "Y" | "N";
    driverScope?: string;
  };
  accident: {
    recent3Years?: string;
  };
};

type StandardInsuranceQuote = {
  insurerCode?: string;
  insurerName?: string;
  company?: string;
  logoUrl?: string;
  monthlyPremium?: number;
  annualPremium?: number;
  premium?: {
    monthly?: number;
    annual?: number;
  };
  benefits?: string[];
  discounts?: string[];
  rating?: number;
  brandColor?: string;
  color?: string;
  joinUrl?: string;
};

type StandardInsuranceQuoteResponse = {
  transactionId?: string;
  status?: "SUCCESS" | "PARTIAL_SUCCESS" | "FAIL";
  quotes?: StandardInsuranceQuote[];
  data?: {
    quotes?: StandardInsuranceQuote[];
  };
};

const insurerMeta: Record<string, Pick<InsuranceCompany, "logo" | "color" | "rating">> = {
  DB손해보험: { logo: "/logos/db.svg", color: "#00A04A", rating: 4.6 },
  KB손해보험: { logo: "/logos/kb.svg", color: "#FFBC00", rating: 4.5 },
  삼성화재: { logo: "/logos/samsung.svg", color: "#1428A0", rating: 4.7 },
  "네이버페이 보험": { logo: "/logos/naver.svg", color: "#03C75A", rating: 4.4 }
};

function toGender(value?: string): StandardInsuranceQuoteRequest["applicant"]["gender"] {
  if (!value) {
    return "UNKNOWN";
  }

  if (value.includes("남") || value.toLowerCase() === "male") {
    return "MALE";
  }

  if (value.includes("여") || value.toLowerCase() === "female") {
    return "FEMALE";
  }

  return "UNKNOWN";
}

function toOwnDamageYn(value?: string): "Y" | "N" | undefined {
  if (!value) {
    return undefined;
  }

  return value.includes("미") || value.includes("없") || value.toLowerCase() === "n" ? "N" : "Y";
}

function toNumber(value?: string) {
  const normalized = value?.replace(/[^0-9]/g, "");
  return normalized ? Number(normalized) : undefined;
}

function createTransactionId() {
  return `AUTO-${Date.now()}-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
}

function toStandardRequest(payload: QuoteRequest): StandardInsuranceQuoteRequest {
  // 보험사/중계사별 필드명이 달라질 수 있어 화면 입력값을 표준 요청 DTO로 먼저 정규화합니다.
  return {
    transactionId: createTransactionId(),
    serviceCode: "AUTO_INSURANCE_QUOTE",
    requestedAt: new Date().toISOString(),
    platform: {
      code: process.env.INSURANCE_PLATFORM_CODE ?? "TOSS_STYLE_COMPARE",
      name: "자동차 보험료 비교 플랫폼"
    },
    applicant: {
      birthDate: payload.birthDate,
      birthPrefix: payload.birthPrefix,
      gender: toGender(payload.gender)
    },
    vehicle: {
      carNumber: payload.carNumber,
      modelName: payload.carModel,
      modelYear: toNumber(payload.carYear),
      vehicleValue: toNumber(payload.carValue)
    },
    driver: {
      licenseAcquiredDate: payload.licenseDate,
      driverScope: payload.driverScope
    },
    coverage: {
      bodilyInjuryLimit: payload.liabilityLimit,
      propertyDamageLimit: payload.propertyLimit,
      ownDamageYn: toOwnDamageYn(payload.selfCoverage),
      driverScope: payload.driverScope
    },
    accident: {
      recent3Years: payload.accidentHistory
    }
  };
}

function normalizeQuote(quote: StandardInsuranceQuote): InsuranceCompany {
  const company = quote.insurerName ?? quote.company ?? "보험사";
  const meta = insurerMeta[company] ?? {
    logo: quote.logoUrl ?? "/logos/naver.svg",
    color: quote.brandColor ?? quote.color ?? "#3182F6",
    rating: quote.rating ?? 4.3
  };
  const fallbackCompany = insuranceData.find((item) => item.company === company);
  const annualPremium = quote.annualPremium ?? quote.premium?.annual ?? 0;
  const monthlyPremium = quote.monthlyPremium ?? quote.premium?.monthly ?? Math.round(annualPremium / 12);

  return {
    company,
    logo: quote.logoUrl ?? meta.logo,
    monthlyPremium,
    annualPremium: annualPremium || monthlyPremium * 12,
    benefits: quote.benefits ?? quote.discounts ?? ["온라인 가입", "표준 보장", "다이렉트 할인"],
    rating: quote.rating ?? meta.rating,
    color: quote.brandColor ?? quote.color ?? meta.color,
    quoteUrl: quote.joinUrl ?? fallbackCompany?.quoteUrl ?? "https://www.e-insmarket.or.kr/"
  };
}

function normalizeResponse(data: StandardInsuranceQuoteResponse): InsuranceCompany[] {
  // 표준 응답과 중첩 응답을 모두 화면 카드 데이터로 변환합니다.
  const quotes = data.quotes ?? data.data?.quotes ?? [];
  return quotes.map(normalizeQuote).filter((quote) => quote.monthlyPremium > 0);
}

export async function getInsuranceQuotes(payload: QuoteRequest): Promise<InsuranceCompany[]> {
  const endpoint = process.env.E_INSMARKET_API_ENDPOINT;
  const apiKey = process.env.E_INSMARKET_API_KEY;
  const clientId = process.env.E_INSMARKET_CLIENT_ID;
  const clientSecret = process.env.E_INSMARKET_CLIENT_SECRET;

  if (!endpoint || !apiKey) {
    return insuranceData;
  }

  const standardRequest = toStandardRequest(payload);

  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
      ...(clientId ? { "X-Client-Id": clientId } : {}),
      ...(clientSecret ? { "X-Client-Secret": clientSecret } : {})
    },
    body: JSON.stringify(standardRequest),
    cache: "no-store"
  });

  if (!response.ok) {
    return insuranceData;
  }

  const data = (await response.json()) as StandardInsuranceQuoteResponse;
  const quotes = normalizeResponse(data);

  return quotes.length ? quotes : insuranceData;
}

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

export async function getInsuranceQuotes(_payload: QuoteRequest): Promise<InsuranceCompany[]> {
  const endpoint = process.env.E_INSMARKET_API_ENDPOINT;
  const apiKey = process.env.E_INSMARKET_API_KEY;

  if (!endpoint || !apiKey) {
    return insuranceData;
  }

  // 보험다모아 공식 API 사양 확인 후 매핑 규칙을 이 지점에 연결합니다.
  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`
    },
    body: JSON.stringify(_payload),
    next: { revalidate: 60 }
  });

  if (!response.ok) {
    return insuranceData;
  }

  const data = (await response.json()) as InsuranceCompany[];
  return data.length ? data : insuranceData;
}

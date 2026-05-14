import { NextResponse } from "next/server";
import { getInsuranceQuotes, type QuoteRequest } from "@/lib/insmarket";

export async function POST(request: Request) {
  const payload = (await request.json()) as QuoteRequest;
  const quotes = await getInsuranceQuotes(payload);

  return NextResponse.json({
    notice: "표시된 금액은 예시이며 실제 견적과 다를 수 있습니다.",
    quotes
  });
}

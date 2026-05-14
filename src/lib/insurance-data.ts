export type InsuranceCompany = {
  company: string;
  logo: string;
  monthlyPremium: number;
  annualPremium: number;
  benefits: string[];
  rating: number;
  color: string;
  quoteUrl: string;
};

export const insuranceData: InsuranceCompany[] = [
  {
    company: "DB손해보험",
    logo: "/logos/db.svg",
    monthlyPremium: 78000,
    annualPremium: 936000,
    benefits: ["긴급출동 무제한", "다이렉트 10% 할인", "마일리지 환급"],
    rating: 4.6,
    color: "#00A04A",
    quoteUrl: "https://www.db-direct.co.kr/"
  },
  {
    company: "KB손해보험",
    logo: "/logos/kb.svg",
    monthlyPremium: 82000,
    annualPremium: 984000,
    benefits: ["자녀 할인 특약", "블랙박스 할인", "24시간 상담"],
    rating: 4.5,
    color: "#FFBC00",
    quoteUrl: "https://kb-direct.co.kr/"
  },
  {
    company: "삼성화재",
    logo: "/logos/samsung.svg",
    monthlyPremium: 85000,
    annualPremium: 1020000,
    benefits: ["애니카 출동 1위", "안전운전 할인", "프리미엄 보장"],
    rating: 4.7,
    color: "#1428A0",
    quoteUrl: "https://d.samsungfire.com/promotion/direct_car.html"
  },
  {
    company: "네이버페이 보험",
    logo: "/logos/naver.svg",
    monthlyPremium: 75000,
    annualPremium: 900000,
    benefits: ["네이버페이 5% 적립", "간편 가입", "비대면 100%"],
    rating: 4.4,
    color: "#03C75A",
    quoteUrl: "https://insurance.pay.naver.com/"
  }
];

export const coverageRows = [
  { label: "대인배상 I", db: "자동 가입", kb: "자동 가입", samsung: "자동 가입", naver: "자동 가입" },
  { label: "대인배상 II", db: "무한", kb: "무한", samsung: "무한", naver: "무한" },
  { label: "대물배상", db: "10억", kb: "10억", samsung: "10억", naver: "10억" },
  { label: "자기신체사고", db: "1억", kb: "1억", samsung: "2억", naver: "1억" },
  { label: "무보험차상해", db: "5억", kb: "5억", samsung: "5억", naver: "5억" },
  { label: "긴급출동", db: "무제한", kb: "연 6회", samsung: "연 6회", naver: "연 5회" }
];

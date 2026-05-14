# 2026 자동차 보험료 비교 플랫폼

토스 스타일의 자동차 보험료 비교 웹사이트입니다. Next.js 14 App Router, TypeScript, Tailwind CSS, Framer Motion, shadcn/ui 스타일 컴포넌트, Recharts, Lucide React를 사용합니다.

## 실행

```bash
npm install
npm run dev
```

## 무료 배포

Vercel Hobby 플랜 배포를 권장합니다.

1. GitHub 저장소에 푸시
2. Vercel에서 Import Project 선택
3. Framework Preset은 Next.js로 유지
4. 보험다모아 API 연동 시 환경변수 입력

```bash
E_INSMARKET_API_ENDPOINT=https://공식-엔드포인트
E_INSMARKET_API_KEY=발급받은키
```

## 보험다모아 API

현재는 API 키와 공식 연동 사양이 없을 때 더미 데이터로 폴백합니다. 공식 사양 확인 후 `src/lib/insmarket.ts`의 요청/응답 매핑을 교체하면 됩니다.

현재 어댑터는 보험사 표준 API를 다음 흐름으로 가정해 연결합니다.

1. `/quote`에서 입력값 저장
2. `/result`에서 `/api/quotes` 호출
3. 서버 라우트가 `src/lib/insmarket.ts`에서 표준 요청 DTO로 변환
4. 보험사/중계 API 응답을 화면 카드 데이터로 정규화

예상 요청 필드는 `serviceCode`, `transactionId`, `platform`, `applicant`, `vehicle`, `driver`, `coverage`, `accident`입니다. 실제 제휴 문서의 필드명이 다르면 `toStandardRequest`와 `normalizeResponse`만 수정하면 됩니다.

## 필수 고지

표시된 금액은 예시이며 실제 견적과 다를 수 있습니다.

import { ShieldAlert } from "lucide-react";

export function Disclaimer() {
  return (
    <div className="flex items-start gap-3 rounded-2xl bg-blue-50 px-5 py-4 text-sm font-semibold text-toss-sub">
      <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-toss-blue" aria-hidden />
      <p>표시된 금액은 예시이며 실제 견적과 다를 수 있습니다. 정확한 보험료 계산과 가입은 각 보험사 공식 채널에서 진행됩니다.</p>
    </div>
  );
}

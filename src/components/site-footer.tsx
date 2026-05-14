export function SiteFooter() {
  return (
    <footer className="border-t border-slate-100 bg-white px-5 py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 text-sm font-medium text-toss-sub">
        <p>본 사이트는 보험료 비교 정보 제공 서비스이며, 실제 가입은 각 보험사 공식 채널을 통해 진행됩니다.</p>
        <p>DB손해보험, KB손해보험, 삼성화재, 네이버페이 및 각 로고는 해당 권리자의 상표입니다.</p>
        <a className="w-fit font-bold text-toss-blue" href="#privacy">
          개인정보 처리방침
        </a>
      </div>
    </footer>
  );
}

export type Category = "ai" | "robotic" | "managed-service";

export type Solution = {
  category: Category;
  slug: string;
  name: string;
  tagline: string;
  summary: string;
  description: string;
  audience: string;
  features: { title: string; body: string }[];
  outcomes: string[];
  icon: string;
};

export const categoryMeta: Record<
  Category,
  { title: string; tagline: string; href: string; description: string }
> = {
  ai: {
    title: "AI Solutions",
    tagline: "Digital & AI",
    href: "/solutions/ai",
    description:
      "K-IFRS·세법·계약 데이터를 학습한 생성형 AI 포트폴리오. 회계·세무·재무 업무에 전문가급 판단을 내재화합니다.",
  },
  robotic: {
    title: "Robotic Applications",
    tagline: "Beyond Automation Toward AI Transformation",
    href: "/solutions/robotic",
    description:
      "재무보고·공시·결산 업무를 자동화하는 RPA 기반 애플리케이션. 기업 자체적으로 Risk를 효과적으로 관리합니다.",
  },
  "managed-service": {
    title: "Managed Services",
    tagline: "Domain-led BPO",
    href: "/solutions/managed-service",
    description:
      "삼일의 도메인 전문성과 디지털 솔루션을 결합한 아웃소싱 서비스. 고객의 핵심 업무 프로세스를 위임받아 수행합니다.",
  },
};

export const solutions: Solution[] = [
  // ===== AI Solutions (6) =====
  {
    category: "ai",
    slug: "enterprise-ai",
    name: "Enterprise AI",
    tagline: "기업 AI 도입의 전 여정을 설계합니다",
    summary:
      "AI 성숙도 진단부터 전략 수립, POC, 확산까지 End-to-End로 지원하는 기업 맞춤형 AI 도입 프로그램.",
    description:
      "Enterprise AI는 기업의 현재 AI 성숙도를 진단하고, 비즈니스 목표에 부합하는 AI 전략을 수립합니다. 삼일회계법인의 산업 전문성과 글로벌 PwC 네트워크의 AI 역량을 결합하여, 기획부터 실행·확산까지 전 단계를 함께합니다.",
    audience: "CEO·CFO·CDO, 디지털 전환 리더",
    features: [
      {
        title: "AI 성숙도 진단",
        body: "데이터·조직·프로세스·거버넌스 4개 축의 현 수준 평가와 갭 분석.",
      },
      {
        title: "Use Case 발굴",
        body: "부서별 AI 적용 기회 매핑 및 ROI 기반 우선순위 도출.",
      },
      {
        title: "POC → 확산 전략",
        body: "검증된 Use Case의 프로덕션 전환 및 전사 확산 로드맵 수립.",
      },
      {
        title: "AI 거버넌스 체계",
        body: "책임 있는 AI를 위한 정책·리스크·컴플라이언스 프레임워크 구축.",
      },
    ],
    outcomes: [
      "AI 전략 로드맵 (3년 플랜)",
      "우선순위 Use Case 10건 이상 도출",
      "파일럿 2~3건 동시 추진",
      "AI 거버넌스 정책 문서",
    ],
    icon: "enterprise",
  },
  {
    category: "ai",
    slug: "accounting-insights",
    name: "Accounting Insights",
    tagline: "K-IFRS 기준 생성형 AI 회계 전문가",
    summary:
      "삼일회계법인의 회계 지식과 생성형 AI를 결합한 전문가급 회계 질문 응답 및 기준서 검색 서비스.",
    description:
      "Accounting Insights는 회계 담당자의 질문에 K-IFRS 기준서와 실무 가이드를 근거로 답변합니다. 매일 업데이트되는 회계기준·해석·사례 데이터를 기반으로, 전문가 수준의 회계 이슈 대응을 실시간으로 지원합니다.",
    audience: "회계팀·재무팀·감사 담당자",
    features: [
      {
        title: "K-IFRS 기준 AI 답변",
        body: "회계 질문에 대해 관련 기준서 조항을 근거로 한 답변 제공.",
      },
      {
        title: "기준서 전문 검색",
        body: "자연어 검색으로 필요한 기준서·해석·사례 즉시 확인.",
      },
      {
        title: "분개 자동 제안",
        body: "거래 내용 입력 시 적절한 분개와 근거 제시.",
      },
      {
        title: "공시 체크리스트",
        body: "재무제표 주석 작성 시 누락 항목 자동 점검.",
      },
    ],
    outcomes: [
      "회계 이슈 리서치 시간 70% 단축",
      "신입 담당자 온보딩 기간 단축",
      "주석 작성 누락 리스크 최소화",
    ],
    icon: "accounting",
  },
  {
    category: "ai",
    slug: "tax-agent",
    name: "Tax Agent",
    tagline: "세무 전문가를 위한 AI 어시스턴트",
    summary:
      "매주 업데이트되는 세법·예규·판례 데이터 기반 생성형 AI 세무 서비스. 세무 실무 질의와 의사결정을 가속화합니다.",
    description:
      "Tax Agent는 국세청 해석, 조세심판례, 법원 판례를 학습한 세무 특화 AI입니다. 세무 리스크 검토, 세무 신고 자문, 세무조사 대응 등 전문 업무에 필요한 근거 자료를 빠르게 제시합니다.",
    audience: "세무팀·세무 대리인·법무팀",
    features: [
      {
        title: "세법 해석 Q&A",
        body: "세법·시행령·예규·판례 근거로 한 정확한 답변.",
      },
      {
        title: "매주 데이터 업데이트",
        body: "최신 국세청 해석과 판례가 매주 자동 반영.",
      },
      {
        title: "세무 리스크 체크",
        body: "거래·계약 구조의 세무 리스크 사전 진단.",
      },
      {
        title: "신고서 검토 어시스트",
        body: "법인세·부가세·원천세 신고서 이상치 탐지.",
      },
    ],
    outcomes: [
      "세무 검토 시간 60% 단축",
      "세무 리스크 사전 식별",
      "최신 예규·판례 누락 방지",
    ],
    icon: "tax",
  },
  {
    category: "ai",
    slug: "document-ai",
    name: "Document AI",
    tagline: "계약서·증빙을 이해하는 지능형 문서 처리",
    summary:
      "계약서·증빙·보고서 등 비정형 문서를 자동 분류·추출·검토하는 AI 기반 지능형 문서 처리 솔루션.",
    description:
      "Document AI는 OCR과 LLM을 결합하여 문서의 내용을 구조화합니다. 계약서의 주요 조항을 자동 추출하고 리스크를 평가하며, 증빙의 유효성을 실시간으로 검증합니다. 월 수만 건의 문서 처리를 자동화할 수 있습니다.",
    audience: "법무팀·구매팀·회계팀·영업팀",
    features: [
      {
        title: "계약서 자동 검토",
        body: "주요 조항 추출, 표준 대비 차이점 식별, 리스크 평가.",
      },
      {
        title: "증빙 자동 분류",
        body: "세금계산서·영수증·명세서 자동 분류 및 데이터 추출.",
      },
      {
        title: "대량 문서 처리",
        body: "월 수만 건의 문서 배치 처리 및 예외 관리.",
      },
      {
        title: "워크플로우 연동",
        body: "기존 ERP·그룹웨어와 API 연동으로 업무 프로세스에 내재화.",
      },
    ],
    outcomes: [
      "계약 검토 시간 80% 단축",
      "증빙 누락·오류 자동 탐지",
      "문서 처리 인건비 절감",
    ],
    icon: "document",
  },
  {
    category: "ai",
    slug: "lease-ai",
    name: "Lease AI",
    tagline: "IFRS 16 리스회계 자동화 솔루션",
    summary:
      "리스 계약서 업로드 한 번으로 IFRS 16에 따른 회계 처리와 재무 영향을 자동 산출.",
    description:
      "Lease AI는 리스 계약서에서 주요 조건을 자동으로 추출하여 IFRS 16 기준에 따른 사용권자산·리스부채를 계산합니다. 월마감 자동화, 재리스 평가, 재무제표 공시까지 한 번에 처리할 수 있습니다.",
    audience: "회계팀·재무팀 (리스 다수 보유 기업)",
    features: [
      {
        title: "계약서 자동 분석",
        body: "리스기간·리스료·할인율·옵션 조건 자동 추출.",
      },
      {
        title: "IFRS 16 자동 회계처리",
        body: "사용권자산·리스부채·감가상각·이자비용 자동 계산.",
      },
      {
        title: "월마감 자동화",
        body: "월별 분개 자동 생성 및 ERP 연동.",
      },
      {
        title: "재리스·변경 관리",
        body: "계약 변경 시점의 재측정 자동 처리.",
      },
    ],
    outcomes: [
      "리스 월마감 시간 90% 단축",
      "IFRS 16 산정 오류 방지",
      "계약 변경 누락 리스크 제거",
    ],
    icon: "lease",
  },
  {
    category: "ai",
    slug: "digital-products",
    name: "Digital Products",
    tagline: "회계·재무 업무를 위한 맞춤형 디지털 도구",
    summary:
      "Next Gen PA, Easy View 등 실무 현장의 반복 업무를 자동화하는 전문가용 디지털 도구 모음.",
    description:
      "Digital Products는 삼일회계법인이 수백 건의 실제 프로젝트에서 축적한 노하우를 제품화한 도구들입니다. Next Gen PA(감사 자동화), Easy View(재무제표 시각화) 등 즉시 활용 가능한 서브스크립션 제품으로 제공됩니다.",
    audience: "회계사·감사 담당자·재무 분석가",
    features: [
      { title: "Next Gen PA", body: "감사 절차 자동화 및 분석적 검토 툴킷." },
      {
        title: "Easy View",
        body: "재무제표·KPI 시각화 대시보드. 경영진 보고 자동화.",
      },
      {
        title: "업무별 템플릿",
        body: "결산·공시·분석 등 업무별 표준화된 템플릿 제공.",
      },
      {
        title: "지속 업데이트",
        body: "회계기준 변경과 실무 니즈에 따라 제품 지속 개선.",
      },
    ],
    outcomes: [
      "반복 업무 자동화로 생산성 향상",
      "표준화된 결과물로 품질 일관성 확보",
      "초기 투자 없이 월 단위 구독",
    ],
    icon: "products",
  },

  // ===== Robotic Applications (6) =====
  {
    category: "robotic",
    slug: "robotic-pa",
    name: "Robotic PA",
    tagline: "재무제표 작성 효율화 Tool",
    summary:
      "Smart Reviewer와 DSD Wizard를 탑재한 재무제표·주석 검토 및 공시 DSD 파일 자동 생성 솔루션.",
    description:
      "Robotic PA는 회계 및 결산 업무의 효율화를 지원하는 자동화 도구입니다. Smart Reviewer를 통해 재무제표·주석을 검토하고, DSD Wizard로 공시 DSD 파일을 자동 생성하여 재무보고 관련 실질적 Risk 관리능력을 강화합니다.",
    audience: "재무 및 결산 담당 부서",
    features: [
      {
        title: "Smart Reviewer",
        body: "재무제표·주석에 대한 자동 검토 기능. 오류와 누락을 사전 탐지합니다.",
      },
      {
        title: "DSD Wizard",
        body: "공시 DSD 파일 자동 생성으로 공시 업무 효율 극대화.",
      },
      {
        title: "결산 업무 자동화",
        body: "반복적인 결산·검토·비교 업무를 자동화하여 담당자 부담 경감.",
      },
      {
        title: "Risk 관리 강화",
        body: "재무보고 관련 실질적 Risk를 사전에 식별하고 관리.",
      },
    ],
    outcomes: [
      "재무제표 작성·검토 시간 대폭 단축",
      "재무보고 Risk 사전 관리",
      "결산 품질 일관성 확보",
    ],
    icon: "reporting",
  },
  {
    category: "robotic",
    slug: "robotic-xbrl",
    name: "Robotic XBRL",
    tagline: "XBRL 공시 효율화 Tool",
    summary:
      "Mapping·Building·Tagging·Validation 4단계 기능으로 XBRL 공시 작업 전반을 자동화하는 솔루션.",
    description:
      "Robotic XBRL은 XBRL 공시 업무의 모든 단계를 지원합니다. 감사보고서 비교 자동화(Mapping), 타사 데이터 활용 Simulation(Building), 직관적 Tagging 검증, 그리고 공시 내용 유효성 검증(Validation)까지 통합된 기능을 제공합니다.",
    audience: "XBRL 공시업무 담당 인력",
    features: [
      {
        title: "Mapping",
        body: "Roll Forward 및 감사보고서 비교를 통한 차이내역 자동 식별.",
      },
      {
        title: "Building",
        body: "타사 XBRL 공시 Data 활용 및 자체 Simulation 수행.",
      },
      {
        title: "Tagging",
        body: "직관적 Tagging 작업의 적합성 및 완전성 검증.",
      },
      {
        title: "Validation",
        body: "XBRL 편집기 최소화 및 공시내용 유효성 검증.",
      },
    ],
    outcomes: [
      "XBRL 공시 Risk 자체 관리",
      "공시 작업 속도 향상",
      "Tagging 오류 최소화",
    ],
    icon: "xbrl",
  },
  {
    category: "robotic",
    slug: "robotic-setup",
    name: "Robotic Setup",
    tagline: "XBRL 작성능력 내재화 Setup 서비스",
    summary:
      "DSD Setup · XBRL Setup · Robotic Setup 3단계로 기업의 XBRL 자동화 체계 구축을 지원하는 서비스.",
    description:
      "Robotic Setup은 Robotic PA·XBRL 도입 기업이 결산부터 공시까지 이어지는 XBRL 자동화 체계를 내재화하도록 지원합니다. 진단·최적화·세팅·운영 안정화까지 밀착 지원합니다.",
    audience: "Robotic PA·XBRL 도입 기업",
    features: [
      {
        title: "DSD Setup",
        body: "결산자료 기반 DSD 진단 및 XBRL 최적화.",
      },
      {
        title: "XBRL Setup",
        body: "공시 오류 점검·수정 및 최신 Taxonomy 반영.",
      },
      {
        title: "Robotic Setup",
        body: "신규 템플릿 구축 및 초기 세팅 지원.",
      },
      {
        title: "운영 안정화",
        body: "도입 이후 운영 안정화까지 지속적인 밀착 지원.",
      },
    ],
    outcomes: [
      "결산부터 공시까지 자동화 체계 구축",
      "내부 운영 역량 내재화",
      "도입 후 안정적 운영",
    ],
    icon: "setup",
  },
  {
    category: "robotic",
    slug: "disclosure-platform",
    name: "공시보고서 작성효율화 플랫폼",
    tagline: "정기·공정위·금융기업 공시 효율화",
    summary:
      "전사 Dashboard 기반 공시보고서 동시 작성 및 DSD 자동 생성 플랫폼. ESG 지배기구 Review까지 강화.",
    description:
      "정기보고서, 공정위공시, 금융기업공시 업무를 통합하여 효율화하는 플랫폼입니다. 지주사·일반기업 등 다양한 Format을 지원하며, ESG 관점의 지배기구 실질적 Review를 강화합니다.",
    audience: "정기보고서 및 공시 담당 부서",
    features: [
      {
        title: "전사 Dashboard",
        body: "공시보고서 동시 작성 및 진행 현황 관리.",
      },
      {
        title: "DSD 자동 생성",
        body: "공시 DSD 파일 자동 생성으로 작성 시간 단축.",
      },
      {
        title: "ESG Review 강화",
        body: "지배기구의 실질적 Review 체계 지원.",
      },
      {
        title: "다양한 Format 지원",
        body: "지주사·일반기업 등 다양한 공시 Format 커버.",
      },
    ],
    outcomes: [
      "공시 프로세스 전반 효율화",
      "공시 Risk 관리 강화",
      "ESG 지배기구 Review 내실화",
    ],
    icon: "disclosure",
  },
  {
    category: "robotic",
    slug: "ftc-disclosure",
    name: "공정위 공시효율화 플랫폼",
    tagline: "그룹사 동시 공시 처리",
    summary:
      "대표회사 정보 취합·대사 자동화 및 전 그룹사 DSD 동시 산출로 공정위 공시 업무를 효율화.",
    description:
      "공정위 공시에 특화된 솔루션입니다. 대표회사 정보 취합과 대사를 자동화하고, 전 그룹사의 공시 DSD를 동시에 산출하여 다중 계열사 공시 처리 효율을 극대화합니다.",
    audience: "그룹사 공시 담당 조직",
    features: [
      {
        title: "공시 Dashboard",
        body: "공정위 공시내용 작성 전 과정을 한눈에 관리.",
      },
      {
        title: "대표회사 정보 취합",
        body: "대표회사 정보 취합 및 대사 자동화.",
      },
      {
        title: "전 그룹사 DSD 동시 산출",
        body: "다수 계열사의 공시 DSD를 동시에 생성.",
      },
      {
        title: "공시 Risk 관리",
        body: "업무 효율 증대와 동시에 공시 Risk 체계적 관리.",
      },
    ],
    outcomes: [
      "다중 계열사 공시 처리 시간 대폭 감소",
      "그룹사 공시 Risk 일관 관리",
      "수작업 오류 최소화",
    ],
    icon: "group",
  },
  {
    category: "robotic",
    slug: "robotic-assistant",
    name: "Robotic Assistant (RPA)",
    tagline: "반복업무 자동화 Digital 솔루션",
    summary:
      "외부 API 조회·OCR·DB 서비스·Expert Assistant 등 다양한 반복 업무를 자동화하는 RPA 기반 솔루션.",
    description:
      "Robotic Assistant는 수동 반복 업무를 자동화하는 RPA 기반 솔루션입니다. 외부 API 조회부터 문서 OCR, 시세 DB 서비스, Expert Assistant까지 폭넓게 지원합니다.",
    audience: "반복 데이터 입력 및 조회 업무가 많은 부서",
    features: [
      {
        title: "외부 API 조회",
        body: "휴폐업·수출입통관 등 공공 데이터 자동 조회.",
      },
      {
        title: "PDF OCR · 업무흐름도 생성",
        body: "PDF OCR 변환, 내부회계관리제도 업무흐름도 PDF 생성.",
      },
      {
        title: "DB Service",
        body: "환율·회원권·유가증권 시세 등 실시간 DB Service.",
      },
      {
        title: "Expert Assistant",
        body: "채권수익률·환율·주가 변동성 등 전문 계산 자동화.",
      },
    ],
    outcomes: [
      "수동 데이터 입력·조회 작업 자동화",
      "반복 업무 생산성 대폭 향상",
      "오류 감소로 데이터 정합성 확보",
    ],
    icon: "rpa",
  },

  // ===== Managed Services (6) =====
  {
    category: "managed-service",
    slug: "startup-support",
    name: "스타트업 통합경영지원서비스",
    tagline: "Back-office 전체 또는 부분 아웃소싱 BPO",
    summary:
      "초기 단계 스타트업의 회계·세무·급여·자문 업무를 아웃소싱 또는 부분 위임으로 지원하는 BPO 서비스.",
    description:
      "스타트업이 본업에 집중할 수 있도록 Back-office 전반을 아웃소싱합니다. 고객 상황에 따라 전체 BPO 또는 부분 관리 기능만 선택적으로 위임 가능하며, 필요 시 고가 자문 서비스를 합리적 비용으로 제공합니다.",
    audience: "초기 단계 스타트업",
    features: [
      {
        title: "BPO 서비스",
        body: "Business Process Outsourcing으로 Back-office 전체 위임.",
      },
      {
        title: "회계·세무·급여",
        body: "핵심 관리 업무 통합 운영 지원.",
      },
      {
        title: "기업성장지원 자문",
        body: "성장 단계별 맞춤형 전략 및 자문 제공.",
      },
      {
        title: "유연한 범위 조정",
        body: "고객 상황에 따라 전체 또는 일부 기능만 선택적 위임 가능.",
      },
    ],
    outcomes: [
      "Back-office 운영 비용 절감",
      "본업 집중 환경 조성",
      "필요 시 고가 자문 합리적 이용",
    ],
    icon: "startup",
  },
  {
    category: "managed-service",
    slug: "awm-innovation",
    name: "AWM Innovation",
    tagline: "금융사 미들·백 오피스 아웃소싱",
    summary:
      "LP·펀드·피투자회사 등 금융사의 미들·백 오피스 기능을 최첨단 디지털 솔루션과 결합해 전문 아웃소싱.",
    description:
      "AWM Innovation은 자산운용·금융 분야의 복잡한 미들·백 오피스 업무를 검증된 전문성과 최첨단 솔루션으로 대행합니다. 유연한 인력 운영, 경제적 비용, 전문가 업무 지원, 감독 당국 대응까지 포괄합니다.",
    audience: "자산운용사·펀드 운영사·금융사",
    features: [
      {
        title: "유연한 인력운영",
        body: "업무 변동성에 맞춘 유연한 인력 공급.",
      },
      {
        title: "경제적 비용관리",
        body: "내부 고정 비용 대비 합리적 운영 비용.",
      },
      {
        title: "전문가의 업무지원",
        body: "자산운용·금융 전문 인력의 직접 업무 수행.",
      },
      {
        title: "감독 당국 대응",
        body: "금융감독 규제 환경에 최적화된 대응 체계.",
      },
    ],
    outcomes: [
      "미들·백 오피스 운영 안정화",
      "규제 대응 리스크 감소",
      "운영 비용 효율화",
    ],
    icon: "finance",
  },
  {
    category: "managed-service",
    slug: "year-end-tax",
    name: "연말정산 아웃소싱 서비스",
    tagline: "전문성과 보안으로 믿고 맡기는 연말정산",
    summary:
      "세법 정보·매뉴얼 제공부터 제출서류 검토·예상 세액 확인·증명서 다운로드까지 연말정산 전 과정 아웃소싱.",
    description:
      "기업의 연말정산 업무를 전문 인력이 보안성 있게 전담 처리합니다. 세법 변경사항을 반영한 정확한 세액 산정부터 제출서류 실시간 확인, 개인별 증명서 제공까지 원스톱으로 운영합니다.",
    audience: "연말정산 업무 담당 기업 (HR·재무)",
    features: [
      {
        title: "세법 정보·매뉴얼 제공",
        body: "세법 개정사항, 시스템 매뉴얼, 일정 가이드 제공.",
      },
      {
        title: "제출서류 검토",
        body: "제출서류 자동 검토 및 미제출자 실시간 확인.",
      },
      {
        title: "예상 세액 확인",
        body: "개인별 예상 환급·징수 세액 사전 확인 제공.",
      },
      {
        title: "증명서 다운로드",
        body: "각종 증명서 제공 및 개인별 다운로드 지원.",
      },
    ],
    outcomes: [
      "인사 리소스의 전략적 운용",
      "연말정산 오류·누락 최소화",
      "직원 만족도 향상",
    ],
    icon: "year-end",
  },
  {
    category: "managed-service",
    slug: "easy-view-market",
    name: "Easy View Market",
    tagline: "경영진 맞춤형 주간 마켓 브리핑",
    summary:
      "글로벌·국내 주요 이슈와 경쟁사 분석을 매주 선별·분석하여 경영진에 맞춤 리포트로 제공.",
    description:
      "Easy View Market은 산업·기업 상황에 맞춰 유연하게 주제를 조정하며, 핵심 이슈를 요약한 경영진 맞춤 브리핑을 주간 단위로 신속히 전달합니다. 내외 공시·리뷰·유통 데이터 조사를 포함합니다.",
    audience: "경영진·임원·전략 담당자",
    features: [
      {
        title: "핵심 이슈 요약",
        body: "글로벌·국내 주요 이슈를 경영진 관점에서 정리.",
      },
      {
        title: "공시·리뷰·유통 데이터 조사",
        body: "내외 공시, 리서치 리뷰, 유통 데이터 종합 분석.",
      },
      {
        title: "경쟁사 분석",
        body: "경쟁사 동향·전략·실적을 정기적으로 제공.",
      },
      {
        title: "주간 리포트",
        body: "매주 정기적으로 신속하게 전달되는 요약 리포트.",
      },
    ],
    outcomes: [
      "정보 수집·분석 시간 절감",
      "경영 의사결정 근거 확보",
      "산업 동향 조기 포착",
    ],
    icon: "briefing",
  },
  {
    category: "managed-service",
    slug: "payroll-outsourcing",
    name: "급여 아웃소싱 서비스",
    tagline: "급여 + 인사이트 + 감사 대응 원스톱",
    summary:
      "기본 급여 아웃소싱에 Payroll Insight & Compliance Report를 더한 통합 급여 관리 서비스.",
    description:
      "기본 급여 아웃소싱과 함께 Payroll Insight & Compliance Report를 제공하여, 기업이 리스크 관리·경영 인사이트·감사 대응을 원스톱으로 해결할 수 있도록 지원합니다. 세무·보험 신고, 퇴직금 정산까지 통합 관리합니다.",
    audience: "급여 관리가 필요한 기업 (HR·재무)",
    features: [
      {
        title: "급여 아웃소싱",
        body: "월별 급여 계산·지급·원천징수 관리 전담.",
      },
      {
        title: "경영 인사이트 리포트",
        body: "급여 데이터 기반 인적 자원 분석 및 전략 제언.",
      },
      {
        title: "감사 대응 리포트",
        body: "외부 감사 및 세무조사 대응에 필요한 자료 체계화.",
      },
      {
        title: "통합 관리",
        body: "세무·보험 신고, 퇴직금 정산까지 원스톱.",
      },
    ],
    outcomes: [
      "급여 관리 리스크 체계적 관리",
      "인적 자원 의사결정 근거 확보",
      "감사·세무조사 대응력 강화",
    ],
    icon: "payroll",
  },
  {
    category: "managed-service",
    slug: "oriental-hospital",
    name: "한방병원 운영 보고서 · 자동차보험 입금대사",
    tagline: "한방병원 특화 운영 솔루션",
    summary:
      "자동차보험 진료비 입금 대사부터 진료실적 분석, 심사청구 대행까지 한방병원 운영 최적화 서비스.",
    description:
      "한방병원에 최적화된 솔루션입니다. 자동차보험 진료비 입금 대사를 자동화하고, 진료실적을 분석하며, 심사청구 대행으로 병원 운영 전반의 효율을 높입니다.",
    audience: "한방병원",
    features: [
      {
        title: "자동차보험 진료비 입금대사",
        body: "자동차보험 청구·입금 내역 자동 대사.",
      },
      {
        title: "진료실적 분석",
        body: "진료 데이터 기반 운영 성과 분석 리포트.",
      },
      {
        title: "심사청구 대행 (예정)",
        body: "보험 심사청구 업무 대행 서비스 준비 중.",
      },
      {
        title: "병원 운영 최적화",
        body: "운영 효율화를 통한 성장 그 이상의 가치 제공.",
      },
    ],
    outcomes: [
      "자동차보험 대사 업무 자동화",
      "진료 실적 가시화",
      "병원 운영 효율 극대화",
    ],
    icon: "hospital",
  },
];

export function getSolutionBySlug(slug: string): Solution | undefined {
  return solutions.find((s) => s.slug === slug);
}

export function getSolutionsByCategory(category: Category): Solution[] {
  return solutions.filter((s) => s.category === category);
}

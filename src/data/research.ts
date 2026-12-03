export interface ResearchReference {
  id: number;
  suppliedTitle: string;
  url: string;
  verificationStatus: "Verified context" | "Inspected; claim unverified" | "Supplied; not independently verified";
  verifiedClaim?: string;
  publicationDate?: string;
  accessDate?: string;
}

export const references: ResearchReference[] = [
  {
    id: 1, suppliedTitle: "2025 annual report / CEO letter",
    url: "https://www.sec.gov/Archives/edgar/data/70858/000007085826000209/bofaannualreport2025.pdf?utm_source=openai#page=5",
    verificationStatus: "Supplied; not independently verified",
  },
  {
    id: 2, suppliedTitle: "Delivering Responsible Growth",
    url: "https://about.bankofamerica.com/en/our-company/responsible-growth?bcen=8a6b&utm_source=openai",
    verificationStatus: "Verified context", accessDate: "2026-12-03",
    verifiedClaim: "The official page describes client-focused growth, managing risk, and operational excellence. This does not establish a workflow gap.",
  },
  {
    id: 3, suppliedTitle: "Company overview",
    url: "https://about.bankofamerica.com/en/our-company?utm_source=openai",
    verificationStatus: "Verified context", accessDate: "2026-12-03",
    verifiedClaim: "The official overview lists client focus and growth within the risk framework among its Responsible Growth tenets.",
  },
  {
    id: 4, suppliedTitle: "SEC filing; supplied title \u201cwww.sec.gov\u201d",
    url: "https://www.sec.gov/Archives/edgar/data/70858/000119312526141780/d43888ddefa14a.htm?utm_source=openai",
    verificationStatus: "Supplied; not independently verified",
  },
  {
    id: 5, suppliedTitle: "2025 Form 10-K; supplied filing date February 25, 2026",
    url: "https://investor.bankofamerica.com/regulatory-and-other-filings/select-sec-filings/content/0000070858-26-000157/bac-20251231.htm?utm_source=openai",
    verificationStatus: "Supplied; not independently verified",
  },
  {
    id: 6, suppliedTitle: "Quarterly earnings",
    url: "https://investor.bankofamerica.com/quarterly-earnings?utm_source=openai",
    verificationStatus: "Supplied; not independently verified",
  },
  {
    id: 7, suppliedTitle: "October 14, 2026 8-K PDF",
    url: "https://investor.bankofamerica.com/regulatory-and-other-filings/select-sec-filings/content/0000070858-26-000481/0000070858-26-000481.pdf?wcmmode=disabled&utm_source=openai#page=6",
    verificationStatus: "Supplied; not independently verified",
  },
  {
    id: 8, suppliedTitle: "Third-quarter 2026 exhibit",
    url: "https://investor.bankofamerica.com/regulatory-and-other-filings/select-sec-filings/content/0000070858-26-000481/bac09302026ex991.htm?trk=article-ssr-frontend-pulse_little-text-block&utm_source=openai",
    verificationStatus: "Supplied; not independently verified",
  },
  {
    id: 9, suppliedTitle: "BancAnalysts Association of Boston 2026 presentation",
    url: "https://d1io3yog0oux5.cloudfront.net/_18ac6ec8f845146d881f308d7afb385b/bankofamerica/db/780/10635/pdf/2026-1105_BAAB_Presentation_Final_ADA.pdf?utm_source=openai#page=7",
    verificationStatus: "Supplied; not independently verified",
  },
  {
    id: 10, suppliedTitle: "July 16, 2025 8-K PDF",
    url: "https://investor.bankofamerica.com/regulatory-and-other-filings/select-sec-filings/content/0000070858-25-000254/0000070858-25-000254.pdf?utm_source=openai#page=84",
    verificationStatus: "Supplied; not independently verified",
  },
  {
    id: 11, suppliedTitle: "Erica interactions announcement, August 2025",
    url: "https://newsroom.bankofamerica.com/content/newsroom/press-releases/2025/08/a-decade-of-ai-innovation--bofa-s-virtual-assistant-erica-surpas?utm_source=openai",
    verificationStatus: "Inspected; claim unverified", accessDate: "2026-12-03",
  },
  {
    id: 12, suppliedTitle: "Workforce AI announcement, April 2025",
    url: "https://newsroom.bankofamerica.com/content/newsroom/press-releases/2025/04/ai-adoption-by-bofa-s-global-workforce-improves-productivity--cl?utm_source=openai",
    verificationStatus: "Inspected; claim unverified", accessDate: "2026-12-03",
  },
  {
    id: 13, suppliedTitle: "EricaAssist announcement, July 2026",
    url: "https://newsroom.bankofamerica.com/content/newsroom/press-releases/2026/07/bank-of-america-enhances-ericaassist-with-generative-ai-to-help-?utm_source=openai",
    verificationStatus: "Supplied; not independently verified",
  },
  {
    id: 14, suppliedTitle: "July 14, 2026 8-K PDF",
    url: "https://investor.bankofamerica.com/regulatory-and-other-filings/select-sec-filings/content/0000070858-26-000353/0000070858-26-000353.pdf?utm_source=openai#page=100",
    verificationStatus: "Supplied; not independently verified",
  },
  {
    id: 15, suppliedTitle: "Investor Day 2025 \u2014 Enterprise Platforms",
    url: "https://d1io3yog0oux5.cloudfront.net/_71a96e0e91cfc2ddb1acfd5b41cb264f/bankofamerica/db/968/10413/file_upload/BofAInvestorDay_EnterprisePlatforms_ADA.pdf?utm_source=openai#page=14",
    verificationStatus: "Supplied; not independently verified",
  },
  {
    id: 16, suppliedTitle: "Shareholder letter, March 2026",
    url: "https://newsroom.bankofamerica.com/content/newsroom/stories/2026/03/a-letter-to-shareholders-from-chair-and-ceo-brian-moynihan?utm_source=openai",
    verificationStatus: "Supplied; not independently verified",
  },
];

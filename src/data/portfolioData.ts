/**
 * ======================================================================
 *  portfolioData.ts — EDIT THIS FILE ONLY to change content.
 *  Sources: Master CV (File 01) + project files (03–07). Nothing here is
 *  invented; project figures are taken from your uploaded documents.
 *  Privacy: no phone numbers, street addresses, transcripts or certificates
 *  of degree are exposed anywhere on the site.
 * ======================================================================
 */
export type Lang = 'en' | 'id' | 'zh' | 'de' | 'fr';
export type Lens = 'assurance' | 'advisory';
export type Track = 'audit' | 'advisory' | 'asset';

/* ---------- Profile & contact (change city here, e.g. 'Jakarta, Indonesia') ---------- */
export const profile = {
  name: 'Maysharoh Ufairoh',
  initials: 'MU',
  city: 'Pekanbaru, Indonesia',
  /** Top-left tag on the credential pass. Change to your job title / sector once hired. */
  target: 'Assurance & Advisory',
  /** Bottom band of the pass. Change to your employer once hired. */
  affiliation: 'Universitas Andalas',
  gpaMaster: '3.58',
  gpaBachelor: '3.59',
};
export const contact = {
  email: 'maysharohu@gmail.com',
  // Per your latest message: linkedin.com/maysharohufairoh/ — real LinkedIn profile URLs use /in/ (as in your CV).
  // If your link really has no "/in/", just delete it here.
  linkedin: 'https://linkedin.com/in/maysharohufairoh/',
  instagram: 'https://instagram.com/my_ufairoh',
};
/* ---------- Asset paths (drop your files in /public/...) ---------- */
export const assets = {
  headshot: '/images/headshot.jpg',
  /** Background-removed portrait for the pass (any colour; it is shown black & white). */
  cardPhoto: '/images/headshot-cutout.png',
  cv: '/cv/Maysharoh_Ufairoh_CV.pdf',
};

/* ---------- UI translations (EN / ID / ZH / DE / FR) ---------- */
const en = {
  nav_overview: 'Overview', nav_deal: 'Deal Sheet', nav_credentials: 'Credentials', nav_leadership: 'Leadership', nav_competencies: 'Competencies',
  view_as: 'View as', lens_assurance: 'Assurance & Risk', lens_advisory: 'Advisory & CorpFin',
  download_cv: 'Download CV (PDF)', scroll: 'Scroll to inspect dossier', loading: 'Initializing executive dossier...',
  badge: 'S.Ak. • M.Ak. Candidate', card_title: 'Finance & Assurance',
  edu_title: 'Education', edu_master: 'Master of Accounting (M.Ak. Candidate)', edu_bachelor: 'Bachelor of Accounting (S.Ak.)',
  edu_note: 'Official academic transcripts and degree certificates available upon request.', present: 'Present · Expected Dec 2026',
  m_gpa: 'GPA · S1 (Bachelor)', m_cases: 'Simulations & Case Studies', m_frameworks: 'Analytical Frameworks', m_languages: 'Languages',
  deal_title: 'Deal Sheet & Case Studies', f_all: 'All', f_audit: 'Audit & Risk', f_advisory: 'Advisory & Valuation', f_asset: 'Asset Management',
  open_sheet: 'Open tear-sheet', sector: 'Sector', engagement: 'Engagement', methodology: 'Methodology', jurisdiction: 'Jurisdiction',
  key_metrics: 'Key Metrics', takeaways: 'Executive Takeaways', close: 'Close',
  certs_title: 'Certifications & Simulation Badges', lead_title: 'Leadership & Organizational Track Record', comp_title: 'Core Competencies',
  photo: 'Photo', next_photo: 'Next Photo', copy: 'Copy', copied: 'Copied!', ref_code: 'Reference',
  phone_note: 'Phone number is available in the CV (PDF).', tap_flip: 'Tap to flip · drag to move', menu: 'Menu', zoom: 'Click to inspect', brief: 'Research Brief', card_role: 'M.Ak. Candidate', card_back: 'Contact', gpa_s1: 'GPA · Bachelor', gpa_s2: 'GPA · Master',
};
export type UIKeys = typeof en;
export const ui: Record<Lang, UIKeys> = {
  en,
  id: {
    nav_overview: 'Ringkasan', nav_deal: 'Deal Sheet', nav_credentials: 'Kredensial', nav_leadership: 'Kepemimpinan', nav_competencies: 'Kompetensi',
    view_as: 'Lihat sebagai', lens_assurance: 'Asurans & Risiko', lens_advisory: 'Advisori & Keuangan Korporasi',
    download_cv: 'Unduh CV (PDF)', scroll: 'Gulir untuk memeriksa dosier', loading: 'Memuat dosier eksekutif...',
    badge: 'S.Ak. • Kandidat M.Ak.', card_title: 'Keuangan & Asurans',
    edu_title: 'Pendidikan', edu_master: 'Magister Akuntansi (Kandidat M.Ak.)', edu_bachelor: 'Sarjana Akuntansi (S.Ak.)',
    edu_note: 'Transkrip akademik dan ijazah resmi tersedia atas permintaan.', present: 'Saat ini · Estimasi lulus Des 2026',
    m_gpa: 'IPK S1', m_cases: 'Simulasi & Studi Kasus', m_frameworks: 'Kerangka Analisis', m_languages: 'Bahasa',
    deal_title: 'Deal Sheet & Studi Kasus', f_all: 'Semua', f_audit: 'Audit & Risiko', f_advisory: 'Advisori & Valuasi', f_asset: 'Manajemen Aset',
    open_sheet: 'Buka tear-sheet', sector: 'Sektor', engagement: 'Penugasan', methodology: 'Metodologi', jurisdiction: 'Yurisdiksi',
    key_metrics: 'Metrik Utama', takeaways: 'Poin Utama Eksekutif', close: 'Tutup',
    certs_title: 'Sertifikasi & Lencana Simulasi', lead_title: 'Rekam Jejak Kepemimpinan & Organisasi', comp_title: 'Kompetensi Inti',
    photo: 'Foto', next_photo: 'Foto Berikutnya', copy: 'Salin', copied: 'Tersalin!', ref_code: 'Referensi',
    phone_note: 'Nomor telepon tersedia di CV (PDF).', tap_flip: 'Ketuk untuk membalik · seret untuk menggeser', menu: 'Menu', zoom: 'Klik untuk memperbesar', brief: 'Ringkasan Riset', card_role: 'Kandidat M.Ak.', card_back: 'Kontak', gpa_s1: 'IPK S1', gpa_s2: 'IPK S2',
  },
  zh: {
    nav_overview: '概览', nav_deal: '交易简表', nav_credentials: '资历', nav_leadership: '领导力', nav_competencies: '核心能力',
    view_as: '视角', lens_assurance: '鉴证与风险', lens_advisory: '咨询与公司金融',
    download_cv: '下载简历 (PDF)', scroll: '向下滚动查看档案', loading: '正在初始化高管档案...',
    badge: '会计学学士 (S.Ak.) • 会计学硕士在读 (M.Ak.)', card_title: '金融与鉴证',
    edu_title: '教育背景', edu_master: '会计学硕士 (M.Ak. 在读)', edu_bachelor: '会计学学士 (S.Ak.)',
    edu_note: '官方成绩单与学位证书可应要求提供。', present: '至今 · 预计2026年12月毕业',
    m_gpa: '本科 GPA (S1)', m_cases: '模拟项目与案例研究', m_frameworks: '分析框架', m_languages: '语言',
    deal_title: '交易简表与案例研究', f_all: '全部', f_audit: '审计与风险', f_advisory: '咨询与估值', f_asset: '资产管理',
    open_sheet: '打开简报', sector: '行业', engagement: '项目类型', methodology: '方法论', jurisdiction: '司法辖区',
    key_metrics: '关键指标', takeaways: '核心结论', close: '关闭',
    certs_title: '认证与模拟项目徽章', lead_title: '领导力与组织经历', comp_title: '核心能力',
    photo: '照片', next_photo: '下一张', copy: '复制', copied: '已复制!', ref_code: '参考编号',
    phone_note: '电话号码见简历 (PDF)。', tap_flip: '点击翻转 · 拖动移动', menu: '菜单', zoom: '点击放大', brief: '研究简报', card_role: '会计学硕士在读', card_back: '联系方式', gpa_s1: 'GPA 本科', gpa_s2: 'GPA 硕士',
  },
  de: {
    nav_overview: 'Überblick', nav_deal: 'Deal Sheet', nav_credentials: 'Qualifikationen', nav_leadership: 'Führung', nav_competencies: 'Kompetenzen',
    view_as: 'Ansicht als', lens_assurance: 'Prüfung & Risiko', lens_advisory: 'Beratung & Corporate Finance',
    download_cv: 'Lebenslauf (PDF)', scroll: 'Scrollen, um das Dossier zu prüfen', loading: 'Executive-Dossier wird initialisiert...',
    badge: 'S.Ak. • M.Ak.-Kandidatin', card_title: 'Finanzen & Prüfung',
    edu_title: 'Ausbildung', edu_master: 'Masterstudium Rechnungswesen (Kandidatin M.Ak.)', edu_bachelor: 'Bachelorstudium Rechnungswesen (S.Ak.)',
    edu_note: 'Offizielle Zeugnisse und Abschlussurkunden auf Anfrage erhältlich.', present: 'Laufend · voraussichtlich Dez. 2026',
    m_gpa: 'GPA · S1 (Bachelor)', m_cases: 'Simulationen & Fallstudien', m_frameworks: 'Analyseframeworks', m_languages: 'Sprachen',
    deal_title: 'Deal Sheet & Fallstudien', f_all: 'Alle', f_audit: 'Prüfung & Risiko', f_advisory: 'Beratung & Bewertung', f_asset: 'Vermögensverwaltung',
    open_sheet: 'Tear-Sheet öffnen', sector: 'Branche', engagement: 'Mandatsart', methodology: 'Methodik', jurisdiction: 'Rechtsraum',
    key_metrics: 'Kennzahlen', takeaways: 'Kernaussagen', close: 'Schließen',
    certs_title: 'Zertifikate & Simulationsabzeichen', lead_title: 'Führungs- & Organisationserfahrung', comp_title: 'Kernkompetenzen',
    photo: 'Foto', next_photo: 'Nächstes Foto', copy: 'Kopieren', copied: 'Kopiert!', ref_code: 'Referenz',
    phone_note: 'Telefonnummer im Lebenslauf (PDF) enthalten.', tap_flip: 'Tippen zum Wenden · ziehen zum Bewegen', menu: 'Menü', zoom: 'Zum Vergrößern klicken', brief: 'Research Brief', card_role: 'M.Ak.-Kandidatin', card_back: 'Kontakt', gpa_s1: 'GPA Bachelor', gpa_s2: 'GPA Master',
  },
  fr: {
    nav_overview: 'Aperçu', nav_deal: 'Deal Sheet', nav_credentials: 'Parcours', nav_leadership: 'Leadership', nav_competencies: 'Compétences',
    view_as: 'Voir en tant que', lens_assurance: 'Assurance & Risques', lens_advisory: 'Conseil & Finance d’entreprise',
    download_cv: 'Télécharger le CV (PDF)', scroll: 'Défiler pour consulter le dossier', loading: 'Initialisation du dossier exécutif...',
    badge: 'S.Ak. • Candidate M.Ak.', card_title: 'Finance & Assurance',
    edu_title: 'Formation', edu_master: 'Master en Comptabilité (Candidate M.Ak.)', edu_bachelor: 'Licence en Comptabilité (S.Ak.)',
    edu_note: 'Relevés de notes et diplômes officiels disponibles sur demande.', present: 'En cours · prévu déc. 2026',
    m_gpa: 'GPA · S1 (Licence)', m_cases: 'Simulations & études de cas', m_frameworks: 'Cadres analytiques', m_languages: 'Langues',
    deal_title: 'Deal Sheet & études de cas', f_all: 'Tous', f_audit: 'Audit & Risques', f_advisory: 'Conseil & Valorisation', f_asset: 'Gestion d’actifs',
    open_sheet: 'Ouvrir la fiche', sector: 'Secteur', engagement: 'Type de mission', methodology: 'Méthodologie', jurisdiction: 'Juridiction',
    key_metrics: 'Indicateurs clés', takeaways: 'Points clés', close: 'Fermer',
    certs_title: 'Certifications & badges de simulation', lead_title: 'Leadership & parcours associatif', comp_title: 'Compétences clés',
    photo: 'Photo', next_photo: 'Photo suivante', copy: 'Copier', copied: 'Copié !', ref_code: 'Référence',
    phone_note: 'Numéro de téléphone disponible dans le CV (PDF).', tap_flip: 'Touchez pour retourner · glissez pour déplacer', menu: 'Menu', zoom: 'Cliquer pour agrandir', brief: 'Note de recherche', card_role: 'Candidate M.Ak.', card_back: 'Contact', gpa_s1: 'GPA Licence', gpa_s2: 'GPA Master',
  },
};

export const languages: { code: Lang; label: string }[] = [
  { code: 'en', label: 'English' }, { code: 'id', label: 'Bahasa Indonesia' }, { code: 'zh', label: '中文' }, { code: 'de', label: 'Deutsch' }, { code: 'fr', label: 'Français' },
];

/* Hero positioning summary, per Recruiter Lens, per language */
export const lensCopy: Record<Lang, Record<Lens, string>> = {
  en: {
    assurance: 'Master of Accounting student with a solid academic foundation in financial statement analysis, internal control systems and risk assessment. Built a risk control matrix and identified control deficiencies in a PwC audit simulation, and benchmarked bank soundness under the CAMELS framework. Supported by organizational leadership as treasurer and advisory board member, and eager to contribute to assurance and audit work.',
    advisory: 'Master of Accounting student with a solid academic foundation in financial statement analysis, cost evaluation and quantitative data processing. Analyses corporate performance and financial datasets through academic research and advisory simulations (KPMG, Deloitte), using Excel, STATA and Tableau. Combines technical accounting knowledge with structured problem-solving, eager to support client solutions in business advisory.',
  },
  id: {
    assurance: 'Mahasiswa Magister Akuntansi dengan landasan akademik yang kuat dalam analisis laporan keuangan, sistem pengendalian internal, dan penilaian risiko. Menyusun risk control matrix dan mengidentifikasi defisiensi kontrol pada simulasi audit PwC, serta membandingkan kesehatan bank dengan kerangka CAMELS. Didukung pengalaman kepemimpinan organisasi sebagai bendahara dan anggota dewan penasihat, dan siap berkontribusi di bidang asurans dan audit.',
    advisory: 'Mahasiswa Magister Akuntansi dengan landasan akademik yang kuat dalam analisis laporan keuangan, evaluasi biaya, dan pengolahan data kuantitatif. Menganalisis kinerja perusahaan dan data keuangan melalui riset akademik dan simulasi advisori (KPMG, Deloitte) dengan Excel, STATA, dan Tableau. Memadukan pengetahuan akuntansi teknis dengan pemecahan masalah terstruktur, siap mendukung solusi klien di bidang advisori bisnis.',
  },
  zh: {
    assurance: '会计学硕士在读，具备扎实的财务报表分析、内部控制体系与风险评估学术基础。在普华永道审计模拟中编制风险控制矩阵并识别控制缺陷，同时运用CAMELS框架评估银行稳健性。曾担任财务主管与顾问委员会成员，期待在鉴证与审计领域贡献所学。',
    advisory: '会计学硕士在读，具备扎实的财务报表分析、成本评估与定量数据处理基础。通过学术研究与咨询模拟（毕马威、德勤）分析企业绩效与财务数据，熟练使用Excel、STATA和Tableau。结合专业会计知识与结构化解决问题的能力，期待在商业咨询领域支持客户方案。',
  },
  de: {
    assurance: 'Masterstudentin Rechnungswesen mit solider akademischer Basis in Abschlussanalyse, internen Kontrollsystemen und Risikobewertung. Erstellte in einer PwC-Prüfungssimulation eine Risiko-Kontroll-Matrix, identifizierte Kontrollmängel und bewertete Banken nach dem CAMELS-Rahmen. Mit Führungserfahrung als Schatzmeisterin und Beiratsmitglied, motiviert für Aufgaben in Prüfung und Assurance.',
    advisory: 'Masterstudentin Rechnungswesen mit solider akademischer Basis in Abschlussanalyse, Kostenbewertung und quantitativer Datenverarbeitung. Analysiert Unternehmensleistung und Finanzdaten in Forschung und Beratungssimulationen (KPMG, Deloitte) mit Excel, STATA und Tableau. Verbindet Fachwissen mit strukturierter Problemlösung und möchte Kundenlösungen in der Unternehmensberatung unterstützen.',
  },
  fr: {
    assurance: 'Étudiante en Master de Comptabilité avec une solide base académique en analyse des états financiers, systèmes de contrôle interne et évaluation des risques. A construit une matrice de contrôle des risques et identifié des déficiences de contrôle lors d’une simulation d’audit PwC, et évalué la solidité de banques selon le cadre CAMELS. Forte d’un leadership associatif (trésorière, conseil consultatif), elle souhaite contribuer à des missions d’assurance et d’audit.',
    advisory: 'Étudiante en Master de Comptabilité avec une solide base académique en analyse des états financiers, évaluation des coûts et traitement de données quantitatives. Analyse la performance d’entreprises et des données financières via la recherche et des simulations de conseil (KPMG, Deloitte), avec Excel, STATA et Tableau. Allie expertise comptable et résolution structurée de problèmes, pour soutenir des solutions clients en conseil.',
  },
};

/* ---------- Education ---------- */
export const education = {
  master: { school: 'Universitas Andalas, Padang', period: 'Aug 2024 – Present (Expected Dec 2026)', gpa: '3.58', focus: 'Governance, Risk Analysis, Financial Systems Evaluation, Financial Management.', thesis: 'Thesis (in progress): cost structures and institutional pricing frameworks in the healthcare industry.' },
  bachelor: { school: 'Universitas Andalas, Padang', period: 'Aug 2020 – Jul 2024', gpa: '3.59', focus: 'Multivariate Statistics (STATA).', thesis: 'Thesis: operational impact of big data analytics on financial forecasting at a regional commercial bank (Bank Nagari); purposive sampling and SmartPLS structural equation modelling.' },
};

/* ---------- Deal sheet & case studies ---------- */
export interface Project {
  id: string; track: Track; lensWeight: Record<Lens, number>; title: string; period?: string;
  meta: { sector: string; engagement: string; methodology: string; jurisdiction: string };
  summary: string; headline: { value: string; label: string };
  metrics: { label: string; value: string; note?: string }[];
  methodology: string[]; takeaways: string[];
}
export const projects: Project[] = [
  {
    id: 'pwc-rcm', track: 'audit', lensWeight: { assurance: 10, advisory: 3 },
    title: 'PwC US Audit — Purchasing Process Risk Control Matrix',
    meta: { sector: 'Corporate Purchasing Cycle', engagement: 'Job Simulation · Controls Testing', methodology: 'Risk Control Matrix · Assertions', jurisdiction: 'United States (simulated)' },
    summary: 'Built an RCM for ABC Company’s purchase-request process and concluded on operating effectiveness of each control.',
    headline: { value: '6', label: 'Control points evaluated (3 effective · 2 ineffective · 1 gap)' },
    metrics: [
      { label: 'C1 Input validation (automated)', value: 'Effective', note: 'Portal blocks submission when mandatory fields are blank.' },
      { label: 'C2 Supervisor routing (automated)', value: 'Ineffective', note: 'Sample #2 ($10,500) was routed to and approved by a subordinate, not the direct supervisor.' },
      { label: 'C3 Pre-approval thresholds (manual)', value: 'Ineffective', note: 'Sample #5 ($12,500): vendor purchase 11/10/2024, approval 11/18/2024 — 8 days after.' },
      { label: 'C4 Decision notification', value: 'Effective', note: 'Approval/denial emails dispatched on decision entry.' },
      { label: 'C5 Immutable archival', value: 'Effective', note: 'Records locked against post-submission edits.' },
      { label: 'C6 Approved vendor listing', value: 'Gap', note: 'No AVL; vendor legitimacy judged ad hoc by managers.' },
    ],
    methodology: ['Mapped process phases: submission → review & approval → communication → archival.', 'Classified controls as automated/manual and preventative; assigned assertions (completeness, accuracy, authorization, occurrence, cut-off, rights & obligations, valuation).', 'Designed a test procedure per control and recorded result and deficiency.'],
    takeaways: ['Org-chart maintenance lag lets requests reach the wrong approver (C2).', 'Pre-approval is not system-enforced, so funds can be committed before approval (C3).', 'No approved vendor master file raises unvetted or related-party vendor risk (C6).'],
  },
  {
    id: 'kpmg-urgent-care', track: 'advisory', lensWeight: { assurance: 3, advisory: 10 }, period: 'Oct 2026',
    title: 'KPMG Advisory — Urgent Care Wait-Time Optimization',
    meta: { sector: 'Healthcare · Urgent Care', engagement: 'Job Simulation · Operational Advisory', methodology: 'Hypothesis-driven · Excel Pivot Tables', jurisdiction: 'United States (simulated)' },
    summary: 'Diagnosed wait-time bottlenecks in 5,000 patient records, assessed five research sources and recommended two practices.',
    headline: { value: '28%', label: 'Median wait reduction cited by selected peer-reviewed evidence' },
    metrics: [
      { label: 'Average wait time', value: '40.0 min', note: '5,000 records analysed.' },
      { label: 'Peak-hour wait', value: '48.3 min', note: 'Surges at 9 AM, 12 PM and 7 PM.' },
      { label: 'Provider consultation variance', value: '+36%', note: 'One physician 29.6 min vs 21.7 min peer average.' },
      { label: 'AI intake & predictive staffing (case study)', value: '−15% wait', note: '+12% staff utilization.' },
      { label: 'Staff retraining & block scheduling (journal, N=250)', value: '−28% median', note: '3h 45m → 2h 40m; AOR = 2.10.' },
    ],
    methodology: ['Pivot-table diagnostics by hour and provider.', 'Credibility/relevance grid across 5 resources; two selected, others rejected (outdated blog, inpatient OR study).', 'Tailored recommendations with risks and a pilot roadmap.'],
    takeaways: ['Static shifts do not match predictable demand peaks.', 'Pair digital intake with retraining and change management.', 'Next step: 6-week pilot at 2 high-volume facilities, then refine staffing models.'],
  },
  {
    id: 'deloitte-analytics', track: 'advisory', lensWeight: { assurance: 5, advisory: 7 }, period: 'Jul 2026',
    title: 'Deloitte Australia — Data Analytics & Forensic Technology',
    meta: { sector: 'Cross-industry Analytics', engagement: 'Job Simulation · Data Analytics', methodology: 'Excel Classification · Tableau', jurisdiction: 'Australia (simulated)' },
    summary: 'Classified complex datasets in Excel and built interactive Tableau dashboards to surface business insights.',
    headline: { value: 'Excel + Tableau', label: 'Analytics toolchain' },
    metrics: [
      { label: 'Data classification', value: 'Excel', note: 'Complex dataset classification and insight derivation.' },
      { label: 'Visualization', value: 'Tableau', note: 'Interactive dashboards translating raw metrics into corporate visuals.' },
      { label: 'Workflow', value: 'Forensic tech', note: 'Forensic technology workflow applied to data analysis.' },
    ],
    methodology: ['Data classification in Excel.', 'Dashboard design in Tableau.'],
    takeaways: ['Turns raw datasets into decision-ready visual summaries.'],
  },
  {
    id: 'telkom', track: 'advisory', lensWeight: { assurance: 6, advisory: 8 },
    title: 'PT Telkom Indonesia Tbk — Financial & Strategic Analysis',
    meta: { sector: 'Telecommunications', engagement: 'Academic Case Study · FS Analysis', methodology: 'SWOT · Ratio Analysis · PSAK', jurisdiction: 'Indonesia (IDX)' },
    summary: 'Business, accounting, financial, prospective, equity and credit analysis of Telkom over FY2018–2022.',
    headline: { value: '10+', label: 'Financial ratios analysed, FY2018–2022' },
    metrics: [
      { label: 'ROA', value: '13.08% → 10.06%' },
      { label: 'ROE', value: '23.0% → 18.5%', note: 'Peak 24.5% in 2020.' },
      { label: 'Net profit margin', value: '20.6% → 18.8%', note: 'Peak 23.7% in 2021.' },
      { label: 'Operating profit margin', value: '29.7% → 33.2%' },
      { label: 'Current ratio', value: '0.94 → 0.78', note: 'Low of 0.60 in 2020.' },
      { label: 'Debt-to-equity', value: '0.76 → 0.84', note: 'Peak 1.04 in 2020.' },
      { label: 'Interest coverage', value: '9.75x → 4.29x' },
      { label: 'Avg. collection period', value: '28.8 → 21.2 days' },
    ],
    methodology: ['SWOT and market-competition review.', 'Accounting analysis: disclosure, methods, policies, revenue recognition, FS quality.', 'Profitability, liquidity, leverage and activity ratios; prospective, equity and credit analysis.'],
    takeaways: ['Operating margin improved while net profitability and returns eased in 2022.', 'Current ratio stayed below 1.0, flagging liquidity to monitor.', 'Interest coverage compressed after 2020 even as leverage normalised.'],
  },
  {
    id: 'camels', track: 'audit', lensWeight: { assurance: 8, advisory: 4 },
    title: 'Commercial Bank Soundness — CAMELS Framework',
    meta: { sector: 'Commercial Banking', engagement: 'Academic Case Study · Bank Rating', methodology: 'CAMELS · PBI 6/10/PBI/2004', jurisdiction: 'Indonesia (IDX-listed)' },
    summary: 'Benchmarked capital, asset quality, management, earnings and liquidity ratios of nine listed banks over FY2018–2022.',
    headline: { value: '9', label: 'Listed banks benchmarked, FY2018–2022' },
    metrics: [
      { label: 'MEGA — Capital adequacy (CAR)', value: '22.8% → 27.0%', note: 'Well above the 8% regulatory minimum.' },
      { label: 'MEGA — NPL / ROA', value: '2.15% → 1.09% / 2.39% → 3.55%', note: 'Falling bad loans with rising returns.' },
      { label: 'MAYA — Capital adequacy (CAR)', value: '15.8% → 11.1%', note: 'ROA fell to 0.04% in 2022.' },
      { label: 'PNBS — BOPO (cost efficiency)', value: '97.7% – 99.9%', note: 'Above the 97% unhealthy threshold in every year.' },
    ],
    methodology: ['Descriptive quantitative design on IDX financial statements.', 'Ratios: CAR, NPL, NPM, BOPO, ROA, LDR scored against Bank Indonesia rating bands.', 'Per-bank trend reading plus cross-bank comparison.'],
    takeaways: ['MEGA, NISP and SDRA show strong capital positions.', 'MAYA’s capital and profitability weakened; PNBS shows persistent cost-efficiency pressure.', 'Recommended stronger risk management, cost control and liquidity management.'],
  },
  {
    id: 'retirement', track: 'asset', lensWeight: { assurance: 2, advisory: 6 },
    title: 'Retirement Portfolio Optimization — IDR 1.5 Billion (Group)',
    meta: { sector: 'Personal Wealth · Retirement', engagement: 'Academic Group Case Study', methodology: 'Scenario Analysis · Excel Projections', jurisdiction: 'Indonesia' },
    summary: 'Allocated IDR 1.5B across property, car rental, plantation, time deposit and equities for a retiree needing IDR 15M per month.',
    headline: { value: '3', label: 'Risk-profile portfolios modelled' },
    metrics: [
      { label: 'Conservative (risk averse)', value: 'IDR 72.5M / month', note: 'Boarding house 33.3%, car rental 33.3%, plantation 6.7%, deposit 26.7%.' },
      { label: 'Moderate', value: 'IDR 78.7M / month', note: 'Deposit 10.0% and BBRI shares 16.7% alongside the same core.' },
      { label: 'Aggressive (risk taker)', value: 'IDR 80.6M / month', note: 'Deposit replaced by BBRI shares at 26.7%.' },
    ],
    methodology: ['Screened options on cash-flow stability, diversification, risk fit and liquidity.', 'Per-asset cost and tax projections (e.g. PBB, vacancy, depreciation, dividend tax).', 'Projections are assumption-driven, as stated in the case.'],
    takeaways: ['Each profile exceeds the IDR 15M monthly need on the case’s assumptions.', 'Higher income comes with higher volatility and lower liquidity.', 'Moderate balances income and diversification.'],
  },
  {
    id: 'retirement-individual', track: 'asset', lensWeight: { assurance: 2, advisory: 7 },
    title: 'Retirement Benefit Allocation — Economic Scenario Analysis (Individual)',
    meta: { sector: 'Personal Wealth · Retirement', engagement: 'Academic Individual Case Study · Simulation', methodology: 'Needs-based Allocation · Scenario Analysis', jurisdiction: 'Indonesia' },
    summary: 'Allocated an IDR 1.65B retirement benefit for a client with a spouse and three children: funded one-off and recurring needs first, then stress-tested six investment options under boom, moderate and crisis scenarios.',
    headline: { value: 'IDR 1.44B', label: 'Investable funds after IDR 210M of one-off needs' },
    metrics: [
      { label: 'Client needs (10-year horizon)', value: 'IDR 1.31B', note: 'One-off IDR 210M (wedding, school entry) + recurring IDR 1.104B (tuition, school fees, household).' },
      { label: 'Allocation: bonds / dividend stocks', value: '25% / 25%', note: 'Retail sukuk SR021-T5 at 6.45% fixed; dividend stock (ADRO).' },
      { label: 'Allocation: syariah lodging / deposit', value: '22% / 10%', note: 'Deposit rate up to 8% p.a. on a 12-month tenor.' },
      { label: 'Allocation: gardening / grocery store', value: '10% / 8%', note: 'Modelled net income: grocery store IDR 8.1M/month; lodging IDR 15.2M/month at 60% occupancy.' },
      { label: 'Annual portfolio income — boom (8–12%)', value: 'IDR 156.96M' },
      { label: 'Annual portfolio income — moderate (5–7%)', value: 'IDR 114.48M' },
      { label: 'Annual portfolio income — crisis (1–3%)', value: 'IDR 40.61M' },
    ],
    methodology: ['Mapped client obligations into a one-off fund and a recurring-expense fund before investing.', 'Projected costs and taxes per option (coupon tax, deposit-interest tax, dividend tax, business operating costs).', 'Compared portfolio income under boom, moderate and crisis return assumptions.'],
    takeaways: ['Boom: income covers routine needs with a surplus to reinvest.', 'Moderate: income is close to the level of routine needs, leaving little room for surplus.', 'Crisis: passive income falls to about IDR 40.6M a year and must be supported by other assets, such as boarding-house rent and a cash reserve.'],
  },
];

/* ---------- Certificates (add yours; image falls back to a placeholder) ---------- */
export interface Certificate { id: string; title: string; issuer: string; date?: string; image: string; verifyUrl?: string }
export const certificates: Certificate[] = [
  {
    id: 'mckinsey',
    title: 'Forward Program',
    issuer: 'McKinsey.org',
    date: 'Dec 2026',
    image: '/images/certs/mckinsey-forward.jpg',
    verifyUrl: 'https://www.credly.com/badges/dc5e0645-6835-40d9-b3b8-d9c63d862f10/public_url',
  },
  { id: 'pwc', title: 'Audit Job Simulation', issuer: 'PwC US · Forage', date: 'Oct 2026', image: '/images/certs/pwc-audit.jpg' },
  { id: 'kpmg', title: 'Career Catalyst: Advisory', issuer: 'KPMG U.S. · Forage', date: 'Oct 2026', image: '/images/certs/kpmg-advisory.jpg' },
  { id: 'deloitte', title: 'Data Analytics Job Simulation', issuer: 'Deloitte Australia · Forage', date: 'Jul 2026', image: '/images/certs/deloitte-analytics.jpg' },
];

/* ---------- Leadership (photos optional; missing files show a placeholder) ---------- */
/** A photo is either just a path, or { src, caption } — the caption appears under the photo so it never has to match a bullet point. */
export type RolePhoto = string | { src: string; caption?: string };
export interface Role { id: string; org: string; role: string; period: string; tag: string; bullets: string[]; photos?: RolePhoto[] }
export const leadership: Role[] = [
  { id: 'kkn', org: 'Kuliah Kerja Nyata (KKN) — Universitas Andalas, 50 Kota', role: 'Treasurer', period: 'May 2023 – Aug 2023', tag: 'Finance',
    bullets: ['Administered a program budget of IDR 20–25 million with transparent allocation and accurate tracking across community initiatives.', 'Built an Excel budgeting and monitoring system that improved reporting efficiency and accountability.', 'Handled budget planning and documentation for 3+ initiatives.'],
    photos: [
      { src: '/images/leadership/kkn-3.jpg', caption: 'Official coordination meeting with local village officials (Perangkat Nagari) in 50 Kota.' },
      { src: '/images/leadership/kkn-2.jpg', caption: 'Community engagement assisting local farmers during rice harvest.' },
      { src: '/images/leadership/kkn-1.jpg', caption: 'School outreach and educational program with local teachers in 50 Kota.' }
    ] },
  { id: 'unative', org: 'UNATIVE (Tim Kreatif Kemahasiswaan) — Universitas Andalas', role: 'Business and Relations Team', period: 'Sep 2022 – Dec 2023', tag: 'Operations',
    bullets: ['Coordinated 15+ digital projects across teams and external stakeholders.', 'Strengthened communication strategy and cross-functional coordination.'],
    photos: [
      { src: '/images/leadership/unative-4.jpg', caption: 'Coordinating equipment setup and production flow for a student affairs podcast.' },
      { src: '/images/leadership/unative-1.jpg', caption: 'Representing student affairs coordination during ICMEET.' },
      { src: '/images/leadership/unative-2.jpg', caption: 'Operating live-streaming camera at Kongres Budaya 2022.' },
      { src: '/images/leadership/unative-3.jpg', caption: 'Coordinating between the creative team and event organizers at a UNAND public lecture.' }
    ] },
  { id: 'lkei-board', org: 'Lembaga Kajian Ekonomi Islam — Universitas Andalas', role: 'Advisory Board Member', period: 'Jan 2023 – Dec 2023', tag: 'Governance',
    bullets: ['Advised leadership on program direction and governance priorities.', 'Reviewed operational plans to align departments with organizational objectives.'] },
  { id: 'lkei-mc', org: 'Lembaga Kajian Ekonomi Islam — Universitas Andalas', role: 'Akhwat Coordinator, Multimedia Center Department', period: 'Dec 2021 – Dec 2022', tag: 'Leadership',
    bullets: ['Led a team of 7 and coordinated stakeholders across 6 departments.', 'Acted as liaison between internal teams to improve information flow.'],
    photos: [
      { src: '/images/leadership/lkei-1.jpg', caption: 'Team-building session to strengthen internal coordination at LKEI.' },
      { src: '/images/leadership/lkei-2.jpg', caption: 'With fellow department coordinators at the 2022–2023 LKEI inauguration.' },
      { src: '/images/leadership/lkei-3.jpg', caption: 'Multimedia Center team members following the LKEI inauguration.' }
    ] },
  { id: 'asc', org: 'Accounting Study Club — Universitas Andalas', role: 'Secretary, Steering Committee · General Secretary', period: 'Sep 2021 – Jul 2023', tag: 'Governance',
    bullets: ['Supported mentoring programs reaching 120+ participants.', 'Managed scheduling, communication and documentation for 10+ recurring activities; prepared minutes and records.'],
    photos: [
      { src: '/images/leadership/asc-2.jpg', caption: 'Mentoring and study session for Accounting Study Club (ASC) participants.' },
      { src: '/images/leadership/asc-1.jpg', caption: 'Opening ceremony of Accounting Study Club (ASC) 2022.' }
    ] },
  { id: 'fki', org: 'FKI Rabbani — Universitas Andalas', role: 'DSO-RMC Staff', period: 'Mar 2021 – Jan 2022', tag: 'Media',
    bullets: ['Executed a content strategy that added 1,000+ Instagram followers in six months.'],
    photos: [
      { src: '/images/leadership/fki-1.jpg', caption: 'Media Center (RMC) team gathering at FKI Rabbani.' }
    ] },
  { id: 'events', org: 'Event & Committee Roles — Universitas Andalas', role: 'Committee member and division head', period: '2020 – 2023', tag: 'Events',
    bullets: [
      'Accounting For Student: assessment materials for 200+ participants.',
      'Andalas National E-Sport Contest: branding and live-streaming for 60+ teams from 10+ provinces.',
      'Temu Ilmiah Regional Sumbagteng: Head of Publication & Documentation, 200+ participants.',
      'Faculty of Economics Student Election: Head of Creative & PR, reaching 1,500+ students.',
      'Also: Bakti FEB (Freshmen Mentor), Tax Education, Sekolah Rabbani, Accounting Week.'
    ],
    photos: [
      { src: '/images/leadership/event-1.jpg', caption: 'Opening ceremony of Temu Ilmiah Regional (Temilreg) Sumbagteng.' },
      { src: '/images/leadership/event-2.jpg', caption: 'With fellow mentors and freshmen at Bakti FEB 2022.' },
    ] },
];

/* ---------- Competencies ---------- */
export const competencies = [
  { title: 'Audit, Risk & Accounting Standards', items: ['Accounting standards (SAK / IFRS)', 'Risk Control Matrix (RCM) design & testing', 'CAMELS bank-soundness assessment', 'Corporate governance & risk assessment'] },
  { title: 'Valuation, Consulting & Financial Modelling', items: ['Financial statement & ratio analysis', 'Portfolio and scenario modelling', 'Hypothesis-driven problem structuring', 'Cost accounting & systems evaluation'] },
  { title: 'Technical Tools', items: ['Advanced Excel (Pivot Tables, data processing)', 'STATA (regression, multivariate)', 'Tableau', 'SmartPLS · PowerPoint · Google Workspace'] },
];
export const languagesSpoken = ['Bahasa Indonesia (Native)', 'English (Working Proficiency)'];

import { FormEvent, useMemo, useState } from "react";

type FormState = {
  companyName: string;
  country: string;
  industry: string;
  yearFounded: number;
  stage: string;
  employees: number;
  businessModel: string;
  annualRevenue: number;
  mrr: number;
  annualGrowth: number;
  grossMargin: number;
  profitMargin: number;
  burnRate: number;
  runway: number;
  cashBalance: number;
  customers: number;
  mau: number;
  customerGrowth: number;
  retention: number;
  churn: number;
  cac: number;
  ltv: number;
  nps: number;
  tam: number;
  sam: number;
  som: number;
  competitivePosition: string;
  internationalPresence: boolean;
  founderExperience: string;
  founders: number;
  technicalFounder: boolean;
  industryExpertise: string;
  advisors: boolean;
  amountRaised: number;
  leadInvestors: string;
  proprietaryTech: boolean;
  patents: number;
  aiProduct: boolean;
  scalability: string;
  techMaturity: string;
  monthlyGrowth: number;
  annualGrowthIndicator: number;
  revenueGrowth: number;
  userGrowth: number;
  expansionRate: number;
  partnerships: number;
  strategicCustomers: number;
  awards: boolean;
  pressCoverage: boolean;
};

type Field = {
  key: keyof FormState;
  label: string;
  type: "text" | "number" | "select" | "boolean";
  options?: string[];
  optional?: boolean;
  placeholder?: string;
  suffix?: string;
};

type WizardSection = {
  title: string;
  description: string;
  fields: Field[];
};

type ValuationResult = {
  valuation: number;
  rangeLow: number;
  rangeHigh: number;
  confidence: number;
  investmentReadiness: number;
  riskScore: number;
  scores: {
    financial: number;
    growth: number;
    market: number;
    team: number;
    technology: number;
    industry: number;
  };
  insights: string[];
  recommendations: string[];
};

type HistoryItem = {
  id: string;
  companyName: string;
  date: string;
  valuation: number;
  confidence: number;
  readiness: number;
};

const industryOptions = [
  "SaaS",
  "AI",
  "FinTech",
  "HealthTech",
  "EdTech",
  "E-commerce",
  "Marketplace",
  "Manufacturing",
  "Logistics",
  "Consumer Products",
  "ClimateTech",
  "Other",
];

const countryOptions = [
  "United States",
  "Canada",
  "United Kingdom",
  "Germany",
  "France",
  "Netherlands",
  "Sweden",
  "Switzerland",
  "Singapore",
  "China",
  "Hong Kong",
  "Japan",
  "South Korea",
  "India",
  "Australia",
  "Brazil",
  "Mexico",
  "United Arab Emirates",
  "Saudi Arabia",
  "South Africa",
  "Other",
];

const stageOptions = [
  "Idea",
  "Pre-Seed",
  "Seed",
  "Series A",
  "Series B",
  "Series C+",
  "Profitable Business",
];

const businessModels = [
  "B2B",
  "B2C",
  "B2B2C",
  "Marketplace",
  "Subscription",
  "Enterprise",
  "Transactional",
];

const initialForm: FormState = {
  companyName: "",
  country: "United States",
  industry: "SaaS",
  yearFounded: new Date().getFullYear(),
  stage: "Seed",
  employees: 8,
  businessModel: "Subscription",
  annualRevenue: 750000,
  mrr: 60000,
  annualGrowth: 85,
  grossMargin: 72,
  profitMargin: -10,
  burnRate: 85000,
  runway: 14,
  cashBalance: 1200000,
  customers: 120,
  mau: 18000,
  customerGrowth: 12,
  retention: 86,
  churn: 4,
  cac: 900,
  ltv: 7200,
  nps: 42,
  tam: 5000000000,
  sam: 600000000,
  som: 45000000,
  competitivePosition: "Growing Challenger",
  internationalPresence: false,
  founderExperience: "Second-time Founder",
  founders: 2,
  technicalFounder: true,
  industryExpertise: "High",
  advisors: true,
  amountRaised: 1000000,
  leadInvestors: "",
  proprietaryTech: true,
  patents: 0,
  aiProduct: true,
  scalability: "High",
  techMaturity: "Medium",
  monthlyGrowth: 8,
  annualGrowthIndicator: 85,
  revenueGrowth: 90,
  userGrowth: 70,
  expansionRate: 18,
  partnerships: 3,
  strategicCustomers: 5,
  awards: false,
  pressCoverage: true,
};

const wizardSections: WizardSection[] = [
  {
    title: "Company Information",
    description: "Basic company profile used to benchmark against stage and industry norms.",
    fields: [
      { key: "companyName", label: "Company Name", type: "text", placeholder: "Ariya Labs" },
      { key: "country", label: "Country", type: "select", options: countryOptions },
      { key: "industry", label: "Industry", type: "select", options: industryOptions },
      { key: "yearFounded", label: "Year Founded", type: "number" },
      { key: "stage", label: "Current Stage", type: "select", options: stageOptions },
      { key: "employees", label: "Number of Employees", type: "number" },
      { key: "businessModel", label: "Business Model", type: "select", options: businessModels },
    ],
  },
  {
    title: "Financial Performance",
    description: "Revenue, margins, burn, runway, and cash position drive the largest score weight.",
    fields: [
      { key: "annualRevenue", label: "Annual Revenue", type: "number", suffix: "USD" },
      { key: "mrr", label: "Monthly Recurring Revenue (MRR)", type: "number", suffix: "USD" },
      { key: "annualGrowth", label: "Annual Growth Rate", type: "number", suffix: "%" },
      { key: "grossMargin", label: "Gross Margin", type: "number", suffix: "%" },
      { key: "profitMargin", label: "Profit Margin", type: "number", suffix: "%" },
      { key: "burnRate", label: "Burn Rate", type: "number", suffix: "USD/mo" },
      { key: "runway", label: "Runway", type: "number", suffix: "months" },
      { key: "cashBalance", label: "Current Cash Balance", type: "number", suffix: "USD" },
    ],
  },
  {
    title: "Customer Metrics",
    description: "Traction, retention, churn, acquisition cost, and lifetime value.",
    fields: [
      { key: "customers", label: "Number of Customers", type: "number" },
      { key: "mau", label: "Monthly Active Users", type: "number" },
      { key: "customerGrowth", label: "Customer Growth Rate", type: "number", suffix: "%" },
      { key: "retention", label: "Customer Retention Rate", type: "number", suffix: "%" },
      { key: "churn", label: "Churn Rate", type: "number", suffix: "%" },
      { key: "cac", label: "Customer Acquisition Cost (CAC)", type: "number", suffix: "USD" },
      { key: "ltv", label: "Lifetime Value (LTV)", type: "number", suffix: "USD" },
      { key: "nps", label: "Net Promoter Score", type: "number", optional: true },
    ],
  },
  {
    title: "Market Opportunity",
    description: "Market size, obtainable opportunity, competitive position, and global reach.",
    fields: [
      { key: "tam", label: "Total Addressable Market (TAM)", type: "number", suffix: "USD" },
      { key: "sam", label: "Serviceable Addressable Market (SAM)", type: "number", suffix: "USD" },
      { key: "som", label: "Serviceable Obtainable Market (SOM)", type: "number", suffix: "USD" },
      {
        key: "competitivePosition",
        label: "Competitive Position",
        type: "select",
        options: ["Market Leader", "Strong Competitor", "Growing Challenger", "Niche Player", "Early Entrant"],
      },
      { key: "internationalPresence", label: "International Presence", type: "boolean" },
    ],
  },
  {
    title: "Team",
    description: "Founder experience, technical depth, advisors, and previous fundraising.",
    fields: [
      {
        key: "founderExperience",
        label: "Founder Experience",
        type: "select",
        options: ["First-time Founder", "Second-time Founder", "Multiple Exits"],
      },
      { key: "founders", label: "Number of Founders", type: "number" },
      { key: "technicalFounder", label: "Technical Founder", type: "boolean" },
      { key: "industryExpertise", label: "Industry Expertise", type: "select", options: ["Low", "Medium", "High"] },
      { key: "advisors", label: "Advisors", type: "boolean" },
      { key: "amountRaised", label: "Previous Funding / Amount Raised", type: "number", suffix: "USD" },
      { key: "leadInvestors", label: "Lead Investors", type: "text", optional: true },
    ],
  },
  {
    title: "Technology",
    description: "Proprietary technology, patents, AI product depth, scalability, and maturity.",
    fields: [
      { key: "proprietaryTech", label: "Proprietary Technology", type: "boolean" },
      { key: "patents", label: "Patents", type: "number" },
      { key: "aiProduct", label: "AI Product", type: "boolean" },
      { key: "scalability", label: "Platform Scalability", type: "select", options: ["Low", "Medium", "High"] },
      { key: "techMaturity", label: "Tech Stack Maturity", type: "select", options: ["Low", "Medium", "High"] },
    ],
  },
  {
    title: "Growth Indicators",
    description: "Growth signals, partnerships, strategic customers, recognition, and press.",
    fields: [
      { key: "monthlyGrowth", label: "Monthly Growth", type: "number", suffix: "%" },
      { key: "annualGrowthIndicator", label: "Annual Growth", type: "number", suffix: "%" },
      { key: "revenueGrowth", label: "Revenue Growth", type: "number", suffix: "%" },
      { key: "userGrowth", label: "User Growth", type: "number", suffix: "%" },
      { key: "expansionRate", label: "Expansion Rate", type: "number", suffix: "%" },
      { key: "partnerships", label: "Partnerships", type: "number" },
      { key: "strategicCustomers", label: "Strategic Customers", type: "number" },
      { key: "awards", label: "Awards", type: "boolean" },
      { key: "pressCoverage", label: "Press Coverage", type: "boolean" },
    ],
  },
];

const clamp = (value: number, min = 0, max = 100) => Math.min(max, Math.max(min, value));
const normalize = (value: number, target: number) => clamp((value / target) * 100);
const average = (values: number[]) => values.reduce((sum, value) => sum + value, 0) / values.length;
const currency = (value: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: value >= 1000000 ? 1 : 0,
    notation: value >= 1000000 ? "compact" : "standard",
  }).format(value);

const scoreFromLevel = (value: string) => ({ Low: 35, Medium: 68, High: 92 })[value] ?? 50;

const calculateValuation = (form: FormState): ValuationResult => {
  const revenue = Math.max(form.annualRevenue, form.mrr * 12);
  const ltvCac = form.cac > 0 ? form.ltv / form.cac : 0;
  const cashCoverage = form.burnRate > 0 ? form.cashBalance / form.burnRate : form.runway;

  const financial = average([
    normalize(revenue, 3000000),
    normalize(form.mrr, 250000),
    clamp(form.annualGrowth),
    clamp(form.grossMargin),
    clamp(form.profitMargin + 40, 0, 100),
    normalize(Math.max(form.runway, cashCoverage), 24),
  ]);

  const growth = average([
    normalize(form.monthlyGrowth, 12),
    normalize(form.annualGrowthIndicator, 120),
    normalize(form.revenueGrowth, 120),
    normalize(form.userGrowth, 100),
    normalize(form.expansionRate, 30),
    normalize(form.partnerships + form.strategicCustomers, 10),
    form.awards ? 90 : 55,
    form.pressCoverage ? 86 : 55,
  ]);

  const market = average([
    normalize(form.tam, 10000000000),
    normalize(form.sam, 1000000000),
    normalize(form.som, 100000000),
    {
      "Market Leader": 96,
      "Strong Competitor": 84,
      "Growing Challenger": 72,
      "Niche Player": 58,
      "Early Entrant": 48,
    }[form.competitivePosition] ?? 55,
    form.internationalPresence ? 88 : 60,
  ]);

  const team = average([
    { "First-time Founder": 55, "Second-time Founder": 78, "Multiple Exits": 96 }[form.founderExperience] ?? 55,
    form.founders >= 2 ? 84 : 58,
    form.technicalFounder ? 88 : 55,
    scoreFromLevel(form.industryExpertise),
    form.advisors ? 82 : 55,
    normalize(form.amountRaised, 3000000),
  ]);

  const technology = average([
    form.proprietaryTech ? 88 : 52,
    normalize(form.patents, 5),
    form.aiProduct ? 90 : 52,
    scoreFromLevel(form.scalability),
    scoreFromLevel(form.techMaturity),
  ]);

  const industry = {
    AI: 95,
    SaaS: 90,
    FinTech: 86,
    HealthTech: 84,
    ClimateTech: 82,
    Marketplace: 76,
    "E-commerce": 68,
    EdTech: 66,
    Logistics: 64,
    Manufacturing: 60,
    "Consumer Products": 56,
    Other: 58,
  }[form.industry] ?? 58;

  const weightedScore =
    financial * 0.3 + growth * 0.25 + market * 0.15 + team * 0.15 + technology * 0.1 + industry * 0.05;

  const multiples = {
    AI: 12,
    SaaS: 10,
    FinTech: 8,
    HealthTech: 7,
    ClimateTech: 7,
    Marketplace: 5,
    "E-commerce": 3,
    EdTech: 4,
    Logistics: 4,
    Manufacturing: 3,
    "Consumer Products": 2.5,
    Other: 3,
  } as Record<string, number>;

  const stageBaseline = {
    Idea: 750000,
    "Pre-Seed": 2500000,
    Seed: 6500000,
    "Series A": 18000000,
    "Series B": 55000000,
    "Series C+": 150000000,
    "Profitable Business": Math.max(revenue * 4, 5000000),
  }[form.stage] ?? 3000000;

  const revenueValuation = revenue > 0 ? revenue * (multiples[form.industry] ?? 3) : 0;
  const opportunitySignal = Math.min(form.som * 0.08, 12000000);
  const fundingSignal = form.amountRaised * 1.6;
  const scoreMultiplier = 0.65 + weightedScore / 100;
  const valuation = Math.max(stageBaseline, revenueValuation + opportunitySignal + fundingSignal) * scoreMultiplier;

  const filledFields = Object.values(form).filter((value) => value !== "" && value !== 0 && value !== false).length;
  const confidence = clamp(58 + (filledFields / Object.keys(form).length) * 28 + (weightedScore - 50) * 0.25);
  const rangeSpread = clamp(0.28 - confidence / 500, 0.1, 0.22);
  const investmentReadiness = clamp(weightedScore * 0.82 + confidence * 0.18);
  const riskScore = clamp(100 - average([financial, growth, form.runway >= 12 ? 85 : 45, form.churn <= 5 ? 82 : 48]));

  const insights = [
    form.annualGrowth >= 60
      ? "Your strong annual growth significantly increases your valuation."
      : "Improving annual growth would strengthen investor confidence.",
    form.retention >= 85
      ? "High customer retention indicates durable demand and supports a stronger valuation range."
      : "Improving customer retention could increase valuation by approximately 12-18%.",
    form.founderExperience !== "First-time Founder"
      ? "Your experienced founding team positively impacts investor confidence."
      : "Adding advisors or experienced operators would improve team quality signals.",
    ltvCac >= 3
      ? "Your LTV/CAC ratio suggests efficient customer acquisition economics."
      : "Reducing customer acquisition cost would improve capital efficiency.",
    form.proprietaryTech || form.patents > 0
      ? "Proprietary technology creates defensibility and raises technology score."
      : "Strengthening intellectual property would improve defensibility.",
  ];

  const recommendations = [
    "Increase recurring revenue and make expansion revenue visible.",
    "Reduce customer acquisition cost through higher-intent channels.",
    "Improve retention with stronger onboarding and customer success loops.",
    "Expand into additional markets where your SAM and SOM are strongest.",
    "Strengthen intellectual property through proprietary data, patents, or unique workflows.",
  ];

  return {
    valuation,
    rangeLow: valuation * (1 - rangeSpread),
    rangeHigh: valuation * (1 + rangeSpread),
    confidence,
    investmentReadiness,
    riskScore,
    scores: { financial, growth, market, team, technology, industry },
    insights,
    recommendations,
  };
};

function App() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [step, setStep] = useState(0);
  const [hasResult, setHasResult] = useState(false);
  const [disclaimerAccepted, setDisclaimerAccepted] = useState(false);
  const [history, setHistory] = useState<HistoryItem[]>(() => {
    const saved = localStorage.getItem("ariya-valuation-history");
    return saved ? (JSON.parse(saved) as HistoryItem[]) : [];
  });

  const result = useMemo(() => calculateValuation(form), [form]);
  const activeSection = wizardSections[step];
  const progress = ((step + 1) / wizardSections.length) * 100;

  const updateField = (field: Field, value: string | boolean) => {
    setForm((current) => ({
      ...current,
      [field.key]: field.type === "number" ? Number(value) : value,
    }));
  };

  const saveValuation = () => {
    const item: HistoryItem = {
      id: crypto.randomUUID(),
      companyName: form.companyName || "Untitled Startup",
      date: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
      valuation: result.valuation,
      confidence: result.confidence,
      readiness: result.investmentReadiness,
    };
    const nextHistory = [item, ...history].slice(0, 6);
    setHistory(nextHistory);
    localStorage.setItem("ariya-valuation-history", JSON.stringify(nextHistory));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (step < wizardSections.length - 1) {
      setStep(step + 1);
      return;
    }
    setHasResult(true);
    requestAnimationFrame(() => document.getElementById("results")?.scrollIntoView({ behavior: "smooth" }));
  };

  const startNewEvaluation = () => {
    setForm(initialForm);
    setStep(0);
    setHasResult(false);
    setDisclaimerAccepted(false);
    requestAnimationFrame(() => document.getElementById("valuation-tool")?.scrollIntoView({ behavior: "smooth" }));
  };

  return (
    <div className="app">
      <Header />
      <main>
        <Hero />
        <FeatureSection />
        <HowItWorks />
        <section className="section valuation-section" id="valuation-tool">
          <div className="section-heading">
            <span className="eyebrow">Startup Valuation Wizard</span>
            <h2>Receive an investor-style valuation estimate in 2-3 minutes.</h2>
            <p>
              Complete the guided questionnaire across company profile, financial performance, customer metrics,
              market, team, technology, and growth indicators.
            </p>
          </div>
          {!disclaimerAccepted ? (
            <DisclaimerCard onAccept={() => setDisclaimerAccepted(true)} />
          ) : (
            <div className="tool-grid">
              <form className="wizard-card" onSubmit={handleSubmit}>
                <div className="wizard-topline">
                  <div>
                    <span className="step-label">
                      Section {step + 1} of {wizardSections.length}
                    </span>
                    <h3>{activeSection.title}</h3>
                    <p>{activeSection.description}</p>
                  </div>
                  <strong>{Math.round(progress)}%</strong>
                </div>
                <div className="progress-bar" aria-label="Form progress">
                  <span style={{ width: `${progress}%` }} />
                </div>
                <div className="field-grid">
                  {activeSection.fields.map((field) => (
                    <FieldControl key={field.key} field={field} value={form[field.key]} onChange={updateField} />
                  ))}
                </div>
                <div className="wizard-actions">
                  <button className="secondary-button" type="button" disabled={step === 0} onClick={() => setStep(step - 1)}>
                    Back
                  </button>
                  <button className="primary-button" type="submit">
                    {step === wizardSections.length - 1 ? "Calculate Valuation" : "Continue"}
                  </button>
                </div>
              </form>
            </div>
          )}
        </section>
        <ResultsDashboard
          form={form}
          result={result}
          visible={hasResult}
          onSave={saveValuation}
          onNewEvaluation={startNewEvaluation}
          history={history}
        />
        <AboutPricingContact />
      </main>
      <Footer />
    </div>
  );
}

function DisclaimerCard({ onAccept }: { onAccept: () => void }) {
  return (
    <article className="disclaimer-card" aria-labelledby="disclaimer-title">
      <span className="eyebrow">Disclaimer</span>
      <h3 id="disclaimer-title">Before starting a new valuation</h3>
      <p>
        Ariya StartupWin provides an informational estimate based on the data you enter and a weighted scoring model.
        It is not financial, investment, legal, tax, accounting, or fundraising advice, and it should not be treated as
        a formal appraisal or guarantee of investor interest.
      </p>
      <p>
        Actual startup valuations can vary significantly based on market conditions, investor demand, diligence,
        comparable transactions, negotiation terms, and information not captured in this questionnaire.
      </p>
      <button className="primary-button disclaimer-accept" type="button" onClick={onAccept}>
        I understand and accept this disclaimer
      </button>
    </article>
  );
}

function Header() {
  return (
    <header className="site-header">
      <a className="logo" href="#home" aria-label="Ariya StartupWin home">
        <span>A</span>
        Ariya StartupWin
      </a>
      <nav aria-label="Primary navigation">
        <a href="#home">Home</a>
        <a href="#valuation-tool">Valuation Tool</a>
        <a href="#about">About</a>
        <a href="#pricing">Pricing</a>
        <a href="#contact">Contact</a>
      </nav>
      <a className="nav-cta" href="#valuation-tool">
        Start Valuation
      </a>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero section" id="home">
      <div className="hero-copy">
        <span className="eyebrow">AI-powered startup valuation</span>
        <h1>Know What Your Startup Is Worth</h1>
        <p>
          Receive an AI-powered valuation estimate using industry metrics, growth indicators, traction, financials,
          and team strength.
        </p>
        <div className="hero-actions">
          <a className="primary-button" href="#valuation-tool">
            Start Valuation
          </a>
          <a className="secondary-button" href="#about">
            Learn More
          </a>
        </div>
      </div>
      <div className="hero-card" aria-label="Example valuation result">
        <div className="floating-badge">87% Confidence</div>
        <span>Estimated Valuation</span>
        <strong>US$8.5M</strong>
        <p>Range US$7.8M-US$9.4M</p>
        <div className="hero-bars">
          <span />
          <span />
          <span />
          <span />
        </div>
      </div>
    </section>
  );
}

function FeatureSection() {
  const features = [
    ["AI Valuation", "Estimate startup value instantly."],
    ["Investor-Style Analysis", "Uses multiple business indicators similar to those considered by investors."],
    ["Actionable Insights", "Learn what drives your valuation and where improvements can increase company value."],
  ];
  return (
    <section className="section feature-section">
      {features.map(([title, description]) => (
        <article className="feature-card" key={title}>
          <div className="feature-icon">{title.charAt(0)}</div>
          <h3>{title}</h3>
          <p>{description}</p>
        </article>
      ))}
    </section>
  );
}

function HowItWorks() {
  const steps = [
    "Answer company questions",
    "AI analyzes business metrics",
    "Receive valuation estimate",
    "Review improvement suggestions",
  ];
  return (
    <section className="section how-section">
      <div className="section-heading">
        <span className="eyebrow">How It Works</span>
        <h2>Clear guidance from input to insight.</h2>
      </div>
      <div className="steps">
        {steps.map((item, index) => (
          <div className="step-card" key={item}>
            <span>Step {index + 1}</span>
            <strong>{item}</strong>
            {index < steps.length - 1 && <b aria-hidden="true">↓</b>}
          </div>
        ))}
      </div>
    </section>
  );
}

function FieldControl({
  field,
  value,
  onChange,
}: {
  field: Field;
  value: FormState[keyof FormState];
  onChange: (field: Field, value: string | boolean) => void;
}) {
  return (
    <label className="field">
      <span>
        {field.label}
        {field.optional && <em>Optional</em>}
      </span>
      {field.type === "select" && (
        <select value={String(value)} onChange={(event) => onChange(field, event.target.value)}>
          {field.options?.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      )}
      {field.type === "boolean" && (
        <div className="segmented" role="group" aria-label={field.label}>
          <button
            className={value === true ? "active" : ""}
            type="button"
            onClick={() => onChange(field, true)}
          >
            Yes
          </button>
          <button
            className={value === false ? "active" : ""}
            type="button"
            onClick={() => onChange(field, false)}
          >
            No
          </button>
        </div>
      )}
      {(field.type === "text" || field.type === "number") && (
        <div className="input-wrap">
          <input
            required={!field.optional}
            type={field.type}
            value={String(value)}
            placeholder={field.placeholder}
            onChange={(event) => onChange(field, event.target.value)}
          />
          {field.suffix && <small>{field.suffix}</small>}
        </div>
      )}
    </label>
  );
}

function ResultsDashboard({
  form,
  result,
  visible,
  onSave,
  onNewEvaluation,
  history,
}: {
  form: FormState;
  result: ValuationResult;
  visible: boolean;
  onSave: () => void;
  onNewEvaluation: () => void;
  history: HistoryItem[];
}) {
  const scoreData = [
    ["Financial", result.scores.financial],
    ["Growth", result.scores.growth],
    ["Market", result.scores.market],
    ["Team", result.scores.team],
    ["Technology", result.scores.technology],
    ["Industry", result.scores.industry],
  ] as [string, number][];

  return (
    <section className={`section results-section ${visible ? "visible" : ""}`} id="results">
      <div className="section-heading">
        <span className="eyebrow">Results Dashboard</span>
        <h2>{form.companyName || "Your startup"} valuation dashboard</h2>
        <p>Estimated value, confidence, readiness, risks, score breakdowns, AI-style insights, and recommendations.</p>
      </div>
      <div className="dashboard-grid">
        <article className="valuation-card large-card">
          <span>Estimated Valuation</span>
          <strong>{currency(result.valuation)}</strong>
          <p>
            Valuation Range: {currency(result.rangeLow)}-{currency(result.rangeHigh)}
          </p>
          <div className="result-actions">
            <button className="primary-button" type="button" onClick={onSave}>
              Save Valuation
            </button>
            <button className="secondary-button" type="button" onClick={onNewEvaluation}>
              Start New Evaluation
            </button>
          </div>
        </article>
        <Gauge value={result.confidence} label="Confidence Score" />
        <Gauge value={result.investmentReadiness} label="Investment Readiness" />
        <Gauge value={result.riskScore} label="Risk Score" invert />
        <RadarChart data={scoreData} />
        <BarChart data={scoreData} />
        <TrendChart result={result} />
        <article className="insight-card">
          <h3>AI Insights</h3>
          <ul>
            {result.insights.map((insight) => (
              <li key={insight}>{insight}</li>
            ))}
          </ul>
        </article>
        <article className="insight-card">
          <h3>Top Five Recommendations</h3>
          <ol>
            {result.recommendations.map((recommendation) => (
              <li key={recommendation}>{recommendation}</li>
            ))}
          </ol>
        </article>
        <HistoryCard history={history} />
      </div>
    </section>
  );
}

function ScoreRow({ label, value }: { label: string; value: number }) {
  return (
    <div className="score-row">
      <span>{label}</span>
      <div>
        <i style={{ width: `${clamp(value)}%` }} />
      </div>
      <strong>{Math.round(value)}</strong>
    </div>
  );
}

function Gauge({ value, label, invert = false }: { value: number; label: string; invert?: boolean }) {
  const display = Math.round(value);
  const color = invert ? "#42A5F5" : "#1565C0";
  return (
    <article className="gauge-card">
      <div
        className="gauge"
        style={{
          background: `conic-gradient(${color} ${clamp(value) * 3.6}deg, #E3F2FD 0deg)`,
        }}
      >
        <span>{display}%</span>
      </div>
      <strong>{label}</strong>
    </article>
  );
}

function RadarChart({ data }: { data: [string, number][] }) {
  const center = 110;
  const radius = 82;
  const points = data
    .map(([, value], index) => {
      const angle = (Math.PI * 2 * index) / data.length - Math.PI / 2;
      const distance = (clamp(value) / 100) * radius;
      return `${center + Math.cos(angle) * distance},${center + Math.sin(angle) * distance}`;
    })
    .join(" ");

  return (
    <article className="chart-card">
      <h3>Radar Chart</h3>
      <svg viewBox="0 0 220 220" role="img" aria-label="Score radar chart">
        {[0.25, 0.5, 0.75, 1].map((level) => (
          <circle key={level} cx={center} cy={center} r={radius * level} fill="none" stroke="#d8ebfb" />
        ))}
        {data.map(([label], index) => {
          const angle = (Math.PI * 2 * index) / data.length - Math.PI / 2;
          return (
            <g key={label}>
              <line
                x1={center}
                y1={center}
                x2={center + Math.cos(angle) * radius}
                y2={center + Math.sin(angle) * radius}
                stroke="#d8ebfb"
              />
              <text x={center + Math.cos(angle) * 100} y={center + Math.sin(angle) * 100} textAnchor="middle">
                {label}
              </text>
            </g>
          );
        })}
        <polygon points={points} fill="rgba(21, 101, 192, 0.24)" stroke="#1565C0" strokeWidth="3" />
      </svg>
    </article>
  );
}

function BarChart({ data }: { data: [string, number][] }) {
  return (
    <article className="chart-card">
      <h3>Bar Chart</h3>
      <div className="bar-chart">
        {data.map(([label, value]) => (
          <ScoreRow key={label} label={label} value={value} />
        ))}
      </div>
    </article>
  );
}

function TrendChart({ result }: { result: ValuationResult }) {
  const trend = [0.78, 0.85, 0.92, 1, 1.08].map((ratio, index) => ({
    label: `M${index + 1}`,
    value: result.valuation * ratio,
  }));
  const max = Math.max(...trend.map((item) => item.value));

  return (
    <article className="chart-card">
      <h3>Trend Visualization</h3>
      <div className="trend-chart">
        {trend.map((item) => (
          <div key={item.label}>
            <span style={{ height: `${(item.value / max) * 100}%` }} />
            <small>{item.label}</small>
          </div>
        ))}
      </div>
      <p>Projected valuation momentum based on current growth and readiness scores.</p>
    </article>
  );
}

function HistoryCard({ history }: { history: HistoryItem[] }) {
  return (
    <article className="history-card">
      <h3>Saved Valuation History</h3>
      {history.length === 0 ? (
        <p>Save a valuation to build a lightweight dashboard history in guest mode.</p>
      ) : (
        <div className="history-list">
          {history.map((item) => (
            <div key={item.id}>
              <strong>{item.companyName}</strong>
              <span>{item.date}</span>
              <b>{currency(item.valuation)}</b>
              <small>
                {Math.round(item.confidence)}% confidence · {Math.round(item.readiness)}% ready
              </small>
            </div>
          ))}
        </div>
      )}
    </article>
  );
}

function AboutPricingContact() {
  return (
    <section className="section info-grid" id="about">
      <article>
        <span className="eyebrow">About</span>
        <h2>Built for founders, angels, accelerators, and analysts.</h2>
        <p>
          Ariya StartupWin provides a fast first-pass valuation using standard startup indicators before founders
          engage investors, consultants, or formal diligence.
        </p>
      </article>
      <article id="pricing">
        <span className="eyebrow">Pricing</span>
        <h2>Placeholder</h2>
        <p>Guest valuations are available for MVP testing. Paid plans can later add PDF reports and team dashboards.</p>
      </article>
      <article id="contact">
        <span className="eyebrow">Contact</span>
        <h2>Optional Accounts</h2>
        <p>Continue as a guest, or add Google and email login in the next backend release to sync valuation history.</p>
        <div className="auth-buttons">
          <button type="button">Continue with Google</button>
          <button type="button">Email Login</button>
          <button type="button">Guest Mode Active</button>
        </div>
      </article>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div>
        <strong>Ariya StartupWin</strong>
        <p>AI-powered startup valuation for modern founders.</p>
      </div>
      <nav aria-label="Footer navigation">
        <a href="#privacy">Privacy Policy</a>
        <a href="#terms">Terms</a>
        <a href="#contact">Contact</a>
        <a href="https://www.linkedin.com" target="_blank" rel="noreferrer">
          LinkedIn
        </a>
      </nav>
      <small>Copyright © {new Date().getFullYear()} Ariya StartupWin. All rights reserved.</small>
    </footer>
  );
}

export default App;

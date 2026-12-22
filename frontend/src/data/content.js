import {
  ShieldCheck,
  Briefcase,
  Calculator,
  Layers,
  PieChart,
  FileSpreadsheet,
  Eye,
  Boxes,
  MoveRight,
  Pentagon,
  Network,
  AudioWaveform,
  BookOpen,
  Users,
  ListChecks,
} from "lucide-react";

export const SITE = {
  name: "Finshaala",
  tagline: "School of Finance",
  email: "finshaala.queries@gmail.com",
  phone: "+91 99103 75824",
  location: "100% Online — Worldwide",
};

export const NAV_LINKS = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Courses", path: "/courses" },
  // { label: "Membership", path: "/membership" },
  { label: "Services", path: "/services" },
  { label: "Blog", path: "/blog" },
  { label: "Contact", path: "/contact" },
];

const u = (id, w = 900) =>
  `https://images.unsplash.com/photo-${id}?q=80&w=${w}&auto=format&fit=crop`;

export const IMAGES = {
  hero: u("1524178232363-1fb2b075b655", 1800),
  classroom: u("1524178232363-1fb2b075b655", 1000),
  videoCall: u("1588196749597-9ff075ee6b5b", 800),
  challenge: u("1707157284454-553ef0a4ed0d", 1000),
  tradingChart: u("1590283603385-17ffb3a7f29f", 1200),
  marketWall: u("1554469384-e58fac16e23a", 1400),
  boardroom: u("1573166364839-1bfe9196c23e", 1000),
  teamMeeting: u("1758518731706-be5d5230e5a5", 1200),
  students: u("1758270705518-b61b40527e76", 900),
  studyLaptop: u("1523240795612-9a054b0db644", 900),
  docs: u("1642043175009-5997b3a078d8", 800),
  calculator: u("1709880945165-d2208c6ad2ec", 800),
  towerTwo: u("1462396240927-52058a6a84ec", 900),
  avatars: [
    u("1494790108377-be9c29b29330", 96),
    u("1600878459138-e1123b37cb30", 96),
    u("1573497019940-1c28c88b4f3e", 96),
    u("1652471943570-f3590a4e52ed", 96),
  ],
  alokPortraitPlaceholder: u("1600878459138-e1123b37cb30", 800),
  teamPortraitPlaceholders: [
    u("1652471943570-f3590a4e52ed", 700),
    u("1600878459138-e1123b37cb30", 700),
    u("1573497019940-1c28c88b4f3e", 700),
    u("1699899657680-421c2c2d5064", 700),
  ],
};

export const PARTNERS = [
  { name: "vision", Icon: Eye },
  { name: "Sitemark", Icon: Boxes },
  { name: "Nextmove", Icon: MoveRight },
  { name: "Penta", Icon: Pentagon },
  { name: "AI.Network", Icon: Network },
  { name: "waveless", Icon: AudioWaveform },
];

export const CATEGORIES = [
  {
    title: "Financial Risk Management",
    Icon: ShieldCheck,
    desc: "Market, credit and operational risk — the core of the FRM curriculum, taught from first principles.",
  },
  {
    title: "Corporate Finance",
    Icon: Briefcase,
    desc: "Capital budgeting, capital structure and dividend policy — how companies make decisions that create value.",
  },
  {
    title: "Valuation & Modeling",
    Icon: Calculator,
    desc: "DCF, comparables and three-statement models built step by step in Excel, the way analysts actually work.",
  },
  {
    title: "Derivatives & Hedging",
    Icon: Layers,
    desc: "Forwards, futures, options and swaps — pricing them, and using them to manage exposure.",
  },
  {
    title: "Portfolio Management",
    Icon: PieChart,
    desc: "Asset allocation, diversification and modern portfolio theory applied to real investment mandates.",
  },
  {
    title: "Financial Reporting",
    Icon: FileSpreadsheet,
    desc: "IFRS and US GAAP essentials, and how to read the story hidden inside the three statements.",
  },
];

export const STATS = [
  { value: 120, suffix: "+", label: "Video Lessons", Icon: BookOpen },
  { value: 50, suffix: "M+", label: "Video Views", Icon: Eye },
  { value: 535, suffix: "K+", label: "Learners Worldwide", Icon: Users },
  { value: 2, suffix: "K+", label: "Practice Questions", Icon: ListChecks },
];

export const COURSES = [
  {
    id: "advanced-derivatives",
    aliases: ["risk-management-derivatives"],
    navTitle: "Advanced Derivatives",
    title: "Advanced Derivatives",
    subtitle: "Trading & Analytics Program",
    category: "Derivatives & trading",
    level: "Advanced curriculum",
    image: IMAGES.tradingChart,
    imageAlt: "A live financial chart used to study derivatives and trading",
    desc: "Build a rigorous understanding of derivatives by connecting core concepts with pricing, trading decisions, quantitative analysis, and risk management in real market contexts.",
    facts: [
      "Three progressive learning stages",
      "Advanced, master's-level curriculum",
      "Theory connected with market application",
    ],
    whatYouLearn: [
      "Explain how major derivative instruments and markets work",
      "Choose and apply appropriate frameworks to analyze derivative prices",
      "Compare trading strategies across different market conditions",
      "Use quantitative methods and models to interpret market data",
      "Build a stronger foundation for work in trading, risk, or analytics",
      "Prepare for further professional study in derivatives and risk",
    ],
    modules: [
      {
        name: "Foundations",
        items: ["Introduction to derivatives", "Financial instruments", "Market mechanics"],
      },
      {
        name: "Core Practice",
        items: ["Derivative pricing", "Risk management", "Trading strategies"],
      },
      {
        name: "Advanced Analytics",
        items: ["Quantitative methods", "Market analytics", "Applied modeling"],
      },
    ],
    audience: [
      "Finance learners ready to move beyond introductory concepts",
      "Aspiring derivatives traders and risk professionals",
      "Practitioners looking to strengthen their analytical toolkit",
    ],
  },
  {
    id: "frm",
    aliases: ["frm-part-i-foundations"],
    navTitle: "FRM",
    title: "Financial Risk Manager (FRM®)",
    subtitle: "Risk management certification preparation",
    category: "Risk management",
    level: "Part I + Part II",
    image: IMAGES.classroom,
    imageAlt: "Finance students following a risk management lesson",
    desc: "Prepare for the two-part FRM exam with a structured study path through quantitative analysis, financial markets, valuation models, and practical risk management.",
    facts: [
      "Two computer-based exams",
      "100 questions in Part I and 80 in Part II",
      "Four hours for each exam",
      "Two years of relevant full-time work experience for certification",
    ],
    highlights: [
      "Online classes focused on applying the exam concepts",
      "Class recordings, practice questions, and self-tests for review",
      "Kaplan Schweser study materials",
      "Industry sessions, progress check-ins, and a doubt-solving forum",
    ],
    whatYouLearn: [
      "Apply quantitative tools used to measure financial risk",
      "Understand financial markets, products, and valuation models",
      "Assess market, credit, operational, and liquidity risks",
      "Build a structured study plan for both FRM exam parts",
    ],
    modules: [
      {
        name: "FRM Part I",
        items: [
          "Foundations of Risk Management — 20%",
          "Quantitative Analysis — 20%",
          "Financial Markets and Products — 30%",
          "Valuation and Risk Models — 30%",
        ],
      },
      {
        name: "FRM Part II",
        items: [
          "Market Risk Measurement and Management — 20%",
          "Credit Risk Measurement and Management — 20%",
          "Operational Risk and Resiliency — 20%",
          "Liquidity and Treasury Risk Measurement and Management — 15%",
          "Risk Management and Investment Management — 15%",
          "Current Issues in Financial Markets — 10%",
        ],
      },
      {
        name: "Certification Path",
        items: [
          "Pass the FRM Part I exam",
          "Pass the FRM Part II exam",
          "Complete the required professional work experience",
        ],
      },
    ],
    audience: [
      "Students and graduates interested in financial risk",
      "Banking, investment, and risk professionals",
      "Candidates preparing for the FRM Part I or Part II exam",
    ],
    note: "There is no minimum academic eligibility to sit the Part I exam. GARP sets the exam and certification requirements.",
  },
  {
    id: "cfa",
    navTitle: "CFA",
    title: "CFA Program",
    subtitle: "Chartered Financial Analyst® curriculum",
    category: "Investment analysis",
    level: "Professional investment curriculum",
    image: IMAGES.teamMeeting,
    imageAlt: "Investment professionals discussing portfolio decisions",
    desc: "Develop a broad foundation in investment analysis and portfolio management, covering the ethical standards, financial tools, and asset classes used across the investment industry.",
    facts: [
      "Ten core curriculum topic areas",
      "Investment analysis and portfolio management",
      "Study path spanning ethics, markets, and valuation",
    ],
    whatYouLearn: [
      "Apply ethical and professional standards to investment decisions",
      "Interpret economic, quantitative, and financial statement information",
      "Analyze equity, fixed income, derivatives, and alternative investments",
      "Connect security analysis with portfolio and wealth planning",
    ],
    modules: [
      {
        name: "Ethics and Analytical Foundations",
        items: ["Ethical and Professional Standards", "Quantitative Methods", "Economics"],
      },
      {
        name: "Company and Financial Analysis",
        items: ["Financial Statement Analysis", "Corporate Issuers"],
      },
      {
        name: "Investment Markets",
        items: ["Equity Investments", "Fixed Income", "Derivatives", "Alternative Investments"],
      },
      {
        name: "Portfolio Application",
        items: ["Portfolio Management and Wealth Planning"],
      },
    ],
    audience: [
      "Students building a career in investment analysis",
      "Professionals in asset or wealth management",
      "Learners exploring investment banking, research, or consulting",
    ],
    note: "The CFA designation is awarded by CFA Institute after meeting its exam and membership requirements. This program is educational preparation.",
  },
  {
    id: "learn-and-earn",
    navTitle: "Learn & Earn",
    title: "Learn & Earn",
    subtitle: "Practical Equity Analysis Program",
    category: "Equity analysis",
    level: "Open to all backgrounds",
    duration: "5 days · 10 hours",
    image: IMAGES.students,
    imageAlt: "Learners studying stock market analysis together",
    desc: "Learn a disciplined approach to equity analysis through five practical sessions covering sectors, institutional activity, company fundamentals, technical tools, and quantitative thinking.",
    facts: [
      "Five focused sessions",
      "Ten hours across five days",
      "No age or academic prerequisites",
      "Practice with widely used market analysis tools",
    ],
    whatYouLearn: [
      "Screen companies using a sector-first framework",
      "Interpret institutional activity alongside market context",
      "Assess company fundamentals and valuation",
      "Combine technical and quantitative analysis",
      "Build a more deliberate process for market decisions",
    ],
    modules: [
      {
        name: "Session 1 · Sector-Based Equity Screening",
        items: [
          "Compare sectors",
          "Narrow a company universe",
          "Build an initial research shortlist",
        ],
      },
      {
        name: "Session 2 · Institutional Flow Analysis",
        items: [
          "Read institutional activity",
          "Place flows in market context",
          "Identify useful signals",
        ],
      },
      {
        name: "Session 3 · Fundamentals and Valuation",
        items: [
          "Review company fundamentals",
          "Explore valuation frameworks",
          "Practice financial modeling",
        ],
      },
      {
        name: "Session 4 · Technical and Algorithmic Analysis",
        items: [
          "Read price and volume behavior",
          "Explore technical tools",
          "Understand rule-based analysis",
        ],
      },
      {
        name: "Session 5 · Quantitative Analysis",
        items: [
          "Use quantitative measures",
          "Compare evidence across methods",
          "Review a complete analysis",
        ],
      },
    ],
    audience: [
      "Beginners looking for a structured introduction to equity analysis",
      "Students and finance professionals building market skills",
      "Practitioners seeking a more consistent research process",
    ],
    note: "This program teaches market analysis and does not promise investment returns or income.",
  },
  {
    id: "finance-modeling-python",
    aliases: ["corporate-finance-essentials", "valuation-financial-modeling"],
    navTitle: "Corporate Finance & Python",
    title: "Corporate Finance & Python",
    subtitle: "Financial Modeling & Data Analysis",
    category: "Finance & data analysis",
    level: "Integrated professional program",
    duration: "60 hours · Two 30-hour tracks",
    image: IMAGES.docs,
    imageAlt: "Financial reports and analysis tools used in a modeling workflow",
    desc: "Connect corporate finance concepts with spreadsheet modeling and Python-based data work in one integrated, 60-hour program delivered by Finshaala and Coding Blocks.",
    facts: [
      "60 hours across two tracks",
      "30 hours of corporate finance and modeling",
      "30 hours of Python for financial data",
      "Jointly delivered by Finshaala and Coding Blocks",
    ],
    whatYouLearn: [
      "Evaluate investments using NPV, IRR, and related decision tools",
      "Build spreadsheet forecasts and financial models",
      "Apply DCF and equity valuation frameworks",
      "Retrieve, clean, and organize financial data with Python",
      "Automate spreadsheet workflows and analyze financial statements",
    ],
    modules: [
      {
        name: "Track 1 · Corporate Finance and Modeling",
        items: [
          "Corporate finance fundamentals",
          "Investment decisions and capital budgeting",
          "Financial modeling in practice",
          "Valuation and corporate strategy",
        ],
      },
      {
        name: "Track 2 · Python for Financial Data",
        items: [
          "HTTP and web fundamentals",
          "Python requests and web data collection",
          "HTML structure, Chrome DevTools, and BeautifulSoup",
          "Working with JSON and cleaning financial data",
          "Excel automation with OpenPyXL",
        ],
      },
      {
        name: "Practical Project · Financial Data Analysis",
        items: [
          "Collect company financial data from Screener",
          "Clean and structure historical financial information",
          "Create an Excel workbook with statements and ratio analysis",
        ],
      },
    ],
    audience: [
      "Undergraduate and postgraduate students",
      "Finance aspirants building practical analytical skills",
      "Working professionals combining finance and technology",
    ],
  },
];

export const TESTIMONIALS = [
  {
    name: "Sarah Mitchell",
    role: "FRM Part I Candidate",
    rating: 5,
    avatar: u("1494790108377-be9c29b29330", 160),
    text: "The FRM Part I course broke down quantitative methods exactly the way I needed. Short lessons, hard practice questions and mentors who actually respond.",
  },
  {
    name: "David Chen",
    role: "Corporate Analyst",
    rating: 5,
    avatar: u("1613181013804-1dcba09e6a9d", 160),
    text: "The corporate finance case classes changed how I look at capital budgeting at work. I got comfortable with valuation models in weeks, not months.",
  },
  {
    name: "Amara Okafor",
    role: "Risk Analyst",
    rating: 5,
    avatar: u("1573496359142-b8d87734a5a2", 160),
    text: "The mock test debriefs were a game changer. I walked into the FRM exam knowing exactly where my weak spots were.",
  },
];

export const ARTICLES = [
  {
    id: "what-is-frm-certification",
    title: "What Is FRM — and Is It Worth It in 2026?",
    excerpt:
      "A clear-eyed look at the FRM charter: what it covers, who it's for, and how to decide whether it belongs in your career plan.",
    category: "Careers & Certifications",
    date: "Dec 12, 2026",
    readTime: "7 min read",
    image: u("1523240795612-9a054b0db644", 900),
    body: [
      "The Financial Risk Manager (FRM) certification is the global standard for risk professionals — two exams covering quantitative analysis, valuation and risk models, and practical risk management.",
      "Unlike a degree, the FRM is laser-focused: every topic exists because risk desks, treasuries and regulators need it. That focus is also why it pairs so well with corporate finance, treasury and investment roles.",
      "Is it worth it? For anyone targeting risk, treasury or investment management work, it is one of the highest-signal credentials available. For pure accounting or FP&A paths, it's a strong differentiator but not a requirement.",
      "The honest answer: the FRM rewards people who like applied, quantitative problems. If that sounds like you, Part I is the right first step — and you can prepare for it properly in four to six months alongside a full-time job.",
    ],
  },
  {
    id: "corporate-finance-basics",
    title: "Corporate Finance Basics: How Companies Decide Where to Invest",
    excerpt:
      "NPV, IRR and the cost of capital — the three ideas behind every capital allocation decision a company makes.",
    category: "Corporate Finance",
    date: "Dec 5, 2026",
    readTime: "8 min read",
    image: u("1573166364839-1bfe9196c23e", 900),
    body: [
      "Every boardroom decision — build the plant, launch the product, acquire the rival — comes down to the same question: will this project return more than it costs the company to fund it?",
      "That 'cost to fund' is the cost of capital. NPV compares a project's cash flows against it. Positive NPV means the project creates value; IRR tells you the break-even return.",
      "The traps are predictable: over-optimistic cash flows, ignoring working capital, and using a single company-wide discount rate for projects with very different risk.",
      "Master these three ideas and you can read any capital budgeting memo critically — which is exactly what finance teams and FRM candidates get paid to do.",
    ],
  },
  {
    id: "understanding-value-at-risk",
    title: "Understanding Value at Risk (VaR)",
    excerpt:
      "The most-used — and most-misused — risk measure on Wall Street, explained with a simple portfolio example.",
    category: "Risk Management",
    date: "Nov 27, 2026",
    readTime: "9 min read",
    image: u("1745509267699-1b1db256601e", 900),
    body: [
      "Value at Risk answers one question: 'On a bad day — a normal bad day, not a catastrophe — how much could this portfolio lose?'",
      "Formally, a one-day 95% VaR of $1 million means you'd expect losses to exceed $1 million on only 5% of trading days. It says nothing about how bad those tail days get.",
      "VaR can be computed three ways: historically (reshuffle past returns), parametrically (assume a distribution) or by Monte Carlo simulation. Each has blind spots.",
      "That's why risk desks pair VaR with expected shortfall and stress testing — VaR tells you the edge of the storm, not the eye of it.",
    ],
  },
  {
    id: "three-statement-model",
    title: "The Three-Statement Model, Explained Simply",
    excerpt:
      "Income statement, balance sheet, cash flow — how the three fit together and why your model must balance.",
    category: "Financial Modeling",
    date: "Nov 18, 2026",
    readTime: "10 min read",
    image: u("1642043175009-5997b3a078d8", 900),
    body: [
      "Every serious finance model stands on three linked statements. The income statement shows performance, the balance sheet shows position, and the cash flow statement reconciles the two with reality.",
      "The magic is in the linkages: net income flows into retained earnings, depreciation connects the P&L to fixed assets, and cash flows bridge operating, investing and financing activities.",
      "If your model doesn't balance, the error is almost always in a missing link — a schedule that doesn't feed the balance sheet, or a cash flow line that double-counts.",
      "Build the skeleton before the detail. A clean three-statement structure is the foundation for DCFs, LBOs and every credit model the FRM and the desk will throw at you.",
    ],
  },
  {
    id: "build-a-dcf-step-by-step",
    title: "How to Build a DCF Valuation, Step by Step",
    excerpt:
      "Free cash flows, WACC and terminal value — a practical walkthrough of the model every analyst is expected to know.",
    category: "Valuation",
    date: "Nov 9, 2026",
    readTime: "11 min read",
    image: u("1709880945165-d2208c6ad2ec", 900),
    body: [
      "A discounted cash flow valuation is just disciplined forecasting: project free cash flows, discount them at the cost of capital, and add a terminal value for everything beyond the forecast window.",
      "The forecast is where models are won or lost. Base revenue growth on evidence — market size, share, pricing — not enthusiasm, and tie working capital to the business's actual cycle.",
      "WACC deserves respect: small changes move valuations enormously. Always show sensitivity tables so decision-makers see the range, not a false point estimate.",
      "Finally, sanity-check against market comparables. A DCF that disagrees wildly with the market isn't automatically wrong — but you must be able to explain exactly why.",
    ],
  },
  {
    id: "market-risk-vs-credit-risk",
    title: "Market Risk vs. Credit Risk: What Future FRMs Should Know",
    excerpt:
      "Two risks, two toolkits — how market and credit risk differ in measurement, management and exam weight.",
    category: "Risk Management",
    date: "Oct 30, 2026",
    readTime: "6 min read",
    image: u("1634542984003-e0fb8e200e91", 900),
    body: [
      "Market risk is the risk that prices — rates, FX, equities, commodities — move against you. It's measurable daily and hedgeable with liquid instruments.",
      "Credit risk is the risk that a counterparty doesn't pay. It's lumpier, slower to realise, and managed through limits, collateral, netting and credit derivatives.",
      "The toolkits barely overlap: VaR and stress testing dominate market risk; PD, LGD and exposure-at-default dominate credit risk. The FRM examines both in depth.",
      "In practice, the desks meet in the middle — counterparty risk on derivatives is a market-risk-driven credit exposure, which is why modern risk teams train both muscles.",
    ],
  },
];

export const FAQS = [
  {
    q: "Will the FRM certification guarantee me a job?",
    a: "No certification can guarantee a job — and anyone promising that isn't being honest. What the FRM does is signal serious, verified risk expertise and open doors at banks, treasuries, asset managers and consultancies. Careers are built on the certification plus your skills, and we prepare you for both.",
  },
  {
    q: "What is financial risk management?",
    a: "It's the discipline of identifying, measuring and managing the risks a firm faces — market, credit, operational and liquidity risk — using tools like VaR, stress testing, hedging and sound governance. The FRM curriculum covers all of it.",
  },
  {
    q: "What can I study with Finshaala?",
    a: "Choose from advanced derivatives, FRM and CFA curriculum preparation, practical equity analysis, or an integrated corporate finance, financial modeling and Python program. Each course page outlines its topics and intended learners.",
  },
  {
    q: "Do I need a finance background to start?",
    a: "Requirements depend on the program. Learn & Earn is open to learners from any academic background, and there is no minimum academic eligibility to sit the FRM Part I exam. Review each course page to find the best starting point.",
  },
  {
    q: "How are courses delivered?",
    a: "Format, schedule, and learning materials vary by program. Contact the Finshaala team for current cohort and access details.",
  },
  {
    q: "Do you provide mentorship?",
    a: "Mentorship and doubt-solving support depend on the course. Contact the team to confirm what is included in a specific program.",
  },
];

export const SESSION_DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export const SESSIONS = [
  {
    day: "Mon",
    tag: "FRM PREP",
    title: "FRM Part I Doubt Session",
    host: "Daniel Harper",
    time: "09:00 GMT",
    img: u("1600878459138-e1123b37cb30", 200),
  },
  {
    day: "Mon",
    tag: "CASE CLASS",
    title: "Corporate Finance Case Class",
    host: "Michael Ross",
    time: "14:30 GMT",
    img: u("1613181013804-1dcba09e6a9d", 200),
  },
  {
    day: "Tue",
    tag: "WORKSHOP",
    title: "Valuation Workshop",
    host: "Anna Coleman",
    time: "10:00 GMT",
    img: u("1573497019940-1c28c88b4f3e", 200),
  },
  {
    day: "Tue",
    tag: "FRM PREP",
    title: "Quant Methods Clinic",
    host: "Daniel Harper",
    time: "08:00 GMT",
    img: u("1652471943570-f3590a4e52ed", 200),
  },
  {
    day: "Wed",
    tag: "CASE CLASS",
    title: "M&A Case Walkthrough",
    host: "Michael Ross",
    time: "14:30 GMT",
    img: u("1613181013804-1dcba09e6a9d", 200),
  },
  {
    day: "Wed",
    tag: "CAREER",
    title: "Finance Career Q&A",
    host: "Sophie Bennett",
    time: "18:00 GMT",
    img: u("1699899657680-421c2c2d5064", 200),
  },
  {
    day: "Thu",
    tag: "FRM PREP",
    title: "Market Risk Review",
    host: "Daniel Harper",
    time: "09:00 GMT",
    img: u("1600878459138-e1123b37cb30", 200),
  },
  {
    day: "Thu",
    tag: "WORKSHOP",
    title: "Excel Modeling Lab",
    host: "Anna Coleman",
    time: "17:00 GMT",
    img: u("1573497019940-1c28c88b4f3e", 200),
  },
  {
    day: "Fri",
    tag: "MOCK DEBRIEF",
    title: "Mock Test Debrief",
    host: "Daniel Harper",
    time: "15:00 GMT",
    img: u("1652471943570-f3590a4e52ed", 200),
  },
  {
    day: "Fri",
    tag: "REVISION",
    title: "Formula Sprint",
    host: "Sophie Bennett",
    time: "11:00 GMT",
    img: u("1699899657680-421c2c2d5064", 200),
  },
  {
    day: "Sat",
    tag: "WORKSHOP",
    title: "DCF Build-Along",
    host: "Anna Coleman",
    time: "12:00 GMT",
    img: u("1573497019940-1c28c88b4f3e", 200),
  },
  {
    day: "Sun",
    tag: "REVISION",
    title: "The Week Ahead in Finance",
    host: "Michael Ross",
    time: "20:00 GMT",
    img: u("1613181013804-1dcba09e6a9d", 200),
  },
];

export const PLANS = [
  {
    name: "Starter",
    price: "$0",
    period: "/month",
    tagline: "Try the basics, free forever",
    features: [
      "5 sample lessons",
      "Weekly finance newsletter",
      "Community read access",
      "Course previews",
    ],
    cta: "Get Started",
    featured: false,
  },
  {
    name: "Pro Member",
    price: "$29",
    period: "/month",
    tagline: "Everything you need to learn fast",
    features: [
      "Full course library",
      "Live daily classes",
      "Full community access",
      "Monthly progress review",
      "Course certificates",
    ],
    cta: "Join Pro",
    featured: true,
  },
  {
    name: "Elite Mentor",
    price: "$79",
    period: "/month",
    tagline: "Personal guidance, faster progress",
    features: [
      "Everything in Pro",
      "1-on-1 mentor sessions",
      "FRM exam preparation",
      "Priority support",
      "CV & interview prep",
    ],
    cta: "Go Elite",
    featured: false,
  },
];

export const FOOTER_COLS = [
  {
    title: "Home",
    links: [
      { label: "Home", to: "/" },
      { label: "About", to: "/about" },
      { label: "Courses", to: "/courses" },
      // { label: "Membership", to: "/membership" },
      { label: "Blog", to: "/blog" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "Risk Management", to: "/services" },
      { label: "Corporate Finance", to: "/services" },
      { label: "Valuation & Modeling", to: "/services" },
      { label: "Derivatives & Hedging", to: "/services" },
      { label: "Financial Reporting", to: "/services" },
    ],
  },
  {
    title: "Courses",
    links: COURSES.map((c) => ({ label: c.navTitle, to: `/courses/${c.id}` })),
  },
  {
    title: "Resources",
    links: [
      { label: "Latest Articles", to: "/blog" },
      { label: "Live Classes", to: "/services" },
      { label: "FAQs", to: "/contact" },
      { label: "Our Story", to: "/about" },
    ],
  },
];

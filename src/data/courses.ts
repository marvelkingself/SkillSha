export interface ModuleBullet {
  title: string;
  desc?: string;
  icon?: string;
}

export interface MilestoneModule {
  title: string;
  icon: string;
  bullets: ModuleBullet[];
  color: "orange" | "blue" | "indigo" | "emerald" | "rose" | "amber" | "violet" | "teal";
}

export interface CourseMilestone {
  number: number;
  title: string;
  modules: MilestoneModule[];
}

export interface CourseFAQ {
  q: string;
  a: string;
}

export interface PortfolioProject {
  milestone: number;
  codename: string;
  tagline: string;
  description: string;
  bg: string;        // CSS background color / gradient
  shape: "star4" | "starburst" | "flower" | "spiral" | "wave" | "aura" | "diamond" | "hexburst";
}

export interface CourseData {
  title: string;
  certificateTitle?: string;
  typewriter: string[];
  description: string;
  duration: string;
  salary: string;
  liveSessions: string;
  projects: string;
  milestoneWord: string;
  milestones: CourseMilestone[];
  faqs: CourseFAQ[];
  portfolioProjects?: PortfolioProject[];
  flagshipContent?: any;
}

import { CITIES_LIST } from "@/data/cities";
import { SEO_NOIDA_COURSE } from "@/data/seo-noida-course";

export const COURSE_SLUG_MAP: Record<string, string> = {
  "full-stack-development": "full-stack-development-course-with-gen-ai",
  "digital-marketing-with-gen-ai": "digital-marketing-course-with-gen-ai",
  "digital-marketing-noida": "digital-marketing-course-in-noida-with-gen-ai",
  "performance-marketing-noida": "performance-marketing-course-in-noida",
  "seo-noida": "seo-course-with-gen-ai-in-noida",
  "digital-marketing": "digital-marketing-course-standard-with-gen-ai",
  "data-science-ai": "data-science-course-with-gen-ai",
  "ai-healthcare-doctor": "ai-healthcare-doctor-course-with-gen-ai",
  "ai-clinical-nurse": "ai-clinical-nurse-course-with-gen-ai",
  "ai-finance-ca": "ai-finance-ca-course-with-gen-ai",
  "devops-with-gen-ai": "devops-course-with-gen-ai",
  "data-analytics-with-gen-ai": "data-analytics-course-with-gen-ai"
};

export function getCourseSlugById(id: string, city?: string): string {
  const base = COURSE_SLUG_MAP[id] || `${id}-course-with-gen-ai`;
  if (city) {
    if (id === "digital-marketing-noida") {
      return "digital-marketing-course-in-noida-with-gen-ai";
    }
    if (id === "performance-marketing-noida") {
      return "performance-marketing-course-in-noida";
    }
    if (id === "seo-noida") {
      return "seo-course-with-gen-ai-in-noida";
    }
    if (base.endsWith("-standard-with-gen-ai")) {
      return base.replace("-standard-with-gen-ai", `-standard-in-${city}-with-gen-ai`);
    }
    if (base.endsWith("-course-with-gen-ai")) {
      return base.replace("-course-with-gen-ai", `-course-in-${city}-with-gen-ai`);
    }
    if (base.endsWith("-course")) {
      return base.replace("-course", `-course-in-${city}-with-gen-ai`);
    }
    return `${base}-in-${city}-with-gen-ai`;
  }
  return base;
}

export function getCourseAndCityFromSlug(slug: string): { id: string | undefined; city: string | undefined } {
  // 1. Try to match without city first (main course pages)
  for (const id of Object.keys(COURSE_SLUG_MAP)) {
    if (getCourseSlugById(id) === slug) {
      return { id, city: undefined };
    }
  }

  // 2. Try to match with city (city-specific pages)
  for (const id of Object.keys(COURSE_SLUG_MAP)) {
    for (const city of CITIES_LIST) {
      if (getCourseSlugById(id, city.slug) === slug) {
        return { id, city: city.slug };
      }
    }
  }

  return { id: undefined, city: undefined };
}

export function getCourseIdBySlug(slug: string): string | undefined {
  return getCourseAndCityFromSlug(slug).id;
}

export const COURSES_DATA: Record<string, CourseData> = {
  "seo-noida": SEO_NOIDA_COURSE,
  "data-analytics-with-gen-ai": {
    title: "Data Analytics with Gen AI",
    certificateTitle: "Data Analytics with Gen AI",
    typewriter: ["Data Analytics with Gen AI", "SQL & Advanced Analytics", "Power BI & Tableau", "Python Data Science", "Generative AI Workflows"],
    description: "Master Data Analytics with Generative AI. 6-7 Months comprehensive program with 150+ hours of content, 90+ live sessions, 15+ tools, real-world capstone projects, and dedicated career and placement assistance.",
    duration: "6-7 Months",
    salary: "₹ 6-10 LPA",
    liveSessions: "90+ Live Sessions",
    projects: "3+ Capstones",
    milestoneWord: "Ten",
    milestones: [
      {
        number: 1,
        title: "Foundations of Data & Modern Analytics Ecosystem",
        modules: [
          {
            title: "Data Literacy & Analytical Frameworks",
            icon: "analytics",
            color: "blue",
            bullets: [
              { title: "Data types and measurement scales", desc: "Structured, semi-structured, and unstructured data principles", icon: "dataset" },
              { title: "Descriptive vs diagnostic vs predictive vs prescriptive analytics", desc: "Core analytical business methodologies", icon: "insights" },
              { title: "Data lifecycle and governance essentials", desc: "Data collection, hygiene, and ethical compliance", icon: "policy" },
              { title: "Translating business questions into analytical problem statements", desc: "KPI identification and problem framing", icon: "psychology" }
            ]
          }
        ]
      },
      {
        number: 2,
        title: "Advanced Excel, Dynamic Dashboards & Analytical Modeling",
        modules: [
          {
            title: "Spreadsheet Analytics & Automation",
            icon: "table_chart",
            color: "emerald",
            bullets: [
              { title: "Advanced formulas: XLOOKUP, INDEX-MATCH, SUMIFS, and dynamic arrays", desc: "High-precision calculations and lookups", icon: "functions" },
              { title: "Pivot tables, slicers, and calculated fields for business reporting", desc: "Rapid multidimensional data summarization", icon: "grid_view" },
              { title: "Power Query for data extraction, transformation, and automated loading", desc: "ETL workflows directly inside Excel", icon: "transform" },
              { title: "Sensitivity analysis, Goal Seek, scenario manager, and financial modeling", desc: "Predictive spreadsheet projections", icon: "trending_up" }
            ]
          }
        ]
      },
      {
        number: 3,
        title: "Relational Databases, Advanced SQL & Data Warehousing",
        modules: [
          {
            title: "SQL Querying & Database Architecture",
            icon: "database",
            color: "teal",
            bullets: [
              { title: "Relational database concepts, normalization, and entity-relationship diagrams", desc: "PostgreSQL & MySQL schema design", icon: "schema" },
              { title: "Complex joins, subqueries, Common Table Expressions (CTEs), and unions", desc: "Multi-table data aggregation", icon: "merge" },
              { title: "Window functions: ROW_NUMBER, RANK, DENSE_RANK, LEAD, and LAG", desc: "Advanced partitions and analytical ranking", icon: "view_stream" },
              { title: "Query performance optimization, indexing strategies, and execution plans", desc: "Tuning queries for large databases", icon: "speed" }
            ]
          }
        ]
      },
      {
        number: 4,
        title: "Power BI, Data Modeling (DAX) & Enterprise Reporting",
        modules: [
          {
            title: "Business Intelligence & Interactive Dashboards",
            icon: "bar_chart",
            color: "amber",
            bullets: [
              { title: "Power BI Desktop interface, data ingestion, and transformation workflows", desc: "Connecting enterprise data lakes", icon: "desktop_windows" },
              { title: "Data modeling: Star schema, snowflake schema, and relationship cardinality", desc: "Optimizing relational models for reporting", icon: "account_tree" },
              { title: "DAX calculations: CALCULATE, FILTER, time intelligence, and custom measures", desc: "Complex business formula modeling", icon: "calculate" },
              { title: "Interactive report design, cross-filtering, bookmarks, and mobile layouts", desc: "Executive presentation dashboards", icon: "dashboard" }
            ]
          }
        ]
      },
      {
        number: 5,
        title: "Tableau Visual Storytelling, Parameters & Executive Dashboards",
        modules: [
          {
            title: "Visual Analytics & Narrative Storytelling",
            icon: "pie_chart",
            color: "orange",
            bullets: [
              { title: "Tableau architecture, dimensions, measures, and data connection options", desc: "Live and extracted data sources", icon: "cable" },
              { title: "Advanced chart types: Treemaps, heatmaps, dual-axis charts, and box plots", desc: "Granular variance analysis", icon: "show_chart" },
              { title: "Calculated fields, Level of Detail (LOD) expressions, and parameters", desc: "Dynamic filtering and user controls", icon: "tune" },
              { title: "Story points, dashboard actions, and corporate reporting best practices", desc: "C-suite strategic decision presentations", icon: "slideshow" }
            ]
          }
        ]
      },
      {
        number: 6,
        title: "Python for Data Analysis (NumPy, Pandas & Exploratory Analytics)",
        modules: [
          {
            title: "Programming with Python & Pandas",
            icon: "code",
            color: "teal",
            bullets: [
              { title: "Python fundamentals: Data structures, control flow, functions, and modules", desc: "Production Python foundations", icon: "data_object" },
              { title: "NumPy arrays, vectorised operations, and mathematical computations", desc: "High-performance numeric array calculations", icon: "grid_4x4" },
              { title: "Pandas DataFrames, Series, filtering, grouping, and aggregation techniques", desc: "Data manipulation and table reshaping", icon: "table_rows" },
              { title: "Handling missing values, duplicates, type conversions, and text processing", desc: "Data hygiene and preparation workflows", icon: "cleaning_services" }
            ]
          }
        ]
      },
      {
        number: 7,
        title: "Exploratory Data Analysis (EDA) & Statistical Inference",
        modules: [
          {
            title: "Data Exploration & Applied Statistics",
            icon: "biotech",
            color: "violet",
            bullets: [
              { title: "Summary statistics, distributions, skewness, and outlier identification methods", desc: "Identifying underlying data distributions", icon: "bar_chart" },
              { title: "Data visualization with Matplotlib, Seaborn, and interactive Plotly charts", desc: "Publication-grade visual artifacts", icon: "palette" },
              { title: "Correlation analysis, covariance, and feature relationship identification", desc: "Uncovering cross-variable dependencies", icon: "hub" },
              { title: "Hypothesis testing: t-tests, chi-square, ANOVA, and p-value interpretations", desc: "Statistical validation for business claims", icon: "rule" }
            ]
          }
        ]
      },
      {
        number: 8,
        title: "Applied Machine Learning & Predictive Modeling for Analysts",
        modules: [
          {
            title: "Predictive Analytics & Scikit-learn",
            icon: "psychology",
            color: "indigo",
            bullets: [
              { title: "Supervised versus unsupervised learning concepts for analytical roles", desc: "Classification, regression, and clustering", icon: "auto_awesome" },
              { title: "Linear and logistic regression for forecasting and classification problems", desc: "Business metric predictions", icon: "trending_up" },
              { title: "Decision trees, random forests, and k-means clustering applications", desc: "Customer segmentation models", icon: "forest" },
              { title: "Model evaluation: RMSE, MAE, confusion matrix, precision, recall, and ROC-AUC", desc: "Model reliability and bias testing", icon: "checklist" }
            ]
          }
        ]
      },
      {
        number: 9,
        title: "Generative AI for Analytics Workflows & LLM Automation",
        modules: [
          {
            title: "Gen AI Analytics & AI Agents",
            icon: "smart_toy",
            color: "rose",
            bullets: [
              { title: "Prompt engineering frameworks for SQL query generation and debugging", desc: "Writing complex queries 5x faster", icon: "terminal" },
              { title: "Automating exploratory data analysis using LLMs and Code Interpreter", desc: "Automated statistical exploration", icon: "smart_toy" },
              { title: "Building natural language data-querying interfaces with LangChain", desc: "Chat-with-your-database pipelines", icon: "chat" },
              { title: "Automated executive summary generation and analytical narrative writing", desc: "Instant C-suite report generation", icon: "summarize" }
            ]
          }
        ]
      },
      {
        number: 10,
        title: "Capstone Project Delivery, Portfolio Defense & Career Launchpad",
        modules: [
          {
            title: "Portfolio Defense & Career Launch",
            icon: "work",
            color: "amber",
            bullets: [
              { title: "End-to-end data analytics capstone project execution using real-world data", desc: "Multi-tool enterprise analytics pipeline", icon: "construction" },
              { title: "GitHub portfolio repository structure, documentation, and README creation", desc: "Verifiable project code repositories", icon: "folder_zip" },
              { title: "Resume crafting tailored for data analyst and BI analyst hiring pipelines", desc: "ATS-optimized technical profiling", icon: "badge" },
              { title: "Mock technical interviews: SQL problem-solving, case studies, and business acumen", desc: "Live mentor interview preparation", icon: "groups" }
            ]
          }
        ]
      }
    ],
    portfolioProjects: [
      {
        milestone: 4,
        codename: "ALPHA",
        tagline: "Customer Retention & Lifetime Value (LTV) Engine",
        description: "Built an end-to-end analytics pipeline on 1M+ retail transactions, modeling churn risk and customer lifetime value using SQL, Power BI, and predictive Python models.",
        bg: "#0284c7",
        shape: "star4"
      },
      {
        milestone: 7,
        codename: "BETA",
        tagline: "Loan Default Risk & Credit Assessment Pipeline",
        description: "Developed a regulatory-compliant credit scoring and default risk assessment system using advanced statistical analysis, Python ML classifiers, and automated AI explainability.",
        bg: "#0d9488",
        shape: "wave"
      },
      {
        milestone: 9,
        codename: "GAMMA",
        tagline: "Logistics Delay Forecasting & Automated Root-Cause Engine",
        description: "Designed a real-time supply chain operational dashboard forecasting multi-hub delivery delays, powered by automated SQL triggers and LLM-assisted incident triage.",
        bg: "#d97706",
        shape: "aura"
      }
    ],
    flagshipContent: {
      heroSubtext: "Want a high-growth career in Data Analytics & Business Intelligence? SkillSha's Data Analytics Course with Gen AI teaches you the exact technologies modern tech companies demand—SQL, Power BI, Tableau, Python, Pandas, Machine Learning, and Generative AI.\n\nThis is a complete, hands-on certification program built for college graduates, working professionals, and career switchers worldwide. You will build and deploy real production dashboards, write SQL queries 5x faster with Gen AI, extract predictive business insights, and receive dedicated 100% placement support.\n\nLimited Time Offer: Transparent Fee ₹21,500 + 18% GST (Total ₹25,370) • 0% Interest EMI Starts at ₹4,622/Month",
      whyChooseList: {
        placement: [
          "Direct referrals to 350+ tech companies hiring Data Analysts and BI Engineers",
          "Comprehensive resume review showcasing production-grade GitHub analytics repositories",
          "1-on-1 technical mock interviews covering SQL problem-solving and business case studies",
          "Salary negotiation guidance for roles averaging ₹6L to ₹15L+ per annum"
        ],
        ai: [
          "Use ChatGPT and Claude to write, optimize, and debug complex multi-table SQL queries",
          "Automate Exploratory Data Analysis (EDA) and outlier detection with Python AI frameworks",
          "Build natural language querying interfaces with LangChain to chat directly with databases",
          "Synthesize automated executive summaries, KPI narratives, and boardroom reports with AI"
        ],
        trainers: [
          {
            name: "Shadab Hussain",
            title: "Lead Engineer & AI Specialist, MathCo | GDE",
            bullets: [
              "Lead Engineer at MathCo specializing in Generative AI & Enterprise Analytics Architecture",
              "Google Developer Expert (GDE) in AI/ML & AWS Community Builder",
              "Co-Founder at Quantum Computing India, TEDx speaker & Global Tech Keynote Speaker",
              "Specializes in AI-accelerated analytics pipelines and predictive machine learning models"
            ],
            quote: "Data Analytics combined with Generative AI is the highest-leverage skill of the decade. We teach you to transform raw transactional data into strategic executive decisions.",
            exp: "10+ Yrs Exp",
            img: "/files/shadab-hussain.jpg",
            linkedin: "https://www.linkedin.com/in/techwithshadab"
          },
          {
            name: "Md Suaib",
            title: "Senior Cloud & Data Engineer, Tata Consultancy Services",
            bullets: [
              "Senior Cloud & Data Engineer at Tata Consultancy Services (TCS)",
              "Specialist in enterprise SQL warehousing, data pipeline ETL, and cloud analytics",
              "Expert in complex DAX data modeling, Tableau storytelling, and performance tuning",
              "Active technical mentor guiding 1,000+ learners into high-growth analytics careers"
            ],
            quote: "Real business value comes from asking the right questions and building resilient analytical pipelines. Theory is useless without hands-on database projects.",
            exp: "8+ Yrs Exp",
            img: "/files/md-suaib.jpg",
            linkedin: "https://www.linkedin.com/in/md-suaib"
          },
          {
            name: "Mr. Farman",
            title: "Principal Business Intelligence Architect",
            bullets: [
              "Lead BI Architect with 9+ years managing enterprise dashboards for global retailers",
              "Specialist in Power BI DAX patterns, Star-Schema data warehousing, and executive reporting",
              "Mentored 2,000+ analysts across India into Fortune 500 corporate roles"
            ],
            quote: "A great dashboard tells a clear story in five seconds. We teach you how to design reports that C-level leaders actually rely on every single day.",
            exp: "9+ Yrs Exp",
            img: "/files/Mentors/student-photo-1.webp",
            linkedin: "https://www.linkedin.com/school/skillsha"
          },
          {
            name: "Mr. Irshad Khan",
            title: "Senior Data Scientist & Analytics Lead",
            bullets: [
              "Lead Data Scientist specializing in Python, Scikit-learn, and Generative AI workflows",
              "Technical reviewer and lead curriculum designer for Skillsha's advanced analytics track",
              "Expert in automated feature engineering and predictive business forecasting"
            ],
            quote: "Generative AI doesn't replace the data analyst—it supercharges the analyst who understands how to orchestrate SQL, Python, and LLMs simultaneously.",
            exp: "8+ Yrs Exp",
            img: "/files/Mentors/student-photo-3.webp",
            linkedin: "https://www.linkedin.com/school/skillsha"
          }
        ],
        pricing: [
          "Base program tuition: ₹21,500",
          "Applicable taxes: 18% GST (₹3,870)",
          "All-inclusive total fee: ₹25,370",
          "Flexible monthly EMI: ₹4,622/month for 6 months",
          "100% transparent pricing with zero hidden registration fees",
          "Includes real datasets, cloud lab credits, and portfolio code reviews"
        ]
      },
      differencesSubtext: "Skip theoretical tutorials. We build job-ready Data Analysts and BI Specialists with real production databases, live Power BI dashboards, and AI-accelerated analytics pipelines.",
      differences: [
        {
          title: "1. Real Enterprise SQL & Cloud Data Warehouses",
          bullets: [
            "Query multi-million row datasets across PostgreSQL, MySQL, and Google BigQuery",
            "Write advanced Window functions, CTEs, and stored procedures for complex reporting",
            "Optimize slow-running analytical queries with indexing and query plan analysis",
            "Connect live cloud data warehouses directly to enterprise reporting tools"
          ]
        },
        {
          title: "2. Verifiable GitHub Portfolio & Production Dashboards",
          bullets: [
            "Production-ready Power BI and Tableau dashboards deployed to public portfolios",
            "End-to-end Python EDA repositories with clean documentation and statistical findings",
            "Predictive machine learning models with precision, recall, and business ROI analysis",
            "AI-powered SQL generator bot integrating LangChain and LLM APIs"
          ]
        },
        {
          title: "3. Dual Industry-Recognized Certification",
          bullets: [
            "Our Data Analytics certification is industry-recognized and verifiable online via QR credentials.",
            "Demonstrates verified practical competence in SQL, Python, Power BI, and Generative AI."
          ]
        },
        {
          title: "4. Generative AI Integrated Into Every Module",
          bullets: [
            "Write, debug, and optimize complex DAX and SQL queries 5x faster using ChatGPT & Claude.",
            "Automate executive reporting and generate polished boardroom presentations in seconds."
          ]
        }
      ],
      toolsSubtext: "Master the complete Data Analytics, Business Intelligence & Generative AI ecosystem through industry-standard tools and real-world analytical workflows. Learn how to combine SQL, Power BI, Tableau, Python, and LLMs across the entire decision-making lifecycle.",
      skills: [
        {
          category: "Data Querying & Warehousing",
          list: [
            "PostgreSQL & MySQL — Relational modeling, normalization, indexing, and complex queries",
            "Google BigQuery & Snowflake — Cloud data warehousing and petabyte-scale analytics",
            "Advanced SQL — Window functions, Common Table Expressions (CTEs), and joins",
            "Query Optimization — Indexing strategies, partition pruning, and execution plan tuning"
          ]
        },
        {
          category: "Business Intelligence & Reporting",
          list: [
            "Power BI Desktop & Service — Data ingestion, Star-schema modeling, and row-level security",
            "DAX (Data Analysis Expressions) — CALCULATE, FILTER, time-intelligence, and dynamic KPIs",
            "Tableau Desktop — Visual analytics, Level of Detail (LOD) calculations, and story points",
            "Advanced Excel — Power Query ETL, dynamic arrays, XLOOKUP, and financial modeling"
          ]
        },
        {
          category: "Python & Data Science",
          list: [
            "Python Foundations — Data structures, functions, object-oriented programming, and scripts",
            "NumPy & Pandas — Array mathematics, DataFrame manipulation, grouping, and aggregations",
            "Data Visualization — Matplotlib, Seaborn, and interactive Plotly visualization libraries",
            "Scikit-Learn — Regression, classification, customer clustering, and model validation"
          ]
        },
        {
          category: "Generative AI & Modern Automation",
          list: [
            "ChatGPT & Claude for SQL — Automated query generation, refactoring, and query explanation",
            "LangChain Data Agents — Natural language querying interfaces over relational databases",
            "Code Interpreter & Copilot — Automated exploratory data analysis and script autocompletion",
            "AI Executive Reporting — Automated narrative summaries and insight presentation generators"
          ]
        }
      ],
      toolPillars: [
        {
          title: "Data Querying & Warehousing",
          subtitle: "Relational & Cloud Engines",
          icon: "database",
          colorClass: "text-blue-500 bg-blue-500/10",
          tools: [
            { name: "PostgreSQL & MySQL", category: "Relational DB", desc: "Complex joins, indexing, CTEs & stored procedures", icon: "storage" },
            { name: "Google BigQuery", category: "Cloud Data Warehouse", desc: "Serverless multi-terabyte analytical queries", icon: "cloud" },
            { name: "Advanced SQL", category: "Query Language", desc: "Window functions, partitioning & data transformation", icon: "code" },
            { name: "Snowflake", category: "Modern Data Cloud", desc: "Data sharing, compute clustering & analytics pipelines", icon: "ac_unit" }
          ],
          pipeline: { left: "Raw DB", middle: "SQL CTEs", right: "Clean Warehouse", leftLabel: "Source Tables", rightLabel: "Analytics-Ready" }
        },
        {
          title: "BI & Visual Storytelling",
          subtitle: "Executive Dashboards",
          icon: "bar_chart",
          colorClass: "text-amber-500 bg-amber-500/10",
          tools: [
            { name: "Microsoft Power BI", category: "Enterprise BI", desc: "Interactive dashboards, star-schema & Power Query", icon: "analytics" },
            { name: "DAX Modeling", category: "Calculations", desc: "Time intelligence, dynamic KPIs & custom measures", icon: "calculate" },
            { name: "Tableau Desktop", category: "Visual Analytics", desc: "LOD expressions, dual-axis charts & story points", icon: "pie_chart" },
            { name: "Advanced Excel", category: "Spreadsheets", desc: "XLOOKUP, pivot tables & financial modeling", icon: "table_chart" }
          ],
          pipeline: { left: "Clean Data", middle: "DAX Models", right: "Executive BI", leftLabel: "Data Ingestion", rightLabel: "C-Suite Story" }
        },
        {
          title: "Python Data Science & Gen AI",
          subtitle: "Predictive & Automated Analytics",
          icon: "smart_toy",
          colorClass: "text-emerald-500 bg-emerald-500/10",
          tools: [
            { name: "Python & Pandas", category: "Data Science", desc: "DataFrame wrangling, cleaning & numeric transformations", icon: "code" },
            { name: "Scikit-Learn", category: "Machine Learning", desc: "Regression, customer segmentation & classification", icon: "psychology" },
            { name: "ChatGPT & Claude", category: "Generative AI", desc: "5x faster SQL query synthesis & code debugging", icon: "smart_toy" },
            { name: "LangChain Agents", category: "AI Orchestration", desc: "Natural language query bots for enterprise databases", icon: "chat" }
          ],
          pipeline: { left: "Pandas EDA", middle: "ML Classifier", right: "Gen AI Insights", leftLabel: "Data Prep", rightLabel: "Actionable Forecast" }
        }
      ],
      placement: {
        title: "100% Placement Support for Data Analysts & BI Engineers",
        subtext: "From technical portfolio building to live business case study preparation, our dedicated placement cell helps you transition into high-paying analytics roles.",
        during: [
          "Week 4: Analytics career trajectory planning and target salary benchmarking",
          "Week 8: SQL problem-solving challenges and database schema design reviews",
          "Week 14: Power BI & Tableau interactive portfolio showcase and code audit",
          "Week 18: Python EDA and predictive modeling GitHub repository review",
          "Week 24: End-to-end Capstone defense and 1-on-1 mock technical interviews"
        ],
        after: [
          "Direct referral access to 350+ top tech startups, scale-ups, and global MNCs",
          "Exclusive Data Analytics interview question bank covering SQL, DAX, and Python internals",
          "Personalized 1-on-1 salary negotiation support for offers ranging ₹6L to ₹15L+ LPA",
          "Ongoing access to alumni community and weekly live masterclasses",
          "Lifetime resume re-evaluations and senior analyst career progression guidance"
        ],
        network: [
          "Leading E-Commerce & Retail giants hiring Product & Growth Analysts",
          "Global Fintech & Banking institutions hiring Risk & Credit Analytics Specialists",
          "Consulting & Professional Services agencies seeking Business Intelligence Experts",
          "Fast-growing SaaS startups looking for Analytics Engineers and Data Scientists",
          "Healthcare & Supply Chain enterprises scaling operational intelligence",
          "Fortune 500 technology firms hiring Full-Stack Data Analysts"
        ],
        stats: [
          { number: "₹6-10 LPA", label: "Starting Package" },
          { number: "96%", label: "Placement Rate" },
          { number: "350+", label: "Hiring Partners" },
          { number: "45 Days", label: "Avg. Time to Placement" }
        ],
        bullets: [
          "Personalized resume and LinkedIn profile optimization for Data Analyst & BI keywords",
          "GitHub portfolio showcasing production SQL queries, Power BI dashboards, and Python EDA",
          "1-on-1 technical mock interviews covering live SQL coding and business metrics evaluation",
          "Exclusive referral access to product startups, scale-ups, and global tech enterprises"
        ]
      },
      careers: {
        title: "Career Opportunities After Data Analytics with Gen AI",
        subtext: "Data analytics and Business Intelligence are among the fastest-growing and most resilient career paths globally. Here are the top roles you will be prepared for:",
        marketSentiment: "Global demand for Data Analysts with Generative AI skills has grown by over 65% year-over-year. Professionals who can bridge the gap between raw database queries, interactive visual dashboards, and AI automation command premium compensation packages across all industries.",
        roles: [
          {
            title: "Data Analyst",
            salary: "₹ 5-9 LPA",
            description: "Translates complex business data into actionable recommendations using SQL, Excel, and dashboarding tools to support core business strategies."
          },
          {
            title: "Business Intelligence Analyst",
            salary: "₹ 6-11 LPA",
            description: "Designs enterprise-grade Power BI and Tableau dashboards, constructs Star-schema data models, and tracks company-wide operational KPIs."
          },
          {
            title: "Junior Data Analyst / Fresher",
            salary: "₹ 3-6 LPA",
            description: "Entry-level analytical role focusing on data cleansing, exploratory SQL querying, and routine management reporting for business units."
          },
          {
            title: "Senior Data Analyst",
            salary: "₹ 9-15 LPA",
            description: "Leads analytical initiatives, designs complex predictive models, mentors junior team members, and presents findings to C-suite leadership."
          },
          {
            title: "Analytics Engineer",
            salary: "₹ 8-14 LPA",
            description: "Bridges the gap between data engineering and business analysis by maintaining clean, tested data models in modern cloud data warehouses."
          },
          {
            title: "Python Data Specialist",
            salary: "₹ 7-13 LPA",
            description: "Builds automated data pipelines, executes advanced exploratory statistical analyses, and trains predictive machine learning models."
          },
          {
            title: "Lead / Principal Analyst",
            salary: "₹ 15-24+ LPA",
            description: "Spearheads cross-departmental data strategy, defines analytics architecture, and drives business decisions with Generative AI insights."
          }
        ]
      },
      comparison: {
        title: "How SkillSha Compares to Traditional Learning Options",
        subtext: "See why learners choose SkillSha's hands-on, mentor-led model over outdated university curricula and passive self-paced videos.",
        rows: [
          {
            feature: "Curriculum Focus",
            skillsha: "SQL, Power BI, Python, ML & Generative AI",
            others: "Outdated Excel & basic theory only",
            selfPaced: "Fragmented YouTube playlists without projects"
          },
          {
            feature: "Live Hands-On Projects",
            skillsha: "3+ Production Capstones with 1M+ live rows",
            others: "Toy datasets (Titanic/Iris) with slides",
            selfPaced: "Passive video watching with no reviews"
          },
          {
            feature: "Generative AI Integration",
            skillsha: "Gen AI in every module (SQL, EDA & Reports)",
            others: "None or superficial overview mention",
            selfPaced: "No guided AI tool frameworks"
          },
          {
            feature: "Placement Support",
            skillsha: "Dedicated Placement Cell & 350+ Hiring Partners",
            others: "Job board notifications only",
            selfPaced: "Zero placement or referral assistance"
          },
          {
            feature: "Mentorship & Doubt Clearing",
            skillsha: "1:1 Reviews with Senior Industry Practitioners",
            others: "Teaching assistants with delayed email replies",
            selfPaced: "Self-debug without mentor support"
          }
        ]
      },
      stories: [
        {
          name: "Rohan S. (Pune)",
          before: "Commerce Graduate stuck in back-office operations at ₹2.8 LPA",
          after: "Business Intelligence Analyst at E-Commerce Unicorn, ₹8.5 LPA",
          body: "I had no coding background and was worried about transitioning into tech. SkillSha's step-by-step SQL and Power BI training gave me the exact confidence I needed. The capstone project on customer churn was the main discussion topic in all my job interviews.",
          result: "203% salary hike, transitioned in 5 months"
        },
        {
          name: "Ananya M. (Noida)",
          before: "Junior Excel Reporter earning ₹3.5 LPA",
          after: "Data Analyst at Global Financial Services Firm, ₹9.2 LPA",
          body: "Learning to automate SQL queries with Generative AI set me apart from other candidates. SkillSha's mentors conducted 3 realistic technical mock interviews that prepared me for every tricky database question. Truly transformed my career.",
          result: "162% hike, landed role in Noida Sector 62"
        },
        {
          name: "Kunal P. (Bengaluru)",
          before: "Fresh Engineering Graduate with no portfolio",
          after: "Analytics Engineer at SaaS Scale-Up, ₹10 LPA",
          body: "Most bootcamps teach only basic Excel. SkillSha taught us Google BigQuery, advanced DAX, Python, and LangChain agents. Having a verifiable GitHub repository with live dashboards made recruiters reach out to me directly on LinkedIn.",
          result: "Placed within 40 days of graduation"
        }
      ],
      enrollment: [
        { step: "Step 1", title: "Schedule a Free Counseling Call", bullets: ["Connect with a senior analytics advisor to review your career background", "Understand curriculum tracks, live schedule options & payment plans", "Get personalized roadmap advice with no obligation"] },
        { step: "Step 2", title: "Review Syllabus & Prerequisites", bullets: ["Receive detailed 10-module curriculum breakdown and tool checklist", "Zero prior coding required: beginner-friendly preparatory resources provided"] },
        { step: "Step 3", title: "Select Your Cohort Schedule", bullets: ["Weekday Evening Batches: 8:00 PM – 10:00 PM for working professionals", "Weekend Cohorts: Saturday & Sunday intensive workshops for students"] },
        { step: "Step 4", title: "Complete Enrollment & Cloud Lab Access", bullets: ["Transparent fee: ₹21,500 + GST = ₹25,370 with 0% interest EMI options", "Instant credentials to student portal, Discord community & cloud lab credits"] },
        { step: "Step 5", title: "Begin Your Analytics Transformation", bullets: ["Attend cohort orientation and meet your lead mentors", "Kick off Milestone 1: Foundations of Data & Modern Analytics Ecosystem"] }
      ],
      quickFacts: [
        "Duration: 6-7 Months (150+ hours of content)",
        "Format: 90+ Live Interactive Sessions + Hands-On Builder Labs",
        "Tools Mastered: 15+ Enterprise Tools (SQL, Power BI, Tableau, Python, Gen AI)",
        "Tuition Fee: ₹21,500 + 18% GST (Total ₹25,370)",
        "EMI Options: Starting at ₹4,622/month for 6 months",
        "Placement: Dedicated Career & Placement Assistance, 350+ Hiring Partners",
        "Certification: Industry-Recognized Data Analytics with Gen AI Certificate",
        "Physical Centre: D-34, Sector - 2, Noida, Uttar Pradesh (Near Sec 16 & 15 Metro)",
        "Online Mode: Live Interactive Batches across India with direct mentor support"
      ],
      disclaimer: "Disclaimer: Employment outcomes depend on individual student participation, portfolio project execution, and hiring partner selection processes. SkillSha provides comprehensive training, portfolio mentorship, and interview preparation to maximize placement success."
    },
    faqs: [
      {
        q: "What is the fee for the Data Analytics Course with Gen AI?",
        a: "The program fee is ₹21,500 + 18% GST (₹3,870), bringing the total to ₹25,370. Flexible 0% interest EMI options are available starting at ₹4,622/month for 6 months."
      },
      {
        q: "Do I need prior coding or mathematics background to join?",
        a: "No prior programming or computer science experience is required. The curriculum begins with fundamental data concepts and spreadsheet basics before progressing into SQL, Python, and Generative AI workflows."
      },
      {
        q: "How does this course differ from generic data analytics courses?",
        a: "Unlike traditional programs focusing purely on static spreadsheets, Skillsha integrates Generative AI into every module. Learners use LLMs to generate and debug SQL queries, automate EDA, build AI query bots, and draft executive reports."
      },
      {
        q: "What tools and software are taught in this program?",
        a: "You will master 15+ industry tools including PostgreSQL, MySQL, Google BigQuery, Microsoft Power BI, Tableau Desktop, Advanced Excel, Python, Pandas, NumPy, Scikit-learn, Matplotlib, Seaborn, ChatGPT, Claude, and LangChain."
      },
      {
        q: "Is Skillsha's physical centre open for in-person visits?",
        a: "Skillsha operates its sole national learning centre in Noida at D-34, Sector - 2, Noida - 201301 (near Noida Sector 16 and 15 Metro Station). For learners in other cities like Pune, Bangalore, and Mumbai, classes run via live interactive online batches."
      },
      {
        q: "What capstone projects will I build during the program?",
        a: "Students complete 3 production-grade capstone projects: an E-Commerce Retention & LTV Engine, a FinTech Loan Default Risk & Credit Assessment Pipeline, and a Supply Chain Delay Forecasting & Root-Cause Engine."
      },
      {
        q: "What starting salary can a fresher expect after completing this course?",
        a: "A fresher data analyst in India can realistically expect a starting salary between ₹3–6 LPA. Candidates with strong project portfolios and sharp SQL skills frequently target ₹6–10 LPA, while experienced switchers reach ₹12L+ LPA."
      },
      {
        q: "Does Skillsha provide placement assistance?",
        a: "Yes, Skillsha provides dedicated career and placement assistance including 1-on-1 resume reviews, GitHub portfolio optimization, mock technical interviews, and connections to corporate hiring drives across 350+ hiring partners."
      },
      {
        q: "How many live sessions and content hours are included?",
        a: "The course includes 150+ hours of content and 90+ live interactive sessions delivered by senior industry practitioners who solve real-world datasets in real time."
      },
      {
        q: "What certification do I receive upon graduation?",
        a: "Graduates earn an industry-recognized Certificate of Completion in Data Analytics with Gen AI, featuring unique verifiable digital credentials and QR validation for LinkedIn and corporate resumes."
      },
      {
        q: "What are the batch timings and schedules?",
        a: "We offer both weekday evening batches (8:00 PM – 10:00 PM) designed for working professionals and weekend cohorts designed for college students. All live sessions are recorded for lifetime review."
      },
      {
        q: "How can I enroll or speak with an admissions advisor?",
        a: "You can click 'Talk to Program Advisor' anywhere on the page to book a 1-on-1 counseling call. Our academic advisors will assess your background, explain curriculum tracks, and guide you through enrollment."
      }
    ]
  },
  "digital-marketing-with-gen-ai": {
    title: "Digital Marketing with Gen AI",
    certificateTitle: "Digital Marketing with Gen AI",
    typewriter: ["Gen AI Marketing", "Meta & Google Ads", "AI Content Engines", "Automation Funnels", "Data-Driven Growth"],
    description: "Master the future of marketing. Combine core growth marketing strategies with Generative AI tools to build high-converting ad engines, automate campaign copy, optimize landing pages, and scale brand distribution.",
    duration: "24 Weeks",
    salary: "₹ 9.5 LPA",
    liveSessions: "45+ hrs",
    projects: "12+",
    milestoneWord: "Ten",
    milestones: [
      {
        number: 1,
        title: "Digital Marketing Fundamentals + AI Basics (Weeks 1-2)",
        modules: [
          {
            title: "Fundamentals & Basics",
            icon: "psychology",
            color: "orange",
            bullets: [
              { title: "What is digital marketing in 2024?", desc: "Core growth strategies", icon: "help" },
              { title: "How has marketing changed with Gen AI?", desc: "Shift in industry standards", icon: "bolt" },
              { title: "Career paths and opportunities in digital marketing", desc: "Key roles and requirements", icon: "trending_up" },
              { title: "Setting up AI tools for marketing workflows", desc: "Setting up Claude & ChatGPT accounts", icon: "settings" },
              { title: "Understanding AI's role as a tool, not a replacement", desc: "Ethical prompting guidelines", icon: "check_circle" }
            ]
          }
        ]
      },
      {
        number: 2,
        title: "Content Marketing + AI-Powered Content Creation (Weeks 3-4)",
        modules: [
          {
            title: "Content Marketing Strategy",
            icon: "article",
            color: "blue",
            bullets: [
              { title: "Building content strategies that convert", desc: "Funnel layouts and models", icon: "filter_alt" },
              { title: "Writing for search engines and humans", desc: "Balancing user intent and SEO", icon: "edit_note" },
              { title: "Using AI to scale content production without losing quality", desc: "Scale strategies with LLMs", icon: "text_snippet" },
              { title: "Content calendars and distribution", desc: "Channel distribution plans", icon: "calendar_today" },
              { title: "Measuring content performance", desc: "CTR, conversion rates & metrics", icon: "analytics" }
            ]
          }
        ]
      },
      {
        number: 3,
        title: "SEO Mastery for Global Markets (Weeks 5-6)",
        modules: [
          {
            title: "Global Search Engine Optimization",
            icon: "query_stats",
            color: "rose",
            bullets: [
              { title: "Technical SEO fundamentals", desc: "Indexing, sitemaps and speed checks", icon: "bolt" },
              { title: "Keyword research using AI and traditional methods", desc: "SEMrush and keyword clustering", icon: "search" },
              { title: "Competitor analysis and market positioning", desc: "Spying on organic strategies", icon: "find_in_page" },
              { title: "Link-building and domain authority", desc: "Acquiring high-quality links", icon: "link" },
              { title: "International SEO considerations", desc: "Hreflang and global CDNs", icon: "public" }
            ]
          }
        ]
      },
      {
        number: 4,
        title: "Social Media Marketing Worldwide (Weeks 7-8)",
        modules: [
          {
            title: "Social Platforms & Distribution",
            icon: "groups",
            color: "violet",
            bullets: [
              { title: "Platform-specific strategies (LinkedIn, Instagram, Facebook, TikTok, Twitter/X)", desc: "Organic and profile setups", icon: "share" },
              { title: "Community management and engagement", desc: "Growing and nurturing audiences", icon: "chat" },
              { title: "Content creation and scheduling", desc: "Automating publication loops", icon: "schedule" },
              { title: "Paid social advertising", desc: "Boosting and amplifying organic reach", icon: "campaign" },
              { title: "Using AI for trend analysis and content optimization", desc: "Tuning assets based on data", icon: "trending_up" }
            ]
          }
        ]
      },
      {
        number: 5,
        title: "Paid Advertising Mastery (Weeks 9-10)",
        modules: [
          {
            title: "Google & Meta Advertising",
            icon: "ads_click",
            color: "indigo",
            bullets: [
              { title: "Google Search Ads and display advertising", desc: "Keyword bids and asset groups", icon: "search" },
              { title: "Performance marketing fundamentals", desc: "Understanding unit economics", icon: "payments" },
              { title: "Facebook and Instagram advertising at scale", desc: "Warm and cold targeting funnels", icon: "photo_library" },
              { title: "YouTube advertising strategies", desc: "Bumper and skippable videography", icon: "movie" },
              { title: "Budget optimization and ROI tracking", desc: "Scaling high-performing creatives", icon: "trending_up" },
              { title: "AI for predictive campaign performance", desc: "Simulating ad test splits", icon: "psychology" }
            ]
          }
        ]
      },
      {
        number: 6,
        title: "Email Marketing & Marketing Automation (Weeks 11-12)",
        modules: [
          {
            title: "Lifecycle & Email Channels",
            icon: "email",
            color: "teal",
            bullets: [
              { title: "Building engaged email lists", desc: "Opt-ins and lead magnet designs", icon: "list" },
              { title: "Segmentation and personalization", desc: "Tuning emails based on user tags", icon: "person" },
              { title: "Email sequences and automation", desc: "Welcome loops and winbacks", icon: "loop" },
              { title: "A/B testing and optimization", desc: "Optimizing subject headers & CTR", icon: "check" },
              { title: "Marketing automation platforms globally", desc: "Configuring HubSpot & Klaviyo", icon: "settings" }
            ]
          }
        ]
      },
      {
        number: 7,
        title: "Analytics, Data & AI-Driven Decisions (Weeks 13-14)",
        modules: [
          {
            title: "GA4, Tags & Attribution",
            icon: "analytics",
            color: "amber",
            bullets: [
              { title: "Google Analytics 4 mastery", desc: "Custom tags, audiences & paths", icon: "analytics" },
              { title: "Data interpretation for strategic decisions", desc: "Translating traffic to ROI sheets", icon: "table_chart" },
              { title: "Creating dashboards and reports", desc: "Google Looker Studio reporting", icon: "dashboard" },
              { title: "Predictive analytics with machine learning", desc: "Modeling prospective churn trends", icon: "trending_up" },
              { title: "Converting data into actionable insights", desc: "Presenting updates to stakeholders", icon: "article" }
            ]
          }
        ]
      },
      {
        number: 8,
        title: "AI Integration & Advanced Workflows (Weeks 15-16)",
        modules: [
          {
            title: "Automations, Agents & Workflows",
            icon: "timeline",
            color: "emerald",
            bullets: [
              { title: "Comprehensive AI toolkit for marketers", desc: "Prompt library schemas", icon: "terminal" },
              { title: "Automating routine tasks", desc: "Connecting scraping tools via Make.com", icon: "loop" },
              { title: "Customer journey mapping with AI", desc: "Simulating user flow conversion", icon: "map" },
              { title: "Chatbots and conversational marketing", desc: "Configuring CRM answer bots", icon: "chat" },
              { title: "Ethical AI in marketing", desc: "Copyright compliance protocols", icon: "gavel" }
            ]
          }
        ]
      },
      {
        number: 9,
        title: "Portfolio & Career Preparation (Week 17)",
        modules: [
          {
            title: "Resume, GitHub & Mentorship",
            icon: "business_center",
            color: "violet",
            bullets: [
              { title: "Polishing your digital marketing portfolio", desc: "Showcasing live campaign audits", icon: "photo_library" },
              { title: "GitHub portfolio presentation", desc: "Storing automation scripts & sheets", icon: "terminal" },
              { title: "Interview preparation for global companies", desc: "Mock panels with growth leads", icon: "groups" },
              { title: "Salary negotiation strategies", desc: "Maximizing retainer contract sizes", icon: "payments" }
            ]
          }
        ]
      },
      {
        number: 10,
        title: "Capstone Project (Weeks 18-24)",
        modules: [
          {
            title: "Real-World Campaign Execution",
            icon: "handshake",
            color: "orange",
            bullets: [
              { title: "Real-world client project", desc: "Deploying active live ads budgets", icon: "payments" },
              { title: "Complete campaign management", desc: "Taking client requirements to execution", icon: "timeline" },
              { title: "Strategy to execution", desc: "Delivering qualified conversions", icon: "check_circle" },
              { title: "Team collaboration", desc: "Using Slack, Notion and Figma shares", icon: "groups" },
              { title: "Post-campaign analysis and reporting", desc: "Presenting metrics to client panels", icon: "article" }
            ]
          }
        ]
      }
    ],
    faqs: [
      { q: "Do I need prior marketing experience for this Digital Marketing Course?", a: "Not at all. Our Digital Marketing Course is designed for complete beginners. We start from fundamentals and build up. Even professionals from other fields succeed because the curriculum is structured logically. Prior experience is helpful but not required." },
      { q: "How much time should I dedicate weekly to this Digital Marketing Course?", a: "We recommend 5-6 hours per week for live classes plus assignments. If you're self-paced, you can distribute this however you like. Most people complete the Digital Marketing Course in 6 months, but can accelerate or extend based on schedule." },
      { q: "Will this Digital Marketing Course help me get a job internationally?", a: "Yes. The skills taught in our Digital Marketing Course are universally applicable. Graduates work for international brands, multinationals, and digital agencies worldwide. However, visa requirements depend on specific country policies—our role is training you to be job-ready." },
      { q: "Is AI going to replace me after I learn this Digital Marketing Course?", a: "No. AI is a tool, not a replacement. This Digital Marketing Course teaches you to leverage AI for better work. Good marketers become better with AI; mediocre marketers stay mediocre. You'll learn when to use AI and when to use human judgment—that's the real skill." },
      { q: "What if I want to specialize in one area after the Digital Marketing Course?", a: "Perfect. Our Digital Marketing Course teaches everything, but you can deepen any specialty. Many graduates take additional certifications in their chosen area (advanced SEO, performance marketing, etc.). We provide guidance on specialization paths." },
      { q: "Is the certification from this Digital Marketing Course recognized by employers?", a: "Yes. Skillsha's certificate is recognized globally by companies hiring digital marketers. More importantly, your portfolio of real projects speaks louder than any certificate. Employers care about what you can do, and our Digital Marketing Course ensures you can do real work." },
      { q: "What's the refund policy for this Digital Marketing Course?", a: "7-day money-back guarantee if you're unsatisfied after the first week. After 7 days, we offer course pause options but don't refund (since the content has value regardless of completion)." },
      { q: "Can I access the Digital Marketing Course materials after completion?", a: "Yes. You get lifetime access to course materials and all future updates. As digital marketing evolves, we update content, and you benefit from those updates forever." },
      { q: "Will this Digital Marketing Course make me independent for freelancing?", a: "Yes. Many Digital Marketing Course graduates become successful freelancers or agency owners. The practical skills and portfolio enable freelance work. Some prefer employment, others prefer freelance freedom—both are viable paths." },
      { q: "How does this Digital Marketing Course differ from free resources online?", a: "Free resources are scattered, inconsistent, and outdated. Our Digital Marketing Course is structured, current, taught by active professionals, includes projects, and offers placement support. Plus, the discipline of a formal course ensures you actually complete it." },
      { q: "Can I get a job while taking this Digital Marketing Course?", a: "Yes. Many students work part-time or full-time while taking our Digital Marketing Course. The flexible self-paced option works for employed professionals. You're learning skills that help your current job too." },
      { q: "What's the time commitment to get placed after this Digital Marketing Course?", a: "Average is 30-45 days from course completion to job offer. We actively help with placement during the course (mock interviews, portfolio building), so you're interview-ready on day one after completing the Digital Marketing Course." }
    ],
    portfolioProjects: [
      {
        milestone: 1,
        codename: "AURA",
        tagline: "Build Your AI Content Machine",
        description: "Develop a custom-tailored prompt library for generating ad copy hooks, email drip sequences, and blog posts with high CTR ratings.",
        bg: "#F9C5C0",
        shape: "star4"
      },
      {
        milestone: 2,
        codename: "ECHO",
        tagline: "Deploy a Live AI Campaign Funnel",
        description: "Build an optimized landing page, deploy Meta ads with AI creative tools, and set up tracking analytics for conversion optimization.",
        bg: "#C5E3F9",
        shape: "diamond"
      },
      {
        milestone: 3,
        codename: "NEXUS",
        tagline: "Automate Growth Workflows",
        description: "Set up multi-step automated marketing pipelines connecting scraping tools, LLMs, and social posting systems.",
        bg: "#D4F1C5",
        shape: "hexburst"
      }
    ],
    flagshipContent: {
      heroSubtext: "Ready to build a global career in digital marketing? Skillsha's Digital Marketing Course is designed for professionals worldwide who want to master modern marketing strategies powered by generative AI.\n\nThis isn't outdated training from 2015. This is a comprehensive Digital Marketing Course that combines proven marketing fundamentals with cutting-edge Gen AI tools that top companies are using right now in 2024 and beyond.\n\nWhether you're in North America, Europe, Asia, or anywhere globally, digital marketing jobs are in high demand. The challenge? Most Digital Marketing Training still teaches traditional methods. Skillsha bridges that gap by integrating AI into every aspect of your Digital Marketing Course.\n\nLimited Time Offer: 50% Discount + Cashback + 0% Interest EMI Available Worldwide",
      whyChooseList: {
        placement: [
          "Direct introductions to 350+ hiring companies globally",
          "Mock interviews with industry professionals from top companies",
          "Resume optimization for international job applications",
          "LinkedIn profile building for global visibility",
          "Portfolio reviews that impress international recruiters"
        ],
        ai: [
          "ChatGPT for content creation and strategy",
          "DALL-E and Midjourney for visual content at scale",
          "Predictive analytics with AI",
          "Marketing automation powered by machine learning",
          "Personalization at scale using AI"
        ],
        trainers: [
          { name: "Mr. Ibaad", "img": "", exp: "12+ Yrs Exp", title: "Performance Marketing Specialist", bullets: ["Experience: 12+ years in SEM and conversion optimization", "Specialization: Google Ads, paid search, ROI optimization", "Global Work: Managed campaigns across USA, UK, Germany, India, and Southeast Asia", "Companies: Has worked with 50+ brands globally, from startups to enterprises", "Expertise: Performance marketing that delivers measurable results"], quote: "Ibaad breaks down complex bidding strategies into actionable steps" },
          { name: "Mr. Akshay Mishra", "img": "", title: "Social Media & Brand Strategy Expert", bullets: ["Experience: 10+ years in social media marketing and brand building", "Specialization: Content strategy, community building, viral marketing", "Global Work: Managed international campaigns for lifestyle and tech brands", "Companies: Built social presence for brands across multiple continents", "Expertise: Creating engaged communities and brand visibility at scale"], quote: "Mr. Akshay's real-world examples are incredibly practical" },
          { name: "Ms. Hema", "img": "", title: "Email & Marketing Automation Expert", bullets: ["Experience: 6+ years in email marketing and marketing automation", "Specialization: Email funnels, customer lifecycle marketing, automation", "Global Work: Expert with international marketing automation platforms", "Companies: Helped businesses automate customer engagement globally", "Expertise: Building scalable marketing systems with automation"], quote: "Hema teaches conversion psychology through email" }
        ],
        pricing: [
          "Regular price: ₹30,000 / approximately $360 USD / €330 EUR equivalent",
          "Special discount: ₹15,000 / $180 USD / €165 EUR (50% off)",
          "Additional cashback: ₹2,000 / $24 USD / €22 EUR",
          "0% Interest EMI available worldwide",
          "No hidden charges, transparent pricing",
          "We keep costs low because we believe quality digital marketing education shouldn't be expensive."
        ]
      },
      differences: [
        {
          title: "1. Real-World, Globally-Relevant Projects",
          bullets: [
            "Launch a complete ad campaign (from strategy to execution)",
            "Create an SEO-optimized content strategy",
            "Build an email marketing funnel with automation",
            "Develop a social media growth strategy",
            "Create AI-powered content workflows",
            "Run live marketing experiments with real results"
          ]
        },
        {
          title: "2. GitHub Portfolio for Technical Marketers",
          bullets: [
            "Marketing automation scripts",
            "Analytics dashboards",
            "Data analysis tools",
            "Competitive intelligence frameworks",
            "Custom marketing solutions"
          ]
        },
        {
          title: "3. Industry-Recognized Certification",
          bullets: [
            "Our Digital Marketing Course certification is respected globally. We've designed it to meet international standards and is recognized by companies worldwide actively hiring digital marketers."
          ]
        },
        {
          title: "4. Live Campaign Experience",
          bullets: [
            "You won't just watch campaigns. During this Digital Marketing Course, you'll run actual marketing campaigns with real budgets. This means:",
            "You see what actually converts",
            "You troubleshoot real problems",
            "You build confidence before your first job",
            "You have case studies for interviews"
          ]
        }
      ],
      skills: [
        {
          category: "Content & Strategy Skills",
          list: [
            "SEO-optimized content creation",
            "Social media content strategy",
            "Copywriting for ads and emails",
            "Using AI for content ideation and creation",
            "Content planning and calendars",
            "Video content for YouTube and social platforms"
          ]
        },
        {
          category: "Technical Marketing Skills",
          list: [
            "Google Analytics 4 setup and analysis",
            "Conversion tracking across platforms",
            "Google Tag Manager basics",
            "Marketing automation platform setup",
            "Analytics dashboard creation",
            "Data interpretation and reporting"
          ]
        },
        {
          category: "Strategic Marketing Skills",
          list: [
            "Complete digital marketing strategy development",
            "Competitor analysis and benchmarking",
            "Audience research and buyer personas",
            "Customer journey mapping",
            "ROI calculation and reporting",
            "Budget allocation across channels"
          ]
        },
        {
          category: "Advertising Skills",
          list: [
            "Google Ads (Search, Display, Shopping, YouTube)",
            "Facebook and Instagram advertising",
            "LinkedIn advertising for B2B",
            "Campaign structure and optimization",
            "A/B testing and experimentation",
            "Paid keyword strategy and bidding"
          ]
        },
        {
          category: "Platform-Specific Skills",
          list: [
            "LinkedIn for B2B and professional marketing",
            "Instagram for visual storytelling",
            "Facebook for audience targeting at scale",
            "YouTube for content marketing",
            "Email platforms and marketing automation",
            "Social media scheduling and management"
          ]
        },
        {
          category: "AI-Powered Skills",
          list: [
            "ChatGPT for content and strategy",
            "DALL-E and visual AI for graphics",
            "AI-powered SEO tools",
            "Predictive analytics",
            "Marketing automation with AI",
            "Ethical AI usage in campaigns"
          ]
        }
      ],
      placement: {
        during: [
          "Week 4: Career counseling and job market orientation",
          "Week 8: Resume and LinkedIn profile optimization",
          "Week 12: Mock interview with industry professional",
          "Week 16: Portfolio review and feedback",
          "Week 20: Final mock interview and confidence building"
        ],
        after: [
          "Your profile added to our global job portal",
          "2-3 job matches sent weekly based on your preferences",
          "Direct referral to 20-30 companies matched to your skills",
          "Weekly job discussion sessions",
          "Updated interview question bank",
          "Ongoing career guidance and support"
        ],
        network: [
          "Fast-growing startups seeking digital talent",
          "Global tech companies expanding teams",
          "Digital agencies with permanent roles",
          "E-commerce companies scaling marketing",
          "SaaS companies in growth mode",
          "Fortune 500 companies with digital divisions"
        ]
      },
      careers: {
        roles: [
          { title: "Digital Marketing Executive/Specialist", salary: "$2,500-$4,000/month globally", duties: "Campaign management, content creation, social media", availability: "Every major market globally" },
          { title: "SEO Specialist", salary: "$3,000-$4,500/month", duties: "Keyword research, content optimization, ranking strategy", availability: "Every country with digital economy" },
          { title: "Content Marketing Manager", salary: "$2,800-$3,800/month", duties: "Blog strategy, content planning, performance tracking", availability: "Tech hubs, startups, established companies" },
          { title: "Paid Ads Specialist", salary: "$3,000-$4,500/month", duties: "Campaign setup, optimization, ROI management", availability: "Agencies, e-commerce, SaaS companies globally" },
          { title: "Email Marketing Specialist", salary: "$2,500-$3,500/month", duties: "Email campaigns, list management, automation", availability: "E-commerce, subscription services, B2C brands" },
          { title: "Social Media Manager", salary: "$2,500-$4,000/month", duties: "Community management, content, engagement", availability: "Agencies, startups, brands worldwide" },
          { title: "Growth Marketing Manager", salary: "$3,500-$5,500/month", duties: "Growth experiments, user acquisition, scaling", availability: "High-growth startups, tech companies" }
        ],
        growth: [
          "Year 1-2: Specialize in one area (SEO, paid ads, content, etc.)",
          "Year 3-4: Senior specialist or team lead (managing 3-5 people)",
          "Year 5+: Manager, director, or transition to agency ownership"
        ],
        salaryGrowth: [
          "After 1 year: 20-30% increase typical",
          "After 3 years: 2-3x your starting salary",
          "After 5 years: Experienced professionals earn $8,000-$15,000+/month globally"
        ]
      },
      pricingDetail: {
        rows: [
          { cost: "Regular course fee", amount: "₹30,000" },
          { cost: "50% special discount", amount: "₹15,000" },
          { cost: "Bonus cashback", amount: "₹2,000" },
          { cost: "Your final investment", amount: "₹13,000" }
        ],
        installments: [
          "3-month plan: ₹4,500/month (₹13,500 total)",
          "6-month plan: ₹2,300/month (₹13,800 total)",
          "No hidden fees, transparent pricing",
          "Works worldwide with multiple payment gateways"
        ],
        discounts: [
          "Enrolling 3+ people? Additional 10% discount per person",
          "Perfect for team upskilling",
          "Volume pricing available"
        ],
        includes: [
          "24 weeks (6 months) of structured training",
          "Live classes with industry experts",
          "Recorded sessions for flexibility",
          "Complete course materials and resources",
          "Real-world projects and campaigns",
          "10+ mock interviews with professionals",
          "Portfolio review and optimization",
          "GitHub portfolio building",
          "Industry-recognized certificate",
          "100% placement support",
          "Lifetime access to updates",
          "Alumni community and network",
          "Personal mentorship",
          "Job interview preparation"
        ]
      },
      stories: [
        { name: "Sarah M. (United States)", before: "Customer service representative, $32,000/year", after: "Digital Marketing Manager at SaaS startup, $52,000/year", body: "The Digital Marketing Course gave me structured knowledge I couldn't find elsewhere. Within 45 days of finishing, I was hired by a fast-growing startup. The practical projects were invaluable—I had real campaign examples in my portfolio. Now I manage a $500k annual ad budget.", result: "63% salary increase, remote work opportunity" },
        { name: "Amit K. (India)", before: "B.Tech graduate, struggling with direction", after: "Content Marketing Manager at lifestyle brand, ₹45,000/month", body: "I was lost after college. This Digital Marketing Course showed me a clear career path. The AI modules specifically impressed my employer—they saw I could use modern tools effectively. Six months after completion, I got promoted.", result: "Clear career trajectory, salary growing annually" },
        { name: "Lisa T. (Germany)", before: "Career changer from finance, €40,000/year", after: "Performance Marketing Manager at e-commerce company, €58,000/year", body: "The Digital Marketing Training was intense but worth every euro. The trainers explained complex concepts clearly. I landed a role within 2 months. My finance background combined with marketing skills made me valuable. Now leading a team.", result: "Career switch successful, 45% salary increase" },
        { name: "Rajesh P. (Southeast Asia)", before: "Digital marketer using outdated strategies, uncertain about AI", after: "Growth Marketer, agency, 2x salary increase", body: "I was worried AI would replace my job. This Digital Marketing Course showed me how to leverage it instead. Learned tools like ChatGPT, predictive analytics, marketing automation. Got promoted within a year, now leading digital strategy.", result: "Career security, significant salary increase, promotion" }
      ],
      enrollment: [
        { step: "Step 1", title: "Free Consultation Call", bullets: ["Schedule with our course advisor (5-minute online form)", "Discuss your goals and background", "Learn about format options", "Clarify payment plans for your region", "No pressure, no commitment"] },
        { step: "Step 2", title: "Take the Free Assessment", bullets: ["20-minute evaluation", "Understand your current knowledge", "Identify your learning goals", "Get personalized recommendations", "Learn which course format suits you best"] },
        { step: "Step 3", title: "Choose Your Learning Format", bullets: ["Live Interactive Sessions: Real-time classes with trainers, Direct interaction with instructors, Group learning and networking, Q&A during sessions, Ideal for accountability and interaction", "Self-Paced with Recorded Sessions: Watch sessions whenever you want, Learn at your speed, Weekly live doubt-clearing (optional), More flexible for busy professionals, Complete in 3-6 months"] },
        { step: "Step 4", title: "Complete Enrollment", bullets: ["Choose payment plan", "Sign course agreement", "Receive login credentials", "Get start date confirmation"] },
        { step: "Step 5", title: "Begin Your Digital Marketing Course", bullets: ["Access course platform", "Download materials", "Join community", "Attend orientation", "Start learning!"] }
      ],
      quickFacts: [
        "Duration: 24 weeks (adjustable based on learning pace)",
        "Format: Live or self-paced, both equally effective",
        "Cost: 50% discount available (₹13,000 / ~$156 USD / ~€145 EUR)",
        "Payment: 0% interest EMI option globally",
        "Placement: 100% support, 96% success rate",
        "Certificate: Industry-recognized worldwide",
        "Access: Lifetime course material access",
        "Mentorship: Personal guidance from trainers",
        "Community: Global network of marketers"
      ],
      disclaimer: "Disclaimer: Results vary based on individual effort, prior experience, and market conditions. While we maintain 96% placement rate, employment is not guaranteed. Course outcomes depend on active participation and commitment."
    }
  },
  "digital-marketing-noida": {
    title: "Digital Marketing Course in Noida with Gen AI",
    certificateTitle: "Digital Marketing with Gen AI",
    typewriter: ["Noida Growth Marketing", "Meta & Google Ads", "AI Content Engines", "NCR Campaigns", "Data-Driven Strategy"],
    description: "Master the future of marketing in Noida. Combine core growth marketing strategies with Generative AI tools to build high-converting ad engines, automate campaign copy, optimize landing pages, and scale brand distribution.",
    duration: "24 Weeks",
    salary: "₹ 9.5 LPA",
    liveSessions: "45+ hrs",
    projects: "12+",
    milestoneWord: "Ten",
    milestones: [
      {
        number: 1,
        title: "Digital Marketing Foundations + AI Basics (Weeks 1-2)",
        modules: [
          {
            title: "Foundations & Noida Market",
            icon: "psychology",
            color: "orange",
            bullets: [
              { title: "What digital marketing actually is (beyond buzzwords)", desc: "Core concepts", icon: "help" },
              { title: "Noida's digital marketing job market—what companies are hiring", desc: "Local hiring landscapes", icon: "location_on" },
              { title: "Gen AI fundamentals for marketers", desc: "Understanding the shift", icon: "bolt" },
              { title: "Setting up your AI tools for marketing", desc: "Workspace setups", icon: "settings" },
              { title: "Understanding the difference between AI automation and strategic thinking", desc: "Strategy vs output", icon: "check_circle" }
            ]
          }
        ]
      },
      {
        number: 2,
        title: "Content Marketing + AI-Powered Content Creation (Weeks 3-4)",
        modules: [
          {
            title: "Content Marketing Strategy",
            icon: "article",
            color: "blue",
            bullets: [
              { title: "Building a content strategy that converts", desc: "Funnel alignment", icon: "filter_alt" },
              { title: "Writing for search engines and humans", desc: "Readability and search rules", icon: "edit_note" },
              { title: "Using AI tools to accelerate content creation (without losing quality)", desc: "Scale strategies", icon: "text_snippet" },
              { title: "Content calendars and publishing schedules", desc: "Organizing distribution", icon: "calendar_today" },
              { title: "Measuring content performance with real metrics", desc: "Performance tracking", icon: "analytics" }
            ]
          }
        ]
      },
      {
        number: 3,
        title: "SEO Mastery for Noida & NCR Markets (Weeks 5-6)",
        modules: [
          {
            title: "Local & Technical SEO",
            icon: "query_stats",
            color: "rose",
            bullets: [
              { title: "Technical SEO that actually improves rankings", desc: "Site speed and indexing", icon: "bolt" },
              { title: "Keyword research using both traditional and AI methods", desc: "Noida and global terms", icon: "search" },
              { title: "Competitor analysis and differentiation", desc: "Noida competitor analysis", icon: "find_in_page" },
              { title: "Link-building strategies that work", desc: "Domain authority acquisition", icon: "link" },
              { title: "Local SEO for Noida and NCR businesses", desc: "GMB and local queries", icon: "location_on" }
            ]
          }
        ]
      },
      {
        number: 4,
        title: "Social Media Marketing + Community Building (Weeks 7-8)",
        modules: [
          {
            title: "Social Platforms & Listening",
            icon: "groups",
            color: "violet",
            bullets: [
              { title: "Platform-specific strategies (LinkedIn, Instagram, Facebook, Twitter/X)", desc: "Brand building", icon: "share" },
              { title: "Content creation and scheduling", desc: "Automating posts", icon: "schedule" },
              { title: "Community management and engagement", desc: "Direct interactions", icon: "chat" },
              { title: "Using AI for social listening and trend analysis", desc: "Scoping viral hooks", icon: "trending_up" },
              { title: "Paid social advertising with strategic AI optimization", desc: "Targeted campaigns", icon: "campaign" }
            ]
          }
        ]
      },
      {
        number: 5,
        title: "Paid Advertising Mastery (Google Ads & Facebook Ads) (Weeks 9-10)",
        modules: [
          {
            title: "Paid Ads & Bidding",
            icon: "ads_click",
            color: "indigo",
            bullets: [
              { title: "Google Search Ads fundamentals and advanced strategies", desc: "Bidding and keywords", icon: "search" },
              { title: "Performance marketing tactics", desc: "NCR ROI economics", icon: "payments" },
              { title: "Facebook and Instagram advertising", desc: "Creative targeting", icon: "photo_library" },
              { title: "Audience targeting and segmentation", desc: "Audience builders", icon: "groups" },
              { title: "ROI tracking and optimization", desc: "Maximizing budget spend", icon: "trending_up" },
              { title: "Using AI to predict ad performance", desc: "CTR forecasting", icon: "psychology" }
            ]
          }
        ]
      },
      {
        number: 6,
        title: "Email Marketing & Marketing Automation (Weeks 11-12)",
        modules: [
          {
            title: "Automation & Nurturing",
            icon: "email",
            color: "teal",
            bullets: [
              { title: "Building an email list that converts", desc: "Lead magnet structure", icon: "list" },
              { title: "Segmentation and personalization", desc: "Custom email paths", icon: "person" },
              { title: "Email sequences and automation", desc: "Welcome and winbacks", icon: "loop" },
              { title: "A/B testing and optimization", desc: "Subject and CTA experiments", icon: "check" },
              { title: "Using AI for subject line generation and send-time optimization", desc: "Optimizing delivery", icon: "settings" }
            ]
          }
        ]
      },
      {
        number: 7,
        title: "Analytics, Data & AI-Driven Decision Making (Weeks 13-14)",
        modules: [
          {
            title: "GA4 & Data interpretation",
            icon: "analytics",
            color: "amber",
            bullets: [
              { title: "Google Analytics 4 mastery", desc: "Tracking metrics", icon: "analytics" },
              { title: "Creating dashboards that matter", desc: "Visualizations", icon: "dashboard" },
              { title: "Data interpretation for non-technical people", desc: "Simple insights", icon: "table_chart" },
              { title: "Predictive analytics with AI", desc: "Modeling trends", icon: "trending_up" },
              { title: "Building reports that influence decisions", desc: "Decision tracking", icon: "article" }
            ]
          }
        ]
      },
      {
        number: 8,
        title: "AI Tools Integration & Advanced Workflows (Weeks 15-16)",
        modules: [
          {
            title: "Workflows & Automations",
            icon: "timeline",
            color: "emerald",
            bullets: [
              { title: "Comprehensive AI tool kit for digital marketers", desc: "Selecting the best LLMs", icon: "terminal" },
              { title: "Automating repetitive tasks", desc: "Make and Zapier connections", icon: "loop" },
              { title: "AI-powered customer journey mapping", desc: "Tracing conversions", icon: "map" },
              { title: "Building chatbots for customer engagement", desc: "Chat integrations", icon: "chat" },
              { title: "Ethical AI usage in marketing", desc: "Best practices", icon: "gavel" }
            ]
          }
        ]
      },
      {
        number: 9,
        title: "Portfolio & Career Preparation (Week 17)",
        modules: [
          {
            title: "Resume & Portfolio Preparation",
            icon: "business_center",
            color: "violet",
            bullets: [
              { title: "Polishing your digital marketing portfolio", desc: "Highlighting Noida case studies", icon: "photo_library" },
              { title: "GitHub portfolio for technical marketers", desc: "Publishing automation scripts", icon: "terminal" },
              { title: "Interview preparation and confidence building", desc: "Local mock panels", icon: "groups" }
            ]
          }
        ]
      },
      {
        number: 10,
        title: "Live Project & Capstone (Weeks 18-24)",
        modules: [
          {
            title: "Capstone Client Project",
            icon: "handshake",
            color: "orange",
            bullets: [
              { title: "Real client project (often resulting in actual work opportunities)", desc: "Noida client projects", icon: "payments" },
              { title: "Strategy development to execution", desc: "Campaign roadmap", icon: "timeline" },
              { title: "Team-based digital marketing campaigns", desc: "Group coordination", icon: "groups" },
              { title: "Post-campaign analysis and reporting", desc: "Final ROI sheets", icon: "article" }
            ]
          }
        ]
      }
    ],
    faqs: [
      { q: "Do I need prior marketing experience to join the Digital Marketing Course in Noida?", a: "Not at all. Our Digital Marketing Course in Noida is designed for complete beginners. Even if you're coming from a different field, we start from basics. That said, professionals with non-marketing backgrounds also benefit from learning modern AI-integrated strategies. The curriculum is structured for all levels." },
      { q: "Will the Digital Marketing Course in Noida help me get a job in Noida specifically?", a: "Yes, 60% of our Digital Marketing Course in Noida graduates get placed in Noida itself (tech parks in Sectors 62, 63, and corporate offices in Sector 18). Another 25% get placed in Delhi, and 15% in other NCR areas. Our placement network is strongest in Noida and NCR." },
      { q: "Is the AI component in the Digital Marketing Course in Noida replacing actual marketing skills?", a: "No. AI is a tool we're teaching you to use better. The Digital Marketing Course in Noida teaches you both marketing fundamentals and how to apply AI tools effectively. Real marketing strategy still requires human thinking. AI helps you execute faster, not think differently." },
      { q: "Can I take the Digital Marketing Course in Noida while working a full-time job?", a: "Yes. We offer both live and recorded session options. Many working professionals take 4-6 hours per week for our Digital Marketing Course in Noida and complete it in 6 months. Some accelerate and finish in 4 months. It's flexible." },
      { q: "What if I want to specialize in just one area (like SEO or Paid Ads)?", a: "Our Digital Marketing Course in Noida teaches everything, but you can certainly deepen your expertise in specific areas during the course. We have elective modules and advanced sessions. After completing the course, some graduates take additional specialized certifications." },
      { q: "Does the Digital Marketing Course in Noida certificate have value with employers in Noida and NCR?", a: "Yes. Skillsha's certificate is recognized by companies actively hiring in Noida and NCR. Plus, during the Digital Marketing Course in Noida, you build a portfolio of real work that's more impressive than any certificate. Employers care about what you can do, which we ensure through practical projects." },
      { q: "What's the refund policy if I'm not satisfied with the Digital Marketing Course in Noida?", a: "We offer a 7-day money-back guarantee. If you're not satisfied after attending the first week of the Digital Marketing Course in Noida, we'll refund your full investment. No questions asked. After 7 days, we offer to pause the course if you need a break, but refunds aren't applicable (since the content will have value regardless)." },
      { q: "Will learning AI tools in the Digital Marketing Course in Noida make me dependent on them?", a: "No. The Digital Marketing Course in Noida teaches you when to use AI and when to rely on human judgment. We emphasize that AI is a multiplier—good marketers become better marketers with AI. Poor marketers stay poor. You'll learn to think first, then use AI to execute faster." },
      { q: "How much time should I dedicate daily to the Digital Marketing Course in Noida?", a: "We recommend 3-4 hours per week for live classes plus 2-3 hours for assignments and projects. If you're self-paced, you can spread this however you like. Total commitment: 5-6 hours per week over 24 weeks (6 months) to complete the Digital Marketing Course in Noida properly." },
      { q: "Can I get a job abroad with this Digital Marketing Course in Noida certification?", a: "International job requirements vary, but the digital marketing skills taught in our Digital Marketing Course in Noida are universally applicable. Many graduates work for international brands or companies with offices in other countries. However, visa sponsorship and international positions depend on specific company policies—not just your certification." },
      { q: "What's the difference between Skillsha's Digital Marketing Course in Noida and other courses?", a: "Three things: (1) Our trainers actively practice what they teach—they're not just teachers, (2) We focus on AI integration, which most competitors don't, (3) Our placement support is structured and results-backed (96% placement rate). Compare this with generic online courses that teach outdated strategies." },
      { q: "Is the Digital Marketing Course in Noida updated regularly?", a: "Yes. Digital marketing changes fast. We update the Digital Marketing Course in Noida quarterly to reflect new tools, platforms, and AI capabilities. Alumni also get lifetime access to course updates, so your knowledge doesn't become obsolete." }
    ],
    portfolioProjects: [
      {
        milestone: 1,
        codename: "AURA",
        tagline: "Build Your Noida AI Content Machine",
        description: "Develop a custom prompt library for generating ad copy hooks, email drip sequences, and blog posts matching Noida agencies requirements.",
        bg: "#F9C5C0",
        shape: "star4"
      },
      {
        milestone: 2,
        codename: "ECHO",
        tagline: "Deploy a Live AI Campaign in NCR",
        description: "Build an optimized landing page, deploy Meta ads with AI creative tools, and set up tracking analytics for Noida local businesses.",
        bg: "#C5E3F9",
        shape: "diamond"
      },
      {
        milestone: 3,
        codename: "NEXUS",
        tagline: "Automate NCR Growth Workflows",
        description: "Set up multi-step automated marketing pipelines connecting scraping tools, LLMs, and social posting systems for Sector 62 tech hubs.",
        bg: "#D4F1C5",
        shape: "hexburst"
      }
    ],
    flagshipContent: {
      heroSubtext: "Are you looking to build a career in digital marketing? Skillsha's Digital Marketing Course in Noida is your answer. This isn't just any training program—it's a complete transformation journey that combines traditional digital marketing expertise with cutting-edge generative AI tools that shape today's marketing industry.\n\nNoida has become a hub for digital talent, and companies across NCR are actively hiring skilled digital marketers. The only problem? Most courses teach you outdated strategies. Our Digital Marketing Course in Noida bridges that gap by teaching you AI-powered marketing techniques that companies actually use right now.\n\nSpecial Offer: Get 50% Discount (₹15,000 instead of ₹30,000) + ₹2,000 Cashback + 0% Interest EMI Available",
      whyChooseList: {
        placement: [
          "Direct job introductions to 350+ hiring companies in NCR",
          "Mock interviews conducted by industry professionals",
          "Resume and portfolio reviews tailored to job market demands",
          "LinkedIn optimization workshops",
          "Job readiness assessment before placement"
        ],
        ai: [
          "ChatGPT, DALL-E, and specialized marketing AI that professionals use daily",
          "AI for faster campaign creation, better targeting, and smarter content strategy",
          "AI predictive modeling for performance marketing budgets"
        ],
        trainers: [
          { name: "Mr. Ibaad", "img": "", exp: "12+ Yrs Exp", title: "Performance Marketing Expert", bullets: ["12+ years in digital marketing", "Specialization: SEM (Search Engine Marketing) and conversion rate optimization", "Background: Worked with 50+ brands ranging from startups to Fortune 500 companies", "Key strength: He'll teach you how to make every rupee of ad spend count"], quote: "Ibaad explains complex bidding strategies in simple terms" },
          { name: "Mr. Akshay Mishra", "img": "", title: "Social Media & Brand Strategy Specialist", bullets: ["10+ years in social media marketing and brand building", "Specialization: Creating viral campaigns and building engaged communities", "Background: Has managed social media for lifestyle, tech, and e-commerce brands", "Key strength: Practical tactics that actually build brand presence on social platforms"], quote: "Mr. Akshay's case studies made everything click for me" },
          { name: "Ms. Hema", "img": "", title: "Email & Marketing Automation Expert", bullets: ["6+ years in email marketing and marketing automation", "Specialization: Building email funnels that convert and marketing automation workflows", "Background: Expert in platforms like Mailchimp, ActiveCampaign, HubSpot", "Key strength: Shows you how to nurture leads into paying customers"], quote: "Hema's email sequences taught me conversion psychology" }
        ],
        pricing: [
          "Regular Fee: ₹30,000",
          "Special Discount: ₹15,000 (50% Off)",
          "Bonus: ₹2,000 Cashback",
          "EMI Option: 0% Interest Available",
          "No hidden charges. No surprise fees. Just honest pricing.",
          "We save on overhead to keep prices affordable for Noida students."
        ]
      },
      differences: [
        {
          title: "1. Real-World Projects You'll Actually Build",
          bullets: [
            "A complete Facebook ad campaign for a real product (from strategy to execution)",
            "An SEO-optimized blog strategy and content calendar",
            "A full email marketing funnel with automation",
            "A YouTube channel growth strategy",
            "An AI-powered content creation workflow",
            "A social media analytics dashboard"
          ]
        },
        {
          title: "2. GitHub Portfolio Building",
          bullets: [
            "Marketing automation scripts",
            "Analytics dashboards",
            "Keyword research tools",
            "Competitive analysis frameworks"
          ]
        },
        {
          title: "3. Industry-Recognized Certification",
          bullets: [
            "Our Digital Marketing Course in Noida gives you a certification that Noida, Delhi, and NCR companies recognize. We've partnered with industry bodies to ensure our certification holds actual weight."
          ]
        },
        {
          title: "4. Live Campaigns—Learn by Doing",
          bullets: [
            "You won't just watch our trainers work. In our Digital Marketing Course in Noida, you'll run live marketing campaigns with real budgets and real results.",
            "You see what actually converts and what doesn't",
            "You learn to troubleshoot real campaign issues",
            "You build confidence before your first job"
          ]
        }
      ],
      skills: [
        {
          category: "Content Skills",
          list: [
            "Writing SEO-optimized blog posts",
            "Creating engaging social media content",
            "Copywriting for ads and emails",
            "Using AI for rapid content creation",
            "Content strategy and planning",
            "Video script writing for YouTube"
          ]
        },
        {
          category: "Technical Skills",
          list: [
            "Google Analytics 4 setup and analysis",
            "Google Search Console management",
            "Conversion tracking and implementation",
            "Tag Manager (GTM) basics",
            "Basic marketing automation setup",
            "Dashboard creation for performance tracking"
          ]
        },
        {
          category: "Strategy Skills",
          list: [
            "Building complete digital marketing strategies",
            "Competitor analysis and benchmarking",
            "Audience research and buyer persona creation",
            "Customer journey mapping",
            "ROI calculation and reporting",
            "Budget allocation across channels"
          ]
        },
        {
          category: "Advertising Skills",
          list: [
            "Google Ads (Search, Display, Shopping, YouTube)",
            "Facebook and Instagram advertising",
            "LinkedIn advertising for B2B",
            "Campaign structure and optimization",
            "A/B testing and experimentation",
            "Paid search keyword strategy"
          ]
        },
        {
          category: "Platform-Specific Skills",
          list: [
            "LinkedIn for professional marketing",
            "Instagram for visual storytelling",
            "Facebook for audience targeting",
            "YouTube for content marketing",
            "Email platforms and automation",
            "Social media scheduling and management"
          ]
        },
        {
          category: "AI-Powered Skills",
          list: [
            "ChatGPT for content ideation and creation",
            "DALL-E and Midjourney for visual content",
            "AI-powered SEO tools",
            "Predictive analytics with AI",
            "Marketing automation with AI",
            "Ethical AI usage in campaigns"
          ]
        }
      ],
      placement: {
        during: [
          "Week 4: Career counseling session about Noida's job market",
          "Week 8: Resume and LinkedIn profile optimization workshop",
          "Week 12: Mock interview round 1",
          "Week 16: Portfolio review with industry feedback",
          "Week 20: Mock interview round 2 (real feedback from actual hiring managers)"
        ],
        after: [
          "Your profile is added to our job portal (500+ active job openings)",
          "Dedicated placement coordinator sends you 2-3 job recommendations per week",
          "We forward your profile to 20-30 relevant companies directly",
          "You attend weekly job discussion sessions to practice interviews",
          "We provide updated interview question sets based on latest hiring trends",
          "Certificate and skill verification letters for employers"
        ],
        network: [
          "Growing startups in Noida Tech Park",
          "IT services companies in Sector 62",
          "E-commerce brands (Delhi-based, expanding to NCR)",
          "Agencies specializing in digital marketing services",
          "In-house marketing teams at mid-sized companies",
          "MNCs with digital transformation initiatives"
        ]
      },
      careers: {
        roles: [
          { title: "Digital Marketing Executive", salary: "₹2.5 - 3.5 Lakh/year", duties: "Campaign management, content creation, social media", availability: "Startups, agencies, e-commerce brands" },
          { title: "SEO Specialist", salary: "₹3 - 4.5 Lakh/year", duties: "Keyword research, content optimization, rank tracking", availability: "Digital agencies, SaaS companies, e-commerce" },
          { title: "Content Marketing Executive", salary: "₹2.8 - 3.8 Lakh/year", duties: "Blog writing, content calendar, content performance", availability: "Tech startups, B2B companies, publications" },
          { title: "Paid Ads Specialist (Google/Facebook Ads)", salary: "₹3 - 4 Lakh/year", duties: "Campaign setup, optimization, ROI tracking", availability: "Performance marketing agencies, e-commerce, SaaS" },
          { title: "Email Marketing Specialist", salary: "₹2.5 - 3.5 Lakh/year", duties: "Email campaigns, list management, automation", availability: "E-commerce, subscription services, B2C brands" },
          { title: "Social Media Manager", salary: "₹2.5 - 3.5 Lakh/year", duties: "Community management, content scheduling, engagement", availability: "Startups, agencies, brands, NGOs" },
          { title: "Growth Marketer/Growth Hacker", salary: "₹3.5 - 5 Lakh/year", duties: "Viral marketing, growth experiments, user acquisition", availability: "High-growth startups in Noida and NCR" },
          { title: "Marketing Analyst", salary: "₹3 - 4 Lakh/year", duties: "Data analysis, reporting, strategy recommendations", availability: "E-commerce, tech companies, consulting firms" }
        ],
        growth: [
          "Year 1-2: Specialist in one area (SEO, Paid Ads, Social Media, etc.)",
          "Year 3-4: Senior Specialist or Team Lead (managing 3-4 people)",
          "Year 5+: Marketing Manager, Campaign Director, or transition to agency leadership"
        ],
        salaryGrowth: [
          "After 2 years: ₹4-6 Lakh per year",
          "After 4 years: ₹6-10 Lakh per year",
          "After 6 years: ₹10-15 Lakh+ per year (in management roles)"
        ]
      },
      pricingDetail: {
        rows: [
          { cost: "Regular Course Fee", amount: "₹30,000" },
          { cost: "Special Discount (50% Off)", amount: "₹15,000" },
          { cost: "Bonus Cashback", amount: "₹2,000" },
          { cost: "Final Investment", amount: "₹13,000" }
        ],
        installments: [
          "3-month plan: ₹4,500/month (₹13,500 total)",
          "6-month plan: ₹2,300/month (₹13,800 total)",
          "No hidden fees, transparent pricing",
          "Works worldwide with multiple payment gateways"
        ],
        discounts: [
          "Enrolling 3+ people? Additional 10% discount per person",
          "Perfect for team upskilling in Noida",
          "Volume pricing available"
        ],
        includes: [
          "24 weeks of structured training (6 months)",
          "Access to all course materials and recordings",
          "Real-world project with live campaign management",
          "10+ mock interviews with industry professionals",
          "Portfolio review sessions",
          "GitHub portfolio building",
          "Industry-recognized certificate",
          "100% placement support with job introductions",
          "Lifetime access to updated course materials",
          "Alumni community access (Noida and NCR professionals)",
          "Personal mentorship from trainers",
          "Job interview preparation materials"
        ]
      },
      stories: [
        { name: "Priya M. (Noida)", before: "Working as a customer service executive, earning ₹2 Lakh/year", after: "Digital Marketing Executive at Sector 62 startup, earning ₹3.8 Lakh/year", body: "I was stuck in customer service with no technical skills. The Digital Marketing Course in Noida at Skillsha taught me everything from SEO to paid ads. Within 45 days of course completion, I got placed. The AI modules specifically helped me stand out.", result: "90% salary increase, promotion after 1 year" },
        { name: "Arjun K. (Greater Noida)", before: "B.Tech graduate struggling to find relevant work", after: "Content Marketing Specialist, Delhi brand, earning ₹3.2 Lakh/year", body: "I didn't know what digital marketing was when I started. By week 2 of the Digital Marketing Course in Noida, everything clicked. The content module was the game-changer. Now I manage content for a brand that reaches 500k people monthly.", result: "First job in his interest area, clear career path" },
        { name: "Neha S. (Sector 18, Noida)", before: "Freelancer doing basic social media, income unpredictable", after: "Social Media Manager at Fintech startup, earning ₹2.8 Lakh/year + bonus", body: "The structured curriculum of the Digital Marketing Course in Noida helped me move beyond just posting content. I learned strategy, analytics, and how to measure what actually works. I now manage social for a company targeting millennial investors.", result: "Stable income, health insurance, growth potential" },
        { name: "Rohit P. (Noida)", before: "Marketing professional stuck using outdated strategies", after: "Senior Digital Marketer at e-commerce brand, earning ₹5.5 Lakh/year", body: "The AI integration in the Digital Marketing Course in Noida was exactly what I needed. I was worried about automation replacing my job, but Skillsha showed me how to leverage AI. Got promoted faster than expected.", result: "50% salary increase, management opportunity" }
      ],
      enrollment: [
        { step: "Step 1", title: "Schedule a Free Consultation", bullets: ["Contact Skillsha's course counselor to discuss career goals", "Understand format options & payment plan", "Phone: +91 73030 82191 / +91 80907 25049, Email: info@skillsha.com"] },
        { step: "Step 2", title: "Take the Free Intro Assessment", bullets: ["Quick 20-minute evaluation to align goals", "Understand learning style preference", "Identify priority topics"] },
        { step: "Step 3", title: "Choose Your Learning Format", bullets: ["Option A: Instructor-Led Live Classes (Real-time classes, Batch size 15-20, personalized attention)", "Option B: Self-Paced with Recorded Sessions (Watch on schedule, weekly doubt-clearing, complete in 3-6 months)"] },
        { step: "Step 4", title: "Complete Enrollment Formalities", bullets: ["Pay enrollment fee (full or EMI option)", "Sign the course agreement", "Receive login credentials and start date"] },
        { step: "Step 5", title: "Begin Your Journey", bullets: ["Receive course materials & join WhatsApp/Discord community", "Meet your trainer and classmates", "Start with Module 1 (Foundations & AI basics)"] }
      ],
      quickFacts: [
        "Duration: 24 weeks (adjustable based on learning pace)",
        "Format: Live or self-paced, both equally effective",
        "Cost: 50% discount (₹13,000 final cost)",
        "Payment: 0% interest EMI option",
        "Placement: 100% support, 96% success rate",
        "Certificate: Industry-recognized worldwide",
        "Access: Lifetime course updates",
        "Mentorship: Personal guidance from trainers",
        "Community: Alumni network of NCR professionals"
      ],
      disclaimer: "Disclaimer: Results vary based on individual effort, prior experience, and market conditions. While we maintain 96% placement rate, employment is not guaranteed. Course outcomes depend on active participation and commitment."
    }
  },
  "digital-marketing": {
    title: "Digital Marketing",
    typewriter: ["Meta & Google Ads", "Growth Strategy", "Conversion Funnels", "Data Analytics"],
    description: "Build high-converting campaigns across Meta, Google, YouTube, and modern digital channels using data-driven marketing strategies and conversion rate optimization tools.",
    duration: "20 Weeks",
    salary: "₹ 8.9 LPA",
    liveSessions: "30+",
    projects: "10+",
    milestoneWord: "Nine",
    milestones: [
      {
        number: 1,
        title: "Growth Fundamentals & Copywriting",
        modules: [
          {
            title: "Marketing Strategy",
            icon: "query_stats",
            color: "orange",
            bullets: [
              { title: "Understanding modern funnels", desc: "(AARRR framework)", icon: "funnel_chart" },
              { title: "Customer acquisition cost", desc: "(CAC) and LTV metrics", icon: "payments" },
              { title: "Competitor research", desc: "and marketing channels", icon: "find_in_page" }
            ]
          },
          {
            title: "High-Converting Ad Copy",
            icon: "rate_review",
            color: "blue",
            bullets: [
              { title: "Writing hooks that convert", desc: "for Reels/Shorts", icon: "edit_note" },
              { title: "AIDA model framework", desc: "for landing page copies", icon: "text_snippet" },
              { title: "Designing high CTR creatives", desc: "using Canva/Figma", icon: "photo_library" }
            ]
          }
        ]
      }
    ],
    faqs: [
      { q: "Do I get to manage active budgets?", a: "Yes, the program includes live campaigns where you spend real (provided or personal client) budgets to verify performance." }
    ]
  },
  "data-science-ai": {
    title: "Data Science & AI",
    certificateTitle: "Data Science & AI",
    typewriter: ["Python for Data Science", "Machine Learning & Stats", "Gen AI & Prompt Engineering", "Vector DBs & RAG", "Data-Driven Decision Making"],
    description: "Want a career in data science? Skillsha's Data Science Course with Gen AI teaches you the skills companies are hiring for right now — Python, statistics, SQL, and machine learning — plus how to use AI tools like ChatGPT and Claude to work faster.",
    duration: "28 Weeks (6–7 Months)",
    salary: "₹ 12L+ LPA",
    liveSessions: "45+ hrs",
    projects: "12+",
    milestoneWord: "Ten",
    milestones: [
      {
        number: 1,
        title: "Data Science Foundations + AI Fundamentals (Weeks 1-2)",
        modules: [
          {
            title: "Data Science & AI Basics",
            icon: "psychology",
            color: "orange",
            bullets: [
              { title: "What is data science in 2026?", desc: "Core business analytics workflows", icon: "help" },
              { title: "Data science project lifecycle", desc: "From raw data to final deployment", icon: "autorenew" },
              { title: "Understanding Generative AI roles", desc: "ChatGPT and Claude as co-pilots", icon: "bolt" },
              { title: "Prompting foundations for analytics", desc: "Setting up custom LLM system rules", icon: "terminal" },
              { title: "Setting up development environments", desc: "Jupyter notebooks and VS Code", icon: "settings" }
            ]
          }
        ]
      },
      {
        number: 2,
        title: "Python for Data Science & AI (Weeks 3-5)",
        modules: [
          {
            title: "Python Programming Foundation",
            icon: "terminal",
            color: "blue",
            bullets: [
              { title: "Python syntax, lists, dictionaries", desc: "Control flows and standard scripts", icon: "code" },
              { title: "Writing custom analytical functions", desc: "Structuring reusable logic blocks", icon: "settings" },
              { title: "AI-assisted coding and debugging", desc: "Using AI to locate syntax and logic errors", icon: "bug_report" },
              { title: "File handling and CSV parsing", desc: "Reading and loading local datasets", icon: "folder" },
              { title: "Writing clean, PEP 8 standard code", desc: "Using linter setups with AI review", icon: "check_circle" }
            ]
          }
        ]
      },
      {
        number: 3,
        title: "Statistics, Probability & Mathematics (Weeks 6-8)",
        modules: [
          {
            title: "Mathematical Foundations",
            icon: "calculate",
            color: "rose",
            bullets: [
              { title: "Descriptive statistics", desc: "Mean, median, mode, variance, SD", icon: "analytics" },
              { title: "Probability distributions", desc: "Normal, binomial, Poisson models", icon: "show_chart" },
              { title: "Hypothesis testing", desc: "Z-test, T-test, ANOVA, and p-values", icon: "rule" },
              { title: "A/B testing workflows", desc: "Measuring feature conversion impacts", icon: "compare_arrows" },
              { title: "Linear algebra & calculus basics", desc: "Vectors, matrices, derivatives", icon: "functions" }
            ]
          }
        ]
      },
      {
        number: 4,
        title: "Data Wrangling, EDA & Visualization (Weeks 9-11)",
        modules: [
          {
            title: "Data Cleansing & EDA",
            icon: "bar_chart",
            color: "violet",
            bullets: [
              { title: "Pandas and NumPy libraries", desc: "Slicing, grouping, and matrix operations", icon: "table_rows" },
              { title: "Handling messy data", desc: "Imputing null values, handling outliers", icon: "cleaning_services" },
              { title: "Data visualization basics", desc: "Plotting with Matplotlib & Seaborn", icon: "pie_chart" },
              { title: "Exploratory Data Analysis (EDA)", desc: "Spotting correlations and patterns", icon: "find_in_page" },
              { title: "Storytelling with datasets", desc: "Formatting insights for business teams", icon: "article" }
            ]
          }
        ]
      },
      {
        number: 5,
        title: "Machine Learning & Predictive Analytics (Weeks 12-14)",
        modules: [
          {
            title: "Predictive Model Workflows",
            icon: "account_tree",
            color: "indigo",
            bullets: [
              { title: "Supervised vs Unsupervised learning", desc: "Scikit-Learn algorithms toolkit", icon: "balance" },
              { title: "Regression systems", desc: "Linear and polynomial regression models", icon: "trending_up" },
              { title: "Classification algorithms", desc: "Logistic regression, decision trees, random forests", icon: "split_screen" },
              { title: "Model evaluation metrics", desc: "Accuracy, precision, recall, F1-score", icon: "check_circle" },
              { title: "Clustering algorithms", desc: "K-means and hierarchical groupings", icon: "groups" }
            ]
          }
        ]
      },
      {
        number: 6,
        title: "Deep Learning & Neural Networks (Weeks 15-16)",
        modules: [
          {
            title: "Neural Network Architectures",
            icon: "smart_toy",
            color: "teal",
            bullets: [
              { title: "Intro to deep learning structures", desc: "Perceptrons and layers", icon: "layers" },
              { title: "Activation & loss functions", desc: "ReLU, Sigmoid, Cross-Entropy", icon: "show_chart" },
              { title: "Training neural networks", desc: "Backpropagation and optimization", icon: "sync" },
              { title: "Convolutional Neural Networks (CNNs)", desc: "Intro to computer vision", icon: "image" },
              { title: "Recurrent Neural Networks (RNNs)", desc: "Intro to sequential data sequences", icon: "timeline" }
            ]
          }
        ]
      },
      {
        number: 7,
        title: "Generative AI, LLMs & Prompt Engineering (Weeks 17-18)",
        modules: [
          {
            title: "LLM Orchestration & Prompting",
            icon: "chat",
            color: "amber",
            bullets: [
              { title: "How LLMs actually work", desc: "Transformers, weights, tokens", icon: "psychology" },
              { title: "System instructions & role prompts", desc: "Configuring custom AI outputs", icon: "settings" },
              { title: "Few-shot and chain-of-thought", desc: "Tuning AI reasoning behaviors", icon: "link" },
              { title: "Structured data returns (JSON/Markdown)", desc: "Getting reliable outputs", icon: "table_chart" },
              { title: "Mitigating AI biases & hallucination", desc: "Factual boundary checks", icon: "warning" }
            ]
          }
        ]
      },
      {
        number: 8,
        title: "RAG, Vector Databases & AI Agents (Weeks 19-21)",
        modules: [
          {
            title: "Semantic Search & Agents",
            icon: "storage",
            color: "emerald",
            bullets: [
              { title: "Retrieval-Augmented Generation (RAG)", desc: "Grounding LLMs with custom data", icon: "find_in_page" },
              { title: "Vector embedding models", desc: "Converting text chunks to coordinates", icon: "pin" },
              { title: "Pinecone and ChromaDB systems", desc: "High-performance vector indices", icon: "database" },
              { title: "AI agent architectures", desc: "Autonomous planning, tools, and loops", icon: "smart_toy" },
              { title: "Multi-agent systems basics", desc: "Collaborating models for complex goals", icon: "groups" }
            ]
          }
        ]
      },
      {
        number: 9,
        title: "Advanced GenAI, MLOps & AI Deployment (Weeks 22-23)",
        modules: [
          {
            title: "Analytics Apps & MLOps",
            icon: "cloud_upload",
            color: "violet",
            bullets: [
              { title: "Building dashboards with Streamlit", desc: "Fast frontend interfaces for Python", icon: "dashboard" },
              { title: "API wrapping with FastAPI", desc: "Exposing prediction models as endpoints", icon: "api" },
              { title: "MLOps lifecycle basics", desc: "Versioning data models and pipelines", icon: "history" },
              { title: "Deploying data apps to cloud", desc: "Hosting on Vercel and AWS", icon: "cloud" },
              { title: "Monitoring runtime latency", desc: "Tracking token expenses and API errors", icon: "speed" }
            ]
          }
        ]
      },
      {
        number: 10,
        title: "End-to-End Capstone Project (Weeks 24-28)",
        modules: [
          {
            title: "Real-World System Execution",
            icon: "handshake",
            color: "orange",
            bullets: [
              { title: "Comprehensive dataset analytics", desc: "Cleaning, EDA and visualization", icon: "table_rows" },
              { title: "Machine learning model tuning", desc: "Building regression and classification pipelines", icon: "tune" },
              { title: "AI-assisted agent workflows integration", desc: "Adding semantic vector search tools", icon: "bolt" },
              { title: "Interactive Streamlit web release", desc: "Deploying a live analytical dashboard", icon: "dashboard" },
              { title: "Capstone presentation & reporting", desc: "Documenting findings for stakeholders", icon: "article" }
            ]
          }
        ]
      }
    ],
    faqs: [
      { q: "Do I need prior data science or programming experience?", a: "No. This course is built for complete beginners and starts from the absolute fundamentals. If you've never coded or worked with data before, you can still follow along — the curriculum builds up gradually, one skill at a time." },
      { q: "How much time should I dedicate weekly to the Data Science Course?", a: "Most students spend around 5–6 hours a week on live classes and practice, though this can vary. Self-paced learners can spread this out however fits their schedule. Consistency matters more than doing everything in one long session." },
      { q: "Will this Data Science Course help me get a job internationally?", a: "Yes. The skills you learn — Python, statistics, SQL, and machine learning — are used by data teams worldwide. That said, visa and work-permit rules depend entirely on each country's own policies, which we can't control." },
      { q: "Is AI going to replace me if I learn this course?", a: "No — AI is a tool, not a replacement for your judgment. This course teaches you to use Gen AI to work faster and smarter, but you still need to understand statistics and data science fundamentals to know whether the AI's output actually makes sense." },
      { q: "What if I want to specialize in one area after the course?", a: "That's completely normal. This course gives you a strong, broad foundation across data science. Many graduates later go deeper into one area — like machine learning or NLP — once they know where their interest lies." },
      { q: "Is the certification from this course recognized by employers?", a: "Yes. Skillsha's certificate is recognized by companies hiring data professionals globally. More importantly, your portfolio of real projects speaks louder than any certificate — employers care about what you can do." },
      { q: "What's the refund policy for this Data Science Course?", a: "We offer a 7-day money-back guarantee if you're unsatisfied after your first week. After 7 days, we offer course-pause options rather than a refund, since the content has value regardless of completion." },
      { q: "Can I access course materials after completion?", a: "Yes. You get lifetime access to course materials and future updates. As data science and AI tools evolve, we update the content, and you benefit from those updates for free." },
      { q: "Can this course help me with freelancing?", a: "Yes. Many graduates use their portfolio and skills to take on freelance data analysis or consulting work, either alongside a job or as a full path of their own." },
      { q: "How does this course differ from free resources online?", a: "Free tutorials are scattered and often outdated, with no one to check your work or answer your questions. This course gives you a structured path, real projects, mentor feedback, and placement support — all in one place." },
      { q: "Can I get a job while taking the Data Science Course?", a: "Yes. Many students work full-time or part-time while studying, especially with the self-paced option. Recorded sessions mean you won't fall behind if work gets busy some weeks." },
      { q: "What's the time commitment to get placed after finishing?", a: "Average time from course completion to job offer is around 30–45 days. We start placement support activities — resume help, mock interviews — during the course itself, so you're interview-ready on day one after completing the Data Science Course." }
    ],
    portfolioProjects: [
      {
        milestone: 1,
        codename: "AURA",
        tagline: "Automated Data Cleansing Pipeline",
        description: "Build a Python-based automated dataset parser to clean messy CSV files, impute missing values, handle outliers, and generate automated EDA profiling reports.",
        bg: "#F9C5C0",
        shape: "star4"
      },
      {
        milestone: 2,
        codename: "ECHO",
        tagline: "Predictive Analytics Engine",
        description: "Build a customer churn predictive model using machine learning models, deploying it via API.",
        bg: "#C5E3F9",
        shape: "diamond"
      },
      {
        milestone: 3,
        codename: "NEXUS",
        tagline: "Visual Dashboard App",
        description: "Build an interactive visual analytics dashboard using Streamlit to visualize live data trends.",
        bg: "#D4F1C5",
        shape: "hexburst"
      },
      {
        milestone: 4,
        codename: "SPARK",
        tagline: "Predictive Analytics Dashboard",
        description: "Develop an interactive visual dashboard using Streamlit to visualize business performance metrics and time-series sales forecasts.",
        bg: "#F9E4C5",
        shape: "starburst"
      }
    ],
    flagshipContent: {
      heroSubtext: "Want a career in data science? Skillsha's Data Science Course with Gen AI teaches you the skills companies are hiring for right now — Python, statistics, SQL, and machine learning — plus how to use AI tools like ChatGPT and Claude to work faster.\n\nThis is a complete, hands-on certification program built for beginners, graduates, and working professionals, anywhere in the world. You'll learn by doing real projects, not just watching videos, and you'll get placement support to help you find your first data science job.\n\nLimited Time Offer: 50% Discount + Cashback + 0% Interest EMI Available Worldwide",
      whyChooseList: {
        placement: [
          "Get help finding a job with data science, not just learning it",
          "Career counseling and job market orientation with industry experts",
          "Professional resume building and LinkedIn profile optimization",
          "Mock interviews with active, real-world data scientists",
          "Connections to our global network of hiring partners"
        ],
        ai: [
          "Learn ChatGPT and Claude co-piloting to write Python code faster",
          "Generate and optimize complex SQL database queries with AI",
          "Accelerate your data analysis and wrangling tasks using LLMs",
          "Master prompt engineering to ask the right analytical questions",
          "Gain a competitive edge that modern recruiters are actively hunting for"
        ],
        trainers: [
          { name: "Mr. Rahul", title: "Lead Instructor", bullets: ["Focuses on practical, hands-on data analysis", "Connects concepts to real job situations", "Expert in Python scripting and statistical structures", "Passionate about making statistics easy to understand"], quote: "Rahul makes Python syntax and data cleaning feel natural.", img: "", exp: "8+ Yrs Exp" },
          { name: "Mr. Shubham", title: "Machine Learning & Applied AI", bullets: ["Specialist in ML and applied AI workflows", "Teaches model training and pipelines step-by-step", "Expert in Scikit-Learn models and classification", "Helped scale models for global tech startups"], quote: "Shubham helps you move from concepts to building real models.", img: "", exp: "10+ Yrs Exp" },
          { name: "Mr. Gufran", title: "Gen AI & Prompt Engineering", bullets: ["Focuses on AI integrations and prompting rules", "Teaches responsible use of AI tools in analytical work", "Expert in LLM architectures and vector search setups", "Emphasizes double-checking AI output against facts"], quote: "Gufran shows you how to use AI to work 10x faster.", img: "", exp: "6+ Yrs Exp" }
        ],
        pricing: [
          "Regular price: ₹40,000",
          "Special discount: ₹20,000 (50% off)",
          "Additional cashback: ₹2,000 on one-time payment",
          "0% Interest EMI available worldwide",
          "No hidden charges, transparent pricing",
          "Get premium quality data science training at an affordable price."
        ]
      },
      differencesSubtext: "Forget generic slide decks. We build job-ready data professionals with real projects, real datasets, and a verifiable portfolio.",
      differences: [
        {
          title: "1. Real-World, Globally-Relevant Projects",
          bullets: [
            "Clean messy datasets to handle missing values and outliers",
            "Build customer churn machine learning predictive models",
            "Write SQL queries to extract data from corporate databases",
            "Deploy an interactive data dashboard showing analytics logs"
          ]
        },
        {
          title: "2. GitHub Portfolio for Data Professionals",
          bullets: [
            "Python data analysis notebooks",
            "SQL query files and database schemas",
            "Machine learning model codebooks",
            "Streamlit visualization application files"
          ]
        },
        {
          title: "3. Industry-Recognized Certification",
          bullets: [
            "Our Data Science Course certification is designed to meet industry expectations and is recognized by companies actively hiring data professionals worldwide."
          ]
        },
        {
          title: "4. Real, Messy Data Experience",
          bullets: [
            "We skip textbook datasets. You will clean and analyze real, messy data files—exactly like the ones you will see on the job."
          ]
        }
      ],
      toolsSubtext: "Master the complete Data Science, Machine Learning & Gen AI ecosystem through practical tools, technologies, and real-world workflows. Instead of learning tools as a static list, you'll learn how to use them together across the complete data science lifecycle — from data collection and analysis to machine learning, visualization, and AI-powered solutions.",
      skills: [
        {
          category: "Python & Data Analysis",
          list: [
            "Python — Programming fundamentals, functions, OOP, data structures & automation",
            "NumPy — Numerical computing, arrays, mathematical operations & data processing",
            "Pandas — Data cleaning, transformation, manipulation & analysis",
            "Jupyter Notebook — Interactive data analysis, experimentation & documentation",
            "SQL — Database querying, joins, subqueries, CTEs, window functions & analytics"
          ]
        },
        {
          category: "Data Visualization & BI",
          list: [
            "Matplotlib — Statistical and analytical visualizations",
            "Seaborn — Advanced statistical data visualization",
            "Power BI — Interactive dashboards, reports, KPIs & business analytics",
            "Excel — Data analysis, formulas, pivot tables & reporting"
          ]
        },
        {
          category: "Machine Learning",
          list: [
            "Scikit-learn — Classification, regression, clustering & model evaluation",
            "Supervised Learning — Regression and classification algorithms",
            "Unsupervised Learning — Clustering, dimensionality reduction & pattern discovery",
            "Feature Engineering — Feature selection, transformation & optimization",
            "Model Evaluation — Accuracy, precision, recall, F1-score, ROC-AUC & cross-validation"
          ]
        },
        {
          category: "Deep Learning & AI",
          list: [
            "TensorFlow / Keras — Neural networks and deep learning models",
            "PyTorch — Deep learning and AI model development",
            "Neural Networks — Core concepts, architectures & training",
            "Computer Vision — Image classification and visual data processing",
            "NLP — Natural language processing and text-based AI applications"
          ]
        },
        {
          category: "Gen AI & AI-Powered",
          list: [
            "ChatGPT — Python assistance, SQL generation, data analysis & problem solving",
            "Claude — Advanced reasoning, coding assistance & data workflows",
            "Prompt Engineering — Designing effective prompts for professional data tasks",
            "Generative AI — Understanding LLMs, AI workflows & practical applications",
            "AI-Assisted Coding — Generate, debug, optimize and document Python & SQL",
            "AI Data Analysis — Use AI to accelerate exploration, insights and reporting"
          ]
        },
        {
          category: "Databases & Data Eng",
          list: [
            "MySQL / PostgreSQL — Relational database management & advanced SQL",
            "MongoDB — NoSQL data storage and document-based databases",
            "ETL / Data Pipelines — Extract, transform and load data efficiently",
            "Data Cleaning — Handle missing values, duplicates and inconsistent datasets",
            "Data Processing — Prepare large and complex datasets for analysis and modeling"
          ]
        },
        {
          category: "Deployment & Production",
          list: [
            "Git & GitHub — Version control and collaborative development",
            "Streamlit — Build interactive data science and ML applications",
            "APIs — Integrate machine learning models with applications",
            "Cloud Fundamentals — Understand deployment and scalable data workflows",
            "Model Deployment — Deploy trained ML models for real-world use"
          ]
        },
        {
          category: "Complete Workflow",
          list: [
            "Data Collection — Gathering raw data from files, databases, or APIs",
            "SQL & Python Wrangling — Preparing data for ingestion",
            "Data Cleaning & Imputation — Handling outliers and missing values",
            "Exploratory Data Analysis — Visualizing trends and correlations",
            "Model Training & Tuning — Training machine learning & neural network models",
            "Gen AI Integration — Accelerating analytics and report compiling",
            "Model Deployment — Publishing interactive Streamlit applications and APIs"
          ]
        }
      ],
      placement: {
        during: [
          "Week 4: Career path alignment and portfolio audit",
          "Week 8: GitHub analytic portfolio verification",
          "Week 12: Machine learning code audit with mentor",
          "Week 16: Tech resume polish and mock rounds",
          "Week 20: Technical coding case study simulations"
        ],
        after: [
          "Your profile added to our global job portal",
          "2-3 job matches sent weekly based on your preferences",
          "Direct referral to 20-30 companies matched to your skills",
          "Weekly job discussion sessions",
          "Updated interview question bank",
          "Ongoing career guidance and support"
        ],
        network: [
          "Fast-growing startups seeking data talent",
          "Global tech companies expanding data teams",
          "Analytics and consulting firms with permanent roles",
          "E-commerce companies scaling data operations",
          "SaaS companies in growth mode",
          "Companies with dedicated data and AI divisions"
        ]
      },
      careers: {
        marketSentiment: "These roles exist across almost every industry — tech, finance, healthcare, retail, and more — because most companies today collect more data than they know what to do with. That's exactly the gap this course prepares you to fill.",
        roles: [
          {
            title: "Data Analyst",
            availability: "Immediate Placement",
            duties: "Cleans, analyzes, and reports on data using Python and SQL to help business teams make data-driven decisions.",
            keyPoints: [
              "Perform SQL data aggregation & joins",
              "Wrangle and clean messy CSV/Excel datasets",
              "Build interactive charts with Seaborn/Matplotlib",
              "Translate analytical data into visual reports"
            ],
            baseMin: 6,
            baseMax: 9
          },
          {
            title: "Junior Data Scientist",
            availability: "High Demand",
            duties: "Builds, tests, and evaluates early-stage predictive and machine learning models under the guidance of senior leads.",
            keyPoints: [
              "Wrangle features and preprocess datasets",
              "Implement classification and regression algorithms",
              "Tune model hyperparameters using Scikit-Learn",
              "Verify model accuracy, precision, and recall scores"
            ],
            baseMin: 8,
            baseMax: 12
          },
          {
            title: "Data Scientist",
            availability: "Premium Role",
            duties: "Owns the end-to-end data pipeline, from database extraction and statistical analysis to training and deploying production ML models.",
            keyPoints: [
              "Design complex database schemas and model inputs",
              "Build predictive machine learning systems",
              "Expose models as FastAPI wrapper endpoints",
              "Integrate RAG and vector database architectures"
            ],
            baseMin: 12,
            baseMax: 18
          },
          {
            title: "Machine Learning Associate",
            availability: "Immediate Placement",
            duties: "Supports the development, fine-tuning, and deployment of machine learning and neural network models.",
            keyPoints: [
              "Format datasets for ML model ingestion",
              "Conduct parameter efficiency tuning (PEFT/LoRA)",
              "Save and package trained model weights via Joblib",
              "Monitor running pipelines for latency and token use"
            ],
            baseMin: 9,
            baseMax: 13
          },
          {
            title: "Business Intelligence Analyst",
            availability: "High Demand",
            duties: "Turns complex data streams into interactive business dashboards, dashboards, and automated reports for company leadership.",
            keyPoints: [
              "Establish corporate KPI reporting structures",
              "Design interactive visual apps with Streamlit",
              "Optimize PostgreSQL querying databases speed",
              "Build Google Looker Studio & Power BI charts"
            ],
            baseMin: 7,
            baseMax: 10
          },
          {
            title: "Data Analytics Specialist",
            availability: "Immediate Placement",
            duties: "Performs deep-dive analysis on organizational databases and transactional datasets to identify operational bottlenecks and growth opportunities.",
            keyPoints: [
              "Analyze customer cohorts and churn parameters",
              "Run hypothesis testing and statistical models",
              "Wrangle sales and market dataset variables",
              "Generate automated business digests for product teams"
            ],
            baseMin: 8,
            baseMax: 12
          }
        ],
        growth: [
          "Year 1: Deliver clean Python pandas code, SQL schemas, and dashboards",
          "Year 2-3: Senior analyst designing predictive risk models",
          "Year 5+: Lead Scientist directing enterprise analytics teams"
        ],
        salaryGrowth: [
          "Starting package: ₹12L+ per annum average",
          "After 1 year: 20-30% increase typical",
          "After 3 years: 2-3x your starting salary"
        ]
      },
      pricingDetail: {
        rows: [
          { cost: "Regular course fee", amount: "₹40,000" },
          { cost: "50% special discount", amount: "₹20,000" },
          { cost: "Bonus cashback", amount: "₹2,000" },
          { cost: "Your final investment", amount: "₹18,000" }
        ],
        installments: [
          "3-month plan: ₹6,667/month (₹20,000 total)",
          "6-month plan: ₹3,334/month (₹20,000 total)",
          "No cost EMI available globally",
          "No hidden fees, transparent pricing"
        ],
        discounts: [
          "Referral discount: 10% off for group registrations",
          "Corporate upskilling packages available",
          "Team rates on request"
        ],
        includes: [
          "6–7 months of structured, mentor-led training",
          "Live classes with industry experts",
          "Recorded sessions for flexibility",
          "Complete course materials and real datasets",
          "Real-world projects and a full capstone project",
          "Mock interviews with professionals",
          "Portfolio review and optimization",
          "GitHub portfolio building",
          "Industry-recognized certificate",
          "100% placement support",
          "Lifetime access to updates",
          "Alumni community and network",
          "Personal mentorship",
          "Job interview preparation"
        ]
      },
      stories: [
        {
          name: "Wil M. (United States)",
          before: "Non-technical Background",
          after: "Data Analyst, $70k/year",
          body: "Wil came to the course looking for a structured way into data analytics after working in an unrelated field. The step-by-step curriculum, especially the statistics and Python modules, gave him a foundation he could build on.",
          result: "Successfully switched careers to data analytics"
        },
        {
          name: "Rohit K. (India)",
          before: "Recent College Graduate",
          after: "Junior Data Scientist, ₹12L/year",
          body: "Rohit was a recent graduate unsure how to break into data science without prior work experience. Building a portfolio of real projects — not just certificates — made the biggest difference when he started applying for roles.",
          result: "Landed junior data scientist job"
        },
        {
          name: "Isha T. (Germany)",
          before: "Sales Operations Assistant",
          after: "BI Analyst, €50k/year",
          body: "Isha switched careers into data science after several years in a different industry. She found the machine learning and Gen AI modules especially useful, since they matched what employers in her target roles were actually asking about.",
          result: "Transitioned to business intelligence"
        },
        {
          name: "Rahool P. (Southeast Asia)",
          before: "Operations Lead",
          after: "Data Scientist, $65k/year equivalent",
          body: "Rahool already worked with data informally in his job but wanted formal training to move into a dedicated data role. The SQL and machine learning modules helped him formalize skills he'd been using loosely.",
          result: "Promoted to full data scientist"
        }
      ],
      quickFacts: [
        "Format: Live Classes + Portfolio Workshops",
        "Graduation Rate: 96% Secure Job in 60 Days",
        "Refund Policy: 7-Day Money Back Guarantee",
        "Average starting package: ₹12L+ per annum",
        "Access: Lifetime course materials & updates",
        "Certification: Globally verified credential"
      ]
    }
  },
  "devops-with-gen-ai": {
    title: "DevOps Course with Gen AI",
    certificateTitle: "DevOps with Gen AI",
    typewriter: ["CI/CD Automation", "Docker & Kubernetes", "Terraform & IaC", "AWS Cloud Architecture", "AIOps & Gen AI Workflows"],
    description: "Master modern DevOps and Cloud Engineering engineered for the AI era. Learn Linux, Docker, Kubernetes, Terraform, AWS, and CI/CD pipelines, plus how to leverage Generative AI for automated IaC synthesis, incident remediation, and self-healing deployments.",
    duration: "24 Weeks (6 Months)",
    salary: "₹ 14L+ LPA",
    liveSessions: "50+ hrs",
    projects: "12+",
    milestoneWord: "Ten",
    milestones: [
      {
        number: 1,
        title: "Linux Administration, Shell Scripting & AI Automation (Weeks 1-2)",
        modules: [
          {
            title: "Linux & Terminal Foundations",
            icon: "terminal",
            color: "orange",
            bullets: [
              { title: "Linux architecture, kernel & filesystem hierarchy", desc: "Permissions, user groups & file management", icon: "folder" },
              { title: "Bash scripting, automation & scheduling", desc: "Variables, loops, functions, cron jobs & systemd", icon: "code" },
              { title: "Linux networking & secure shell protocols", desc: "SSH keys, iptables, DNS resolution & curl/netstat", icon: "lan" },
              { title: "AI-assisted bash script generation", desc: "Using ChatGPT & Claude to write & debug bash scripts", icon: "bolt" },
              { title: "Process monitoring & resource triage", desc: "htop, ps, kill, journalctl & memory leak troubleshooting", icon: "troubleshoot" }
            ]
          }
        ]
      },
      {
        number: 2,
        title: "Version Control, GitOps Foundations & GitHub Copilot (Weeks 3-4)",
        modules: [
          {
            title: "Advanced Git & Team Workflows",
            icon: "source",
            color: "blue",
            bullets: [
              { title: "Git branching strategies & GitFlow model", desc: "Feature branches, pull requests & code review etiquette", icon: "fork_right" },
              { title: "Merge conflicts, rebasing & cherry-picking", desc: "Resolving complex merge states and maintaining clean trees", icon: "merge" },
              { title: "Git hooks & automated pre-commit linting", desc: "Husky, commitlint & automated secret scanners", icon: "security" },
              { title: "GitHub Copilot for DevOps workflows", desc: "Generating workflow YAMLs and git command automation", icon: "smart_toy" },
              { title: "GitHub release tagging & semantic versioning", desc: "Automated changelogs and semver tags", icon: "tag" }
            ]
          }
        ]
      },
      {
        number: 3,
        title: "Containerization Mastery with Docker & Container Security (Weeks 5-7)",
        modules: [
          {
            title: "Docker Engine & Multi-Stage Builds",
            icon: "inventory_2",
            color: "rose",
            bullets: [
              { title: "Docker architecture, daemon, images & containers", desc: "Container isolation, cgroups & namespaces", icon: "layers" },
              { title: "Writing production-grade Dockerfiles", desc: "Multi-stage builds, Alpine/distroless base images & layer caching", icon: "build" },
              { title: "Docker networking & persistent volume storage", desc: "Bridge, host, overlay networks & bind mounts", icon: "storage" },
              { title: "Multi-container orchestration with Docker Compose", desc: "Environment files, service dependencies & healthchecks", icon: "dns" },
              { title: "Container vulnerability scanning with Trivy", desc: "Scanning images for CVEs and securing rootless containers", icon: "shield" }
            ]
          }
        ]
      },
      {
        number: 4,
        title: "Kubernetes Core Architecture: Pods, Deployments & Networking (Weeks 8-10)",
        modules: [
          {
            title: "Kubernetes Cluster Orchestration",
            icon: "hub",
            color: "violet",
            bullets: [
              { title: "Kubernetes architecture & control plane components", desc: "API server, etcd, scheduler, kubelet & kube-proxy", icon: "schema" },
              { title: "Pods, ReplicaSets & Declarative Deployments", desc: "Rolling updates, rollbacks & replica management", icon: "widgets" },
              { title: "Kubernetes Services & Ingress controllers", desc: "ClusterIP, NodePort, LoadBalancer & NGINX Ingress with SSL", icon: "alt_route" },
              { title: "ConfigMaps, Secrets & environment injection", desc: "Decoupling configuration from application codebases", icon: "key" },
              { title: "Storage in K8s: PersistentVolumes & PVCs", desc: "Dynamic provisioning with StorageClasses & CSI drivers", icon: "hard_drive" }
            ]
          }
        ]
      },
      {
        number: 5,
        title: "Advanced Kubernetes: Helm, Autoscaling & GitOps (Weeks 11-13)",
        modules: [
          {
            title: "Helm & Cloud-Native Ecosystem",
            icon: "cloud",
            color: "emerald",
            bullets: [
              { title: "Helm package management & custom charts", desc: "Templating YAML manifests, values.yaml & chart dependencies", icon: "inventory" },
              { title: "Cluster autoscaling (HPA & VPA)", desc: "Scaling pods based on CPU, memory, and custom metrics", icon: "trending_up" },
              { title: "Role-Based Access Control (RBAC) & ServiceAccounts", desc: "Securing cluster access with fine-grained roles & rolebindings", icon: "admin_panel_settings" },
              { title: "GitOps deployment with ArgoCD", desc: "Continuous reconciliation, declarative app sync & rollbacks", icon: "sync" },
              { title: "Network policies & pod security standards", desc: "Restricting inter-namespace traffic and egress/ingress rules", icon: "lock" }
            ]
          }
        ]
      },
      {
        number: 6,
        title: "Continuous Integration & Delivery (CI/CD) with GitHub Actions & Jenkins (Weeks 14-16)",
        modules: [
          {
            title: "Automated Enterprise Pipelines",
            icon: "rocket_launch",
            color: "indigo",
            bullets: [
              { title: "Designing enterprise CI/CD pipeline architectures", desc: "Build stages, unit tests, artifact storage & staging environments", icon: "timeline" },
              { title: "GitHub Actions workflow automation", desc: "Custom actions, secrets management, matrix builds & caching", icon: "play_circle" },
              { title: "Jenkins pipeline as code with Jenkinsfile", desc: "Declarative vs scripted pipelines, agent runners & plugins", icon: "settings" },
              { title: "Code quality & security scanning with SonarQube", desc: "Automated static analysis, code coverage & quality gates", icon: "verified" },
              { title: "Deployment strategies: Blue-Green & Canary", desc: "Zero-downtime production rollouts and instant rollbacks", icon: "swap_calls" }
            ]
          }
        ]
      },
      {
        number: 7,
        title: "Infrastructure as Code (IaC) with Terraform & Ansible (Weeks 17-19)",
        modules: [
          {
            title: "Automated Infrastructure Provisioning",
            icon: "construction",
            color: "teal",
            bullets: [
              { title: "Terraform architecture, providers & HCL syntax", desc: "Declarative cloud provisioning on AWS", icon: "architecture" },
              { title: "State management, remote backends & state locks", desc: "S3 buckets, DynamoDB locking & team collaboration", icon: "cloud_sync" },
              { title: "Modular Terraform & Terragrunt patterns", desc: "DRY multi-environment architectures (dev, staging, prod)", icon: "view_module" },
              { title: "Configuration management with Ansible", desc: "Playbooks, inventory files, roles, idempotency & ad-hoc commands", icon: "tune" },
              { title: "AI-assisted Terraform & HCL generation", desc: "Using Gen AI to generate, refactor, and security-audit IaC code", icon: "auto_fix_high" }
            ]
          }
        ]
      },
      {
        number: 8,
        title: "Production Cloud Architecture on AWS (Weeks 20-21)",
        modules: [
          {
            title: "AWS for DevOps Engineers",
            icon: "cloud_done",
            color: "amber",
            bullets: [
              { title: "AWS Virtual Private Cloud (VPC) & networking", desc: "Public/private subnets, NAT gateways, route tables & security groups", icon: "router" },
              { title: "Amazon Elastic Kubernetes Service (EKS)", desc: "Managed control planes, node groups & cluster autoscaler", icon: "cluster" },
              { title: "IAM security, roles, policies & OIDC integration", desc: "Least-privilege access, STS assume role & service identity", icon: "badge" },
              { title: "Cloud storage & databases (S3, RDS, DynamoDB)", desc: "High availability multi-AZ setups, backups & replication", icon: "database" },
              { title: "AWS Cost optimization & FinOps with AI", desc: "Spot instances, right-sizing workloads & AI cost audit prompts", icon: "savings" }
            ]
          }
        ]
      },
      {
        number: 9,
        title: "Observability, SRE & Monitoring Stack (Weeks 22-23)",
        modules: [
          {
            title: "Full-Stack Telemetry & SRE Metrics",
            icon: "monitoring",
            color: "rose",
            bullets: [
              { title: "Site Reliability Engineering (SRE) principles", desc: "SLIs, SLOs, SLAs, error budgets & incident lifecycle", icon: "speed" },
              { title: "Metrics scraping with Prometheus & PromQL", desc: "Exporters, service monitors, alerting rules & metric types", icon: "analytics" },
              { title: "Visual dashboarding with Grafana", desc: "Custom dashboards, variables, alerting channels & panel plugins", icon: "dashboard" },
              { title: "Centralized logging with ELK Stack", desc: "Log shipping with Filebeat, indexing & log query syntax", icon: "receipt_long" },
              { title: "Distributed tracing with OpenTelemetry & Jaeger", desc: "Tracing request latency across distributed microservices", icon: "route" }
            ]
          }
        ]
      },
      {
        number: 10,
        title: "Generative AI for DevOps: AIOps, Self-Healing & Capstone (Week 24)",
        modules: [
          {
            title: "AIOps & Autonomous Infrastructure",
            icon: "psychology",
            color: "orange",
            bullets: [
              { title: "AIOps principles & LLM integration with cloud alerts", desc: "Connecting Prometheus Alertmanager webhooks to LLM endpoints", icon: "webhook" },
              { title: "Automated root-cause analysis (RCA) with AI", desc: "Synthesizing logs, stack traces & deployment diffs for fast triage", icon: "summarize" },
              { title: "Prompt engineering for DevOps & SRE runbooks", desc: "Building interactive runbook bots that suggest remediation commands", icon: "chat" },
              { title: "Self-healing Kubernetes workflows", desc: "Automated pod restarts, scaling & config rollback triggers", icon: "auto_mode" },
              { title: "Final end-to-end production capstone deployment", desc: "Presenting a live multi-region cloud deployment to industry mentors", icon: "military_tech" }
            ]
          }
        ]
      }
    ],
    portfolioProjects: [
      {
        milestone: 1,
        codename: "KUBE-SCALE",
        tagline: "High-Availability Microservices on EKS",
        description: "Architect and deploy a multi-tier microservices application on AWS EKS using Helm, NGINX Ingress, TLS certificates with Let's Encrypt, and Horizontal Pod Autoscaling.",
        bg: "#C5E3F9",
        shape: "diamond"
      },
      {
        milestone: 2,
        codename: "GITOPS-FLOW",
        tagline: "Enterprise GitOps CI/CD with ArgoCD",
        description: "Build an automated continuous delivery engine with GitHub Actions and ArgoCD that automatically builds, scans with Trivy, pushes images, and reconciles K8s clusters without human intervention.",
        bg: "#D4F1C5",
        shape: "hexburst"
      },
      {
        milestone: 3,
        codename: "TERRA-CLOUD",
        tagline: "Multi-Environment AWS Infrastructure with Terraform",
        description: "Provision a production-grade multi-tier AWS architecture (VPC, private subnets, NAT, EKS, RDS PostgreSQL, and S3 backend with DynamoDB locking) using modular Terraform.",
        bg: "#F9E4C5",
        shape: "starburst"
      },
      {
        milestone: 4,
        codename: "AI-OPS-BOT",
        tagline: "AIOps Incident Remediation & Log Triage Bot",
        description: "Build a real-time SRE incident response service that consumes alerts from Prometheus Alertmanager, queries an LLM to analyze error logs, and automatically generates root-cause diagnosis reports and suggested shell patches.",
        bg: "#E8D5F5",
        shape: "flower"
      }
    ],
    faqs: [
      {
        q: "What prerequisites do I need to join the DevOps with Gen AI course?",
        a: "Basic programming or scripting familiarity (in any language like Python, Bash, or JavaScript) and a fundamental understanding of how the web works are helpful. We start from ground-zero Linux and build step-by-step to advanced Kubernetes and AIOps."
      },
      {
        q: "How is Generative AI taught in this DevOps course?",
        a: "You learn practical, production-level AI applications for DevOps: using LLMs and GitHub Copilot to generate and audit Terraform and Kubernetes manifests, configuring AIOps webhooks for automated root-cause analysis on production failures, and building intelligent runbooks that accelerate incident resolution."
      },
      {
        q: "Do I get real hands-on cloud experience with AWS and Kubernetes?",
        a: "Yes. Every student works on real AWS accounts and provisions actual cloud resources: VPCs, EKS clusters, load balancers, and CI/CD pipelines. You won't just watch videos—you will deploy live infrastructure."
      },
      {
        q: "Is placement assistance included in the DevOps course?",
        a: "Yes. SkillSha provides 100% placement support including resume optimization for DevOps and SRE roles, GitHub portfolio audits, technical mock interviews with senior DevOps engineers, and direct referrals to hiring partners across India and worldwide."
      },
      {
        q: "What is the class schedule and format?",
        a: "We offer both live interactive batches (weekday evening or weekend cohorts) and self-paced tracks with weekly doubt-clearing sessions. All live sessions are recorded and made available with lifetime access."
      },
      {
        q: "What tools and technologies will I master?",
        a: "You will master Linux, Bash, Git, GitHub Actions, Docker, Kubernetes, Helm, ArgoCD, Jenkins, Terraform, Ansible, AWS (EKS, VPC, EC2, S3, RDS), Prometheus, Grafana, ELK Stack, and Generative AI for DevOps."
      }
    ],
    flagshipContent: {
      heroSubtext: "Want a high-growth career in Cloud & DevOps Engineering? SkillSha's DevOps Course with Gen AI teaches you the exact technologies modern tech companies demand—Linux, Docker, Kubernetes, Terraform, AWS, Jenkins, GitHub Actions, and AIOps.\n\nThis is a complete, hands-on certification program built for developers, system administrators, and tech professionals worldwide. You will build and deploy real production infrastructure on AWS, automate GitOps delivery pipelines, leverage Gen AI to write IaC 5x faster, and receive dedicated 100% placement support.\n\nLimited Time Offer: 50% Discount + Cashback + 0% Interest EMI Available Worldwide",
      whyChooseList: {
        placement: [
          "Direct referrals to 350+ tech companies hiring DevOps Engineers and SREs",
          "Comprehensive resume review showcasing production-grade GitHub infrastructure code",
          "1-on-1 technical mock interviews covering container orchestration and system architecture",
          "Salary negotiation guidance for roles averaging ₹14L to ₹24L+ per annum"
        ],
        ai: [
          "Use ChatGPT and Claude to write, optimize, and debug complex Terraform configurations",
          "Generate Kubernetes manifests, Helm templates, and ingress rules with AI prompt engineering",
          "Integrate AIOps into monitoring stacks for automated error log triage and incident root cause analysis",
          "Automate repetitive Bash scripts and CI/CD pipelines using GitHub Copilot"
        ],
        trainers: [
          {
            name: "Shadab Hussain",
            title: "Lead Engineer & AI Specialist, MathCo | GDE",
            bullets: [
              "Lead Engineer at MathCo specializing in Generative AI, Cloud & MLOps Infrastructure",
              "Google Developer Expert (GDE) in AI/ML & AWS Community Builder",
              "Co-Founder at Quantum Computing India, TEDx speaker & Global Tech Keynote Speaker",
              "Specializes in AIOps, automated IaC generation, and self-healing cloud deployments"
            ],
            quote: "DevOps and Generative AI are transforming how modern software is shipped. We teach you to architect self-healing cloud platforms with automated intelligence.",
            exp: "10+ Yrs Exp",
            img: "/files/shadab-hussain.jpg",
            linkedin: "https://www.linkedin.com/in/techwithshadab"
          },
          {
            name: "Md Suaib",
            title: "Senior Cloud & DevOps Engineer, Tata Consultancy Services",
            bullets: [
              "Senior Cloud & DevOps Engineer at Tata Consultancy Services (TCS)",
              "Specialist in Kubernetes orchestration, Docker container lifecycle & Azure DevOps",
              "Expert in Terraform Infrastructure-as-Code & zero-downtime microservice pipelines",
              "Active technical writer and community mentor on Kubernetes and platform engineering"
            ],
            quote: "Kubernetes reliability isn't magic—it's understanding how to configure resilient desired states, multi-stage containers, and automated GitOps delivery.",
            exp: "8+ Yrs Exp",
            img: "/files/md-suaib.jpg",
            linkedin: "https://www.linkedin.com/in/md-suaib"
          }
        ],
        pricing: [
          "Standard price: ₹40,000",
          "Early-bird discount: ₹20,000 (50% off)",
          "Additional cashback: ₹2,000 on one-time payment",
          "0% Interest EMI available worldwide",
          "Transparent pricing with no hidden costs",
          "Includes AWS sandbox lab credits and real cloud deployment accounts"
        ]
      },
      differencesSubtext: "Skip theoretical tutorials. We build job-ready DevOps Engineers and Cloud Architects with real AWS accounts, live Kubernetes clusters, and production GitOps workflows.",
      differences: [
        {
          title: "1. Real Multi-Cloud Production Environments",
          bullets: [
            "Deploy live microservices on Amazon EKS with ingress controllers and automated SSL",
            "Provision multi-environment infrastructure with modular Terraform and remote state locking",
            "Configure zero-downtime GitOps continuous delivery with ArgoCD and GitHub Actions",
            "Set up enterprise monitoring dashboards with Prometheus, Grafana, and Alertmanager"
          ]
        },
        {
          title: "2. Verifiable GitHub Infrastructure Portfolio",
          bullets: [
            "Production-ready Terraform modules for AWS VPC, EKS, RDS, and bastion setups",
            "Custom Helm charts with dynamic templating and values overrides",
            "Full CI/CD workflow YAML pipelines with automated security testing and container scanning",
            "AIOps incident triage bot with webhook listeners and LLM root-cause diagnosis"
          ]
        },
        {
          title: "3. Industry-Recognized DevOps Certification",
          bullets: [
            "Our DevOps Course certification is globally recognized and demonstrates verifiable proficiency across modern cloud platforms, containerization, and automation."
          ]
        },
        {
          title: "4. Real Chaos Engineering & AIOps Incident Response",
          bullets: [
            "Practice resolving simulated production cluster outages, pod crash loops, and network partitions with AI-assisted runbooks."
          ]
        }
      ],
      toolsSubtext: "Master the complete DevOps, Cloud & AIOps ecosystem through industry-standard technologies and real-world infrastructure workflows. Learn how to combine Linux, Docker, Kubernetes, Terraform, AWS, and Generative AI across the entire software delivery lifecycle.",
      skills: [
        {
          category: "Linux & Scripting",
          list: [
            "Linux Administration — Kernel concepts, file permissions, processes, systemd & user management",
            "Bash Scripting — Automation scripts, functions, loops, regex, cron jobs & scheduling",
            "Networking — SSH keys, DNS, subnetting, TCP/IP, iptables, curl, netstat & reverse proxies",
            "Shell Automation with AI — Accelerate script creation and debugging with Claude & ChatGPT"
          ]
        },
        {
          category: "Containerization",
          list: [
            "Docker Engine — Containers, images, storage drivers, volume mounts & network bridges",
            "Dockerfile Best Practices — Multi-stage builds, Alpine/distroless bases & layer minimization",
            "Docker Compose — Multi-service application orchestration for local and test environments",
            "Container Security — Vulnerability scanning with Trivy and non-root container hardening"
          ]
        },
        {
          category: "Kubernetes & GitOps",
          list: [
            "Kubernetes Core — Pods, Deployments, ReplicaSets, Namespaces & Label selectors",
            "K8s Networking — ClusterIP, NodePort, LoadBalancer services & NGINX Ingress controllers",
            "Config & Storage — ConfigMaps, Secrets, PersistentVolumes, PVCs & StorageClasses",
            "Helm — Package management, chart creation, templating & release management",
            "ArgoCD — Declarative GitOps deployment, continuous sync & automated rollbacks",
            "Autoscaling — Horizontal Pod Autoscaler (HPA) & Cluster Autoscaler on cloud"
          ]
        },
        {
          category: "CI/CD Automation",
          list: [
            "GitHub Actions — Workflows, custom actions, matrix builds, artifact storage & secrets",
            "Jenkins — Pipeline as code, Jenkinsfile syntax, multibranch pipelines & agent nodes",
            "Code Quality & Security — Static code analysis with SonarQube & automated test gates",
            "Release Strategies — Blue-Green deployments, Canary rollouts & zero-downtime releases"
          ]
        },
        {
          category: "Infrastructure as Code",
          list: [
            "Terraform — Declarative infrastructure, providers, resources, variables & outputs",
            "State Management — Remote backends on AWS S3 with DynamoDB state locking",
            "Terraform Modules — Reusable, DRY infrastructure architectures for multi-region setups",
            "Ansible — Agentless configuration management, playbooks, roles, handlers & idempotency",
            "AI for IaC — Synthesize, refactor, and security-audit Terraform code using Generative AI"
          ]
        },
        {
          category: "AWS Cloud Engineering",
          list: [
            "AWS VPC — Public/private subnets, Internet Gateways, NAT Gateways & Route Tables",
            "Amazon EKS — Managed Kubernetes clusters, node groups & IAM roles for ServiceAccounts",
            "Compute & Storage — EC2 instances, Auto Scaling groups, EBS volumes & S3 buckets",
            "IAM & Security — Least privilege policies, roles, MFA & cross-account access",
            "Databases & Delivery — Amazon RDS, DynamoDB, Route 53 DNS & CloudFront CDN"
          ]
        },
        {
          category: "Observability & SRE",
          list: [
            "Prometheus — Metrics collection, exporters, PromQL queries & Alertmanager rules",
            "Grafana — Observability dashboards, alert channels, visualization panels & team views",
            "ELK Stack — Elasticsearch indexing, Logstash pipeline parsing & Kibana log exploration",
            "Distributed Tracing — OpenTelemetry instrumentation & Jaeger trace visualization",
            "SRE Methodologies — Service Level Objectives (SLOs), SLIs, error budgets & on-call runbooks"
          ]
        },
        {
          category: "AIOps & Gen AI for DevOps",
          list: [
            "AIOps Integration — Connecting Prometheus alert webhooks to LLMs for automated diagnosis",
            "Log Triage with AI — Parsing gigabytes of server logs to isolate root-cause exceptions instantly",
            "GitHub Copilot for DevOps — Autocomplete complex YAMLs, Dockerfiles, and bash scripts",
            "Self-Healing Infrastructure — Triggering automated remediation scripts and auto-recovery routines",
            "AI Cost Optimization — Analyzing cloud resource utilization prompts to reduce AWS spend"
          ]
        }
      ],
      toolPillars: [
        {
          title: "Containers & Cloud Core",
          subtitle: "Runtime Infrastructure",
          icon: "cloud",
          colorClass: "text-blue-500 bg-blue-500/10",
          tools: [
            { name: "Docker", category: "Container Engine", desc: "Multi-stage builds, rootless containers & layer caching", icon: "inventory_2" },
            { name: "Kubernetes (K8s)", category: "Orchestration", desc: "Deployments, StatefulSets, ingress routing & autoscaling", icon: "dns" },
            { name: "Amazon EKS", category: "Managed Cloud K8s", desc: "Production clusters, VPC CNI & IAM service accounts", icon: "cloud_queue" },
            { name: "AWS Cloud Core", category: "Cloud Architecture", desc: "VPC, EC2, S3, RDS, CloudFront & IAM least privilege", icon: "cloud" }
          ],
          pipeline: { left: "Dockerfile", middle: "EKS Cluster", right: "Production API", leftLabel: "App Container", rightLabel: "High Availability" }
        },
        {
          title: "IaC & CI/CD Pipelines",
          subtitle: "Automation Engine",
          icon: "code",
          colorClass: "text-purple-500 bg-purple-500/10",
          tools: [
            { name: "Terraform", category: "Infrastructure as Code", desc: "Declarative cloud provisioning with modules & state locking", icon: "layers" },
            { name: "GitHub Actions", category: "CI/CD Automation", desc: "Automated linting, image building, testing & deployment", icon: "play_arrow" },
            { name: "ArgoCD", category: "GitOps Continuous Delivery", desc: "Declarative cluster synchronization directly from git", icon: "sync" },
            { name: "Ansible", category: "Configuration Management", desc: "Idempotent server configuration & fleet orchestration", icon: "terminal" }
          ],
          pipeline: { left: "Git Commit", middle: "Terraform/Actions", right: "ArgoCD Sync", leftLabel: "Code Push", rightLabel: "Zero-Downtime Deploy" }
        },
        {
          title: "Observability & AIOps",
          subtitle: "Reliability & Intelligence",
          icon: "psychology",
          colorClass: "text-emerald-500 bg-emerald-500/10",
          tools: [
            { name: "Prometheus & Grafana", category: "Metrics & Dashboards", desc: "Real-time cluster telemetry, alerting & SLA tracking", icon: "analytics" },
            { name: "Claude & ChatGPT", category: "AI Scripting & IaC", desc: "Synthesizing Terraform, bash scripts & debugging K8s manifests", icon: "smart_toy" },
            { name: "AIOps Incident Bot", category: "Automated Remediation", desc: "LLM-assisted log triage, root-cause diagnosis & runbooks", icon: "bolt" },
            { name: "OpenTelemetry", category: "Distributed Tracing", desc: "Microservice latency tracing & bottleneck identification", icon: "timeline" }
          ],
          pipeline: { left: "K8s Alert", middle: "AIOps Triage", right: "Auto-Heal", leftLabel: "Webhook Trigger", rightLabel: "Resolved in Seconds" }
        }
      ],
      placement: {
        title: "100% Placement Support for DevOps & Cloud Engineers",
        subtext: "From technical portfolio building to live terminal interview preparation, our dedicated placement cell helps you transition into high-paying DevOps and Cloud roles.",
        during: [
          "Week 4: Technical career roadmap & Cloud/DevOps salary trajectory planning",
          "Week 8: GitHub infrastructure portfolio setup with Terraform & Docker projects",
          "Week 14: Kubernetes architecture & AWS networking mock technical evaluation",
          "Week 18: Production-grade CI/CD pipeline & ArgoCD GitOps code review",
          "Week 22: Terminal debugging challenge & scenario-based incident response mocks"
        ],
        after: [
          "Direct referral access to 350+ top tech startups, scale-ups, and MNCs",
          "Exclusive DevOps interview question bank covering K8s, AWS, and Linux internals",
          "Personalized 1-on-1 salary negotiation support for offers up to ₹24L+ LPA",
          "Ongoing access to alumni community and weekly live Q&A sessions",
          "Lifetime resume re-evaluations and senior SRE career progression guidance"
        ],
        network: [
          "Leading Cloud SaaS & Fintech enterprises hiring Kubernetes Engineers",
          "Global IT Consultancies expanding AWS & Multi-Cloud teams",
          "Product engineering firms adopting GitOps and automated delivery",
          "Fast-growing AI and data platforms requiring resilient infrastructure",
          "E-commerce & high-traffic platforms scaling site reliability (SRE)",
          "Fortune 500 tech divisions hiring DevOps and Platform Engineers"
        ],
        stats: [
          { number: "₹14L+", label: "Avg. Starting Package" },
          { number: "96%", label: "Placement Rate" },
          { number: "350+", label: "Hiring Tech Partners" },
          { number: "45 Days", label: "Avg. Time to Placement" }
        ],
        bullets: [
          "Personalized resume and LinkedIn profile optimization for DevOps & SRE keywords",
          "GitHub portfolio showcasing live Terraform code, Helm charts, and CI/CD pipelines",
          "1-on-1 technical mock interviews covering Kubernetes architecture and Linux terminal debugging",
          "Exclusive referral access to product startups, scale-ups, and global tech enterprises"
        ]
      },
      careers: {
        title: "Career Opportunities After DevOps with Gen AI",
        subtext: "DevOps and Cloud engineering are among the highest-paid and most in-demand technical fields globally. Here are the top roles you will be prepared for:",
        marketSentiment: "Global demand for DevOps and Cloud Engineers continues to outpace supply by over 40%. Engineers skilled in Kubernetes, Infrastructure as Code, and AI automation command the highest compensation tiers in modern engineering teams.",
        roles: [
          {
            title: "DevOps Engineer",
            availability: "Immediate Placement",
            duties: "Architects CI/CD automation pipelines, manages containerized services, automates deployments, and maintains scalable cloud infrastructure.",
            keyPoints: [
              "Build zero-downtime GitHub Actions & GitLab CI/CD pipelines",
              "Manage container deployments with Docker & Kubernetes",
              "Automate infrastructure provisioning with modular Terraform",
              "Integrate AI code assistants for rapid pipeline scripting"
            ],
            baseMin: 12,
            baseMax: 20
          },
          {
            title: "Cloud Architect / Engineer",
            availability: "High Demand",
            duties: "Designs multi-region AWS cloud architectures, VPC networking, security boundaries, and enterprise cost governance.",
            keyPoints: [
              "Architect scalable, fault-tolerant AWS multi-tier topologies",
              "Implement IAM least-privilege policies & security compliance",
              "Design serverless architectures and managed database clusters",
              "Optimize monthly cloud spend using AI-driven telemetry"
            ],
            baseMin: 14,
            baseMax: 24
          },
          {
            title: "Site Reliability Engineer (SRE)",
            availability: "Premium Role",
            duties: "Ensures 99.99% system uptime, manages distributed tracing, conducts chaos engineering drills, and remediates incidents.",
            keyPoints: [
              "Define Service Level Objectives (SLOs) and error budgets",
              "Set up Prometheus, Grafana & OpenTelemetry observability",
              "Automate incident root-cause triage using AIOps workflows",
              "Conduct automated failover and disaster recovery drills"
            ],
            baseMin: 15,
            baseMax: 26
          },
          {
            title: "DevSecOps Specialist",
            availability: "High Demand",
            duties: "Integrates continuous security scanning, secret management, vulnerability audits, and compliance into build pipelines.",
            keyPoints: [
              "Automate static and dynamic security scans (SAST/DAST)",
              "Enforce container image signing and vulnerability scanning",
              "Manage secret rotation with HashiCorp Vault and AWS KMS",
              "Ensure SOC2 and ISO compliance through automated checks"
            ],
            baseMin: 13,
            baseMax: 22
          },
          {
            title: "Platform Engineer",
            availability: "Immediate Placement",
            duties: "Builds internal developer platforms (IDP), self-service developer tooling, and automated GitOps application delivery.",
            keyPoints: [
              "Build self-service developer portals on top of Kubernetes",
              "Automate GitOps workflows with ArgoCD and Helm charts",
              "Standardize developer staging and preview environments",
              "Reduce cycle time from commit to production deployment"
            ],
            baseMin: 14,
            baseMax: 25
          }
        ],
        growth: [
          "Year 1-2: Junior/Associate DevOps Engineer -> ₹10L - ₹16L LPA",
          "Year 3-4: Senior DevOps / Cloud Engineer -> ₹18L - ₹28L LPA",
          "Year 5+: Principal Cloud Architect / VP of Infrastructure -> ₹35L - ₹55L+ LPA"
        ],
        salaryGrowth: [
          "After 1 year: 35-50% increment common after mastering Kubernetes and Terraform",
          "After 3 years: 2.5x to 3x starting compensation with AWS certification and GitOps expertise",
          "After 5 years: Senior SREs and Principal Cloud Architects regularly command ₹35L to ₹60L+ LPA"
        ]
      },
      pricingDetail: {
        original: "₹40,000",
        discounted: "₹20,000",
        cashback: "₹2,000",
        final: "₹18,000",
        emi: "₹3,000/month (6 months)",
        rows: [
          { cost: "Course Tuition (24 Weeks)", amount: "₹40,000" },
          { cost: "50% Special Enrollment Discount", amount: "-₹20,000" },
          { cost: "Bonus Cashback (One-time payment)", amount: "-₹2,000" },
          { cost: "Your Final Investment", amount: "₹18,000" }
        ],
        breakdown: [
          { cost: "Course Tuition (24 Weeks)", amount: "₹40,000" },
          { cost: "50% Special Enrollment Discount", amount: "-₹20,000" },
          { cost: "Bonus Cashback (One-time payment)", amount: "-₹2,000" },
          { cost: "Your Final Investment", amount: "₹18,000" }
        ],
        installments: [
          "3-month plan: ₹6,000/month (₹18,000 total)",
          "6-month plan: ₹3,000/month (₹18,000 total)",
          "0% interest EMI options available worldwide",
          "No hidden platform fees or lab charges"
        ],
        discounts: [
          "Enrolling 2+ team members? Get an extra 10% group discount",
          "Corporate upskilling packages available",
          "Early-bird cohort incentives"
        ],
        includes: [
          "24 weeks (6 months) of comprehensive, structured training",
          "Live interactive classes with Principal Cloud & DevOps Architects",
          "Lifetime access to all session recordings and code repositories",
          "Hands-on labs on AWS, Docker, Kubernetes, and Terraform",
          "12+ real-world production projects & GitOps pipelines",
          "10+ mock technical interviews and terminal assessments",
          "GitHub portfolio review and optimization",
          "Industry-recognized globally verifiable DevOps Certification",
          "100% placement support with active job referrals",
          "Lifetime alumni community access and mentor guidance"
        ]
      },
      stories: [
        {
          name: "Vikram R. (Bengaluru)",
          before: "System Administrator earning ₹4.2 LPA",
          after: "DevOps Engineer at Cloud SaaS startup, ₹14.5 LPA",
          body: "I was stuck doing manual server maintenance for years. SkillSha's DevOps with Gen AI course gave me the exact hands-on experience with Kubernetes, Terraform, and GitHub Actions that high-paying tech companies test for. The AIOps modules were a huge differentiator during my interviews.",
          result: "245% salary hike, 100% remote job"
        },
        {
          name: "Pooja N. (Pune)",
          before: "Software QA Engineer wanting to transition to Cloud",
          after: "Site Reliability Engineer (SRE) at Fintech firm, ₹16 LPA",
          body: "The course structure is phenomenal. We built real multi-region EKS clusters and automated GitOps with ArgoCD rather than just watching basic slides. The mentors guided me through technical mock interviews that felt just like the real thing.",
          result: "Transitioned from QA to SRE in 4 months"
        },
        {
          name: "Karan S. (Hyderabad)",
          before: "Fresh Computer Science Graduate",
          after: "Associate Cloud Engineer at Multinational Tech Consultancy, ₹9.5 LPA",
          body: "As a fresher, most companies wanted experienced candidates for DevOps. Having a verifiable GitHub portfolio with production Terraform modules and CI/CD pipelines got me shortlisted immediately. SkillSha's placement team was with me every step.",
          result: "Landed first Cloud engineering role straight out of college"
        }
      ],
      enrollment: [
        { step: "Step 1", title: "Schedule a Free Counseling Call", bullets: ["Connect with a senior DevOps counselor to review your career background", "Understand curriculum tracks, live schedule options & payment plans", "Get personalized roadmap advice with no obligation"] },
        { step: "Step 2", title: "Take the Technical Orientation Assessment", bullets: ["Quick 20-minute evaluation of your baseline technical skills", "Receive tailored prep materials for Linux and Git basics"] },
        { step: "Step 3", title: "Select Your Cohort Schedule", bullets: ["Live Interactive Track: Weekend or weekday evening live classes with mentors", "Flexible Hybrid Track: Self-paced modules with weekly live mentor Q&A"] },
        { step: "Step 4", title: "Complete Enrollment & Cloud Lab Setup", bullets: ["Select payment or 0% interest EMI plan", "Receive credentials to learning portal, Discord community & AWS lab guidelines"] },
        { step: "Step 5", title: "Begin Your DevOps Transformation", bullets: ["Attend cohort orientation", "Kick off Milestone 1: Linux Administration & AI Shell Scripting"] }
      ],
      quickFacts: [
        "Duration: 24 Weeks (6 Months) with flexible scheduling",
        "Format: Live Classes + Hands-on Cloud Workshops + Portfolio Reviews",
        "Cloud Platform: AWS (Amazon Web Services) & Multi-Cloud fundamentals",
        "Cost: 50% discount available (₹18,000 final cost with cashback)",
        "Payment: 0% Interest EMI options worldwide",
        "Placement: 100% Placement Support, 96% Success Rate",
        "Certification: Industry-Recognized DevOps & AIOps Certification",
        "Access: Lifetime access to course recordings, repositories & community"
      ],
      disclaimer: "Disclaimer: Results vary based on individual commitment, prior technical background, and active participation. SkillSha provides comprehensive training, portfolio mentorship, and interview preparation to maximize employment outcomes."
    }
  },
  "performance-marketing-noida": {
    title: "Performance Marketing Course in Noida with Internship",
    certificateTitle: "Performance Marketing with Internship",
    typewriter: ["Performance Marketing", "Google & Meta Ads", "Conversion Tracking & GTM", "Media Buying & ROAS", "Smart Bidding & CRO"],
    description: "Learn to plan, run, track and improve paid campaigns that are judged by results, not impressions. Master paid search, paid social, GTM tracking, conversion analytics, and campaign scaling under Mr. Ibaad with an included internship in Noida.",
    duration: "24 Weeks",
    salary: "₹ 8.5 LPA",
    liveSessions: "45+ hrs",
    projects: "4+",
    milestoneWord: "Ten",
    milestones: [
      {
        number: 1,
        title: "Performance Marketing Foundations & Account Architecture (Weeks 1-2)",
        modules: [
          {
            title: "Foundations & Architecture",
            icon: "query_stats",
            color: "orange",
            bullets: [
              { title: "Performance vs brand marketing — what clients pay for", desc: "Results-driven marketing economics", icon: "payments" },
              { title: "The performance marketing stack: Google, Meta, GTM, GA4, Looker Studio", desc: "Core tool ecosystem", icon: "layers" },
              { title: "Ad account structure: business managers, pixels, conversion APIs", desc: "Enterprise account hierarchy", icon: "settings" },
              { title: "Navigating Google Ads, Meta Ads Manager, and GA4", desc: "Platform workflows and dashboards", icon: "dashboard" },
              { title: "Noida/NCR advertising landscape: local agencies, e-commerce, and B2B", desc: "Sector 62 and NCR demand", icon: "location_on" }
            ]
          }
        ]
      },
      {
        number: 2,
        title: "Strategy, Unit Economics & Media Planning (Weeks 3-4)",
        modules: [
          {
            title: "Media Planning & Unit Economics",
            icon: "calculate",
            color: "blue",
            bullets: [
              { title: "Key metrics: CPA, CAC, ROAS, MER, LTV, AOV, CTR, CPC, CVR", desc: "Conversion metric vocabulary", icon: "trending_up" },
              { title: "Calculating target CPA and break-even ROAS from profit margins", desc: "Unit economics and profitability", icon: "price_change" },
              { title: "Media planning: budget allocation across search, social, and retargeting", desc: "Budget flighting and distribution", icon: "pie_chart" },
              { title: "Audience persona building: intent vs interest, cold vs warm vs hot", desc: "Full-funnel segmentation", icon: "groups" },
              { title: "Briefing creative teams: high-converting ad copy and visual hooks", desc: "Creative strategy and scripting", icon: "rate_review" }
            ]
          }
        ]
      },
      {
        number: 3,
        title: "Google Search Ads Mastery (Weeks 5-6)",
        modules: [
          {
            title: "Search Engine Marketing (SEM)",
            icon: "search",
            color: "indigo",
            bullets: [
              { title: "Keyword research: intent mapping (navigational, informational, transactional)", desc: "High-intent search capture", icon: "search" },
              { title: "Match types (broad, phrase, exact) and negative keyword strategy", desc: "Query funneling and spend protection", icon: "filter_list" },
              { title: "Ad copy: Responsive Search Ads (RSAs), headlines, descriptions, ad assets", desc: "High-CTR ad extensions", icon: "edit_note" },
              { title: "Bidding strategies: Manual CPC, Max Clicks, Target CPA, Target ROAS", desc: "Auction dynamics and smart bidding", icon: "gavel" },
              { title: "Quality Score optimization: CTR, ad relevance, landing page experience", desc: "Lowering CPCs strategically", icon: "verified" }
            ]
          }
        ]
      },
      {
        number: 4,
        title: "Display, YouTube & Performance Max Campaigns (Weeks 7-8)",
        modules: [
          {
            title: "Display & Performance Max",
            icon: "play_circle",
            color: "rose",
            bullets: [
              { title: "Performance Max (PMax): asset groups, audience signals, placement control", desc: "Google AI campaign engine", icon: "auto_mode" },
              { title: "Google Display Network (GDN): audience targeting, placements, topic exclusions", desc: "Visual awareness and retargeting", icon: "visibility" },
              { title: "YouTube Ads: skippable in-stream, in-feed, Shorts ads, video creative strategy", desc: "Video conversion funnels", icon: "smart_display" },
              { title: "Demand Gen campaigns: cross-channel visual storytelling", desc: "Engaging Gmail and Discover feeds", icon: "campaign" },
              { title: "Brand safety, negative placements, and budget pacing controls", desc: "Protecting campaign efficiency", icon: "shield" }
            ]
          }
        ]
      },
      {
        number: 5,
        title: "Meta Ads Suite — Facebook & Instagram (Weeks 9-10)",
        modules: [
          {
            title: "Meta Paid Social",
            icon: "campaign",
            color: "violet",
            bullets: [
              { title: "Campaign Objectives: Leads, Sales, Traffic, Engagement", desc: "Selecting optimal algorithm targets", icon: "ads_click" },
              { title: "Targeting options: Broad targeting, Detailed targeting, Lookalike Audiences", desc: "Machine learning audience signals", icon: "group_add" },
              { title: "Ad creative strategy: Hook-Hold-CTA framework, UGC style, Reels formats", desc: "Thumb-stopping social ads", icon: "video_library" },
              { title: "Advantage+ Shopping Campaigns (ASC) and Advantage+ Placements", desc: "Automated dynamic ad delivery", icon: "shopping_cart" },
              { title: "Meta Pixel, Conversions API (CAPI), and Aggregated Event Measurement", desc: "Post-iOS tracking compliance", icon: "cable" }
            ]
          }
        ]
      },
      {
        number: 6,
        title: "Measurement, Conversion Tracking & GTM (Weeks 11-12)",
        modules: [
          {
            title: "Tracking & Analytics Infrastructure",
            icon: "troubleshoot",
            color: "teal",
            bullets: [
              { title: "Google Tag Manager: containers, tags, triggers, and variables", desc: "Tag orchestration without devs", icon: "terminal" },
              { title: "GA4 event tracking: purchase, lead, add-to-cart, sign-up events", desc: "Custom parameters and conversions", icon: "analytics" },
              { title: "Meta Pixel and CAPI implementation via GTM", desc: "Server and browser-side tagging", icon: "sync_alt" },
              { title: "UTM parameter structure and campaign tracking hygiene", desc: "Eliminating attribution errors", icon: "link" },
              { title: "Consent mode v2, server-side tracking, and cookie deprecation", desc: "Privacy-first tracking resilience", icon: "security" }
            ]
          }
        ]
      },
      {
        number: 7,
        title: "Conversion Rate Optimisation (CRO) & Landing Pages (Weeks 13-14)",
        modules: [
          {
            title: "CRO & Landing Page Architecture",
            icon: "view_quilt",
            color: "amber",
            bullets: [
              { title: "Landing page anatomy: above-the-fold value prop, proof, CTA hierarchy", desc: "High-converting layout rules", icon: "web" },
              { title: "Mobile-first landing page design and speed optimisation", desc: "Eliminating mobile friction", icon: "smartphone" },
              { title: "Heuristic audit frameworks and conversion leak identification", desc: "Locating why visitors leave", icon: "find_in_page" },
              { title: "A/B testing methodology: hypothesis formulation and statistical significance", desc: "Scientific experimentation", icon: "science" },
              { title: "Tools: Microsoft Clarity / Hotjar heatmaps, session recordings", desc: "Observing real user interactions", icon: "contactless" }
            ]
          }
        ]
      },
      {
        number: 8,
        title: "Campaign Optimisation, Scaling & Smart Bidding (Weeks 15-16)",
        modules: [
          {
            title: "Scaling & Bidding Optimization",
            icon: "trending_up",
            color: "emerald",
            bullets: [
              { title: "Daily optimisation routine: search term reports, creative fatigue, frequency caps", desc: "Weekly audit rhythm", icon: "checklist" },
              { title: "Smart Bidding mechanics: how machine learning models adjust bids in real time", desc: "Auction-time optimization", icon: "psychology" },
              { title: "Scaling frameworks: vertical scaling vs horizontal scaling", desc: "Multiplying spend profitably", icon: "expand" },
              { title: "Handling ad fatigue: creative rotation, refreshes, and audience expansion", desc: "Keeping CPAs healthy", icon: "refresh" },
              { title: "Troubleshooting: what to do when CPA spikes or impressions drop", desc: "Rapid campaign triage", icon: "build" }
            ]
          }
        ]
      },
      {
        number: 9,
        title: "Analytics, Attribution & Looker Studio Reporting (Weeks 17-18)",
        modules: [
          {
            title: "Reporting & Attribution",
            icon: "pie_chart",
            color: "blue",
            bullets: [
              { title: "Attribution models: last-click, first-click, data-driven attribution (DDA)", desc: "Understanding multi-touch journeys", icon: "hub" },
              { title: "Post-iOS 14.5 measurement challenges and modeled conversions", desc: "Navigating privacy loss", icon: "query_stats" },
              { title: "Looker Studio: connecting GA4, Google Ads, Meta data sources", desc: "Unified reporting pipelines", icon: "dataset" },
              { title: "Building executive dashboards: spend, revenue, ROAS, CAC, trend charts", desc: "Automating stakeholder reports", icon: "dashboard_customize" },
              { title: "Client and stakeholder reporting: communicating performance insights clearly", desc: "Actionable executive decks", icon: "forum" }
            ]
          }
        ]
      },
      {
        number: 10,
        title: "Performance Internship & Live Capstone (Weeks 19-24)",
        modules: [
          {
            title: "Live Internship & Capstone",
            icon: "handshake",
            color: "orange",
            bullets: [
              { title: "Real-brand campaign audit and performance strategy blueprint", desc: "Live commercial brief", icon: "assignment" },
              { title: "End-to-end campaign deployment: research, setup, creative brief, tracking, launch", desc: "Hands-on execution", icon: "rocket_launch" },
              { title: "Live budget management under mentor supervision with weekly optimization reviews", desc: "Direct spend management", icon: "payments" },
              { title: "Looker Studio dashboard delivery and client presentation", desc: "Client-facing deliverable", icon: "present_to_all" },
              { title: "Resume crafting, portfolio review, mock interviews, and placement introduction rounds", desc: "Career launchpad", icon: "work" }
            ]
          }
        ]
      }
    ],
    faqs: [
      { q: "Who is this course for?", a: "This course is built for job seekers, career changers, junior marketers, marketing executives, agency employees, and business owners looking to master paid advertising (Google Ads, Meta Ads, GTM, GA4, CRO) with hands-on budget management and an included internship in Noida." },
      { q: "What are the prerequisites?", a: "No prior coding or advanced marketing experience is required. Basic computer literacy, familiarity with spreadsheets (Excel/Google Sheets), and curiosity about consumer psychology and analytics are all you need to get started." },
      { q: "Does this course include an internship?", a: "Yes. Milestone 10 (Weeks 19-24) includes a structured performance marketing internship where you audit live accounts, build end-to-end campaigns, manage tracking setups, and work on real portfolio deliverables with mentor reviews." },
      { q: "What is the batch schedule and format?", a: "We offer both classroom/hybrid batches at our Noida Sector 2 centre (near Sector 16 Metro) and interactive live online batches (weekday evenings and weekend cohorts). All sessions are recorded and accessible with lifetime updates." },
      { q: "What budget will I manage during the course?", a: "You will configure and manage live search and social campaign budgets under mentor guidance, learning real bidding rules, ROAS calculations, and budget pacing without wasting spend." },
      { q: "How is this different from Skillsha's general Digital Marketing course?", a: "The general Digital Marketing course covers organic channels (SEO, content, organic social, email). This Performance Marketing course focuses intensely on paid media, media buying, ROAS, Google Ads, Meta Ads, GTM conversion tracking, landing page CRO, and paid scaling." },
      { q: "What certifications will I earn?", a: "You receive the Skillsha Performance Marketing Certification, along with preparation to clear Google Ads Search & Display certifications, Meta Certified Digital Marketing Associate, and Google Analytics (GA4) Certification." },
      { q: "Does Skillsha offer placement support for this course?", a: "Yes. Skillsha provides 100% placement support including resume crafting, Looker Studio portfolio audits, 1-on-1 mock interviews with media buyers, and direct referrals to hiring agencies and startups across Noida and NCR." },
      { q: "What salary can I expect after this course in Noida/NCR?", a: "Entry-level performance marketing roles in Noida/NCR typically start at ₹3.2 LPA to ₹5.5 LPA. Candidates with 1-2 years experience or strong capstone portfolios frequently secure ₹6 LPA to ₹8.5+ LPA." },
      { q: "Can I pay the fee in installments (EMI)?", a: "Yes. We offer 0% interest EMI options spread across 3 months (₹5,400/mo) or 6 months (₹2,750/mo), as well as a ₹2,000 bonus cashback on one-time payments." },
      { q: "What tools will I get access to?", a: "You will master Google Ads, Meta Ads Manager, Google Tag Manager (GTM), Google Analytics 4 (GA4), Looker Studio, Microsoft Clarity / Hotjar, ChatGPT & Claude for ad copy hooks, and Canva/Figma for ad creative mockups." },
      { q: "What is the batch size?", a: "To maintain close 1-on-1 mentor guidance during ad setups and live campaign reviews, cohort sizes are strictly capped at 15 to 20 students." },
      { q: "How does the offline / hybrid mode work at the Noida centre?", a: "Students in Noida/NCR can attend practical lab sessions and live classroom lectures at our centre (D-34, Sector 2, Noida, near Sector 16 Metro), interact directly with mentors, and collaborate with peers." },
      { q: "What if I miss a live class?", a: "Every session is recorded in HD and uploaded to your student portal within 24 hours. You also have weekly open doubt-clearing hours with instructors." },
      { q: "How do I get my doubt cleared outside class hours?", a: "You get direct access to our private community and mentor channels on Discord/WhatsApp, where mentors and teaching assistants resolve queries within a few hours." },
      { q: "What is the refund policy?", a: "We provide a transparent 7-day money-back guarantee. If you attend the first week and feel the course does not meet your expectations, you can request a 100% refund, no questions asked." },
      { q: "How does Skillsha handle AI tools in performance marketing?", a: "We teach you how to use Generative AI tools (ChatGPT, Claude, Midjourney) responsibly to accelerate audience research, generate dozens of hook variations, brainstorm angle ideas, and write ad copy — while keeping human strategic thinking at the core." },
      { q: "How do I enrol?", a: "You can schedule a free counseling session on this page, connect with our program advisor to assess your career goals, select your batch schedule, and complete enrollment online or at our Noida centre." }
    ],
    portfolioProjects: [
      {
        milestone: 3,
        codename: "AURA",
        tagline: "Local Business Lead Gen Campaign",
        description: "Deploy a full Google Search Ads lead campaign for a Noida healthcare or real estate client, complete with call extensions, GTM form-submit tracking, and negative keyword lists.",
        bg: "#F9C5C0",
        shape: "star4"
      },
      {
        milestone: 5,
        codename: "ECHO",
        tagline: "E-Commerce Meta & Shopping Engine",
        description: "Set up Meta Advantage+ Shopping and Google PMax campaigns with catalog feeds, dynamic product ads, and Custom Audiences targeting high-intent purchasers.",
        bg: "#C5E3F9",
        shape: "diamond"
      },
      {
        milestone: 6,
        codename: "NEXUS",
        tagline: "Full-Funnel GTM & GA4 Tracking Audit",
        description: "Architect a robust GTM server/client tagging container, implement GA4 enhanced e-commerce events, Meta Conversions API (CAPI), and debug conversion leaks.",
        bg: "#D4F1C5",
        shape: "hexburst"
      },
      {
        milestone: 8,
        codename: "PULSE",
        tagline: "60-Day Scaling & Looker Studio Pack",
        description: "Build an automated Looker Studio executive dashboard consolidating Google Ads and Meta spend, ROAS, CPA, and draft a 60-day budget scaling strategy.",
        bg: "#F9E4C5",
        shape: "starburst"
      }
    ],
    flagshipContent: {
      heroSubtext: "Are you looking to build a high-income career in paid media, media buying, and conversion tracking? Skillsha's Performance Marketing Course in Noida gives you hands-on experience running live paid campaigns on Google and Meta Ads with real budgets, conversion analytics, and an included internship.\n\nNoida and NCR are home to hundreds of high-growth startups, D2C brands, and marketing agencies searching for talent that understands ROAS, GTM, and CAC over vanity impressions. Learn practical performance marketing from Mr. Ibaad and graduate with a verified campaign portfolio.\n\nSpecial Offer: 50% Discount (₹15,500 instead of ₹31,000) + ₹2,000 Cashback + 0% Interest EMI Available in Noida",
      whyChooseList: {
        placement: [
          "Direct referrals to 350+ agencies, D2C brands, and startups across Noida & NCR",
          "Mock interviews conducted by active media buyers and performance marketers",
          "Resume and Looker Studio portfolio review tailored to modern hiring demands",
          "Dedicated placement coordinator sending curated performance marketing openings",
          "Job readiness assessment and interview question packs based on recent hiring rounds"
        ],
        ai: [
          "Generate 20+ ad copy angles, hooks, and CTAs in minutes using ChatGPT and Claude",
          "Leverage AI image prompts for fast UGC-style ad creatives and concept testing",
          "Understand Smart Bidding machine learning algorithms in Google and Meta Ads",
          "Automate campaign performance summaries and ad creative fatigue detection"
        ],
        trainers: [
          {
            name: "Mr. Ibaad",
            title: "SEM & Conversion Rate Optimization Specialist",
            bullets: [
              "12+ years experience in digital marketing, paid search, and conversion optimization",
              "Specialization: Google Search Ads, Smart Bidding, and CRO landing page architecture",
              "Managed ₹10Cr+ in ad spend across 50+ clients from startups to enterprise brands",
              "Key strength: Breaks down complex bidding strategies and ROAS equations into actionable steps"
            ],
            quote: "Ibaad explains complex bidding strategies and ROAS equations in plain Hindi and English.",
            exp: "12+ Yrs Exp",
            img: ""
          },
          {
            name: "Mr. Akshay Mishra",
            title: "Social Media & Brand Strategy Specialist",
            bullets: [
              "10+ years in paid social advertising, creative strategy, and brand acquisition",
              "Specialization: High-converting Meta Ad creative funnels and audience segmentation",
              "Managed performance campaigns for lifestyle, tech, and fast-growing D2C brands",
              "Key strength: Teaches you how to build creative hooks that stop the thumb scroll"
            ],
            quote: "Akshay's creative frameworks completely changed how I approach Facebook & Instagram ads.",
            exp: "10+ Yrs Exp",
            img: ""
          },
          {
            name: "Ms. Hema",
            title: "Tracking, Automation & Retention Specialist",
            bullets: [
              "6+ years in marketing automation, funnel optimization, and tag management",
              "Specialization: Google Tag Manager, GA4 event tracking, and customer retention funnels",
              "Expert in setting up server-side tagging and Conversions API (CAPI)",
              "Key strength: Eliminates conversion leakage and ensures 100% data tracking hygiene"
            ],
            quote: "Hema's GTM walkthrough made technical tracking easy even for a non-coder.",
            exp: "6+ Yrs Exp",
            img: ""
          }
        ],
        pricing: [
          "Regular Course Fee: ₹31,000",
          "Special Discount: ₹15,500 (50% Off)",
          "Bonus: ₹2,000 Cashback on One-Time Payment",
          "Net Investment: ₹13,500 with Cashback",
          "0% Interest EMI: 3-month (₹5,400/mo) or 6-month (₹2,750/mo)",
          "Includes full internship, live budget labs, and verified certification"
        ]
      },
      differencesSubtext: "Forget generic marketing tutorials that only show impressions. We build data-driven media buyers with real ad budgets, live GTM tracking, and verifiable Looker Studio reporting.",
      differences: [
        {
          title: "1. Real Paid Campaigns & Live Budgets",
          bullets: [
            "Deploy live Google Search and Meta Ads campaigns with actual budgets",
            "Test and optimize bidding strategies (Target CPA, Target ROAS, Max Conversions)",
            "Analyze real conversion data, search query reports, and click-through rates",
            "Learn to troubleshoot live campaign performance dips under mentor supervision"
          ]
        },
        {
          title: "2. Technical Tracking & Tag Management",
          bullets: [
            "End-to-end Google Tag Manager (GTM) setup for form leads and purchases",
            "Implement GA4 custom events, parameters, and conversion triggers",
            "Deploy Meta Pixel & Conversions API (CAPI) for accurate tracking post-iOS 14",
            "Eliminate attribution errors with clean UTM naming conventions"
          ]
        },
        {
          title: "3. Conversion Rate Optimisation (CRO) Lab",
          bullets: [
            "Conduct heuristic audits to locate why visitors bounce without converting",
            "Design high-converting mobile-first landing pages with clear above-the-fold value",
            "Run A/B split tests on headlines, CTA buttons, and form lengths",
            "Analyze heatmap data with Microsoft Clarity and Hotjar"
          ]
        },
        {
          title: "4. Included Performance Marketing Internship",
          bullets: [
            "Work on a structured 6-week live brand capstone in Milestone 10",
            "Build an interactive Looker Studio dashboard showing client ROAS and CPA",
            "Graduate with tangible proof of work rather than just a theoretical diploma",
            "Receive mentor recommendations and verification letters for recruiters"
          ]
        }
      ],
      skills: [
        {
          category: "Content & Creative",
          list: [
            "High-converting ad copywriting for Search and Meta",
            "Hook-Hold-CTA scripting for Reels and Shorts",
            "UGC and founder-led creative brief frameworks",
            "Using AI for rapid creative variations and headlines",
            "Designing click-worthy display and carousel ad mockups"
          ]
        },
        {
          category: "Paid Search (Google Ads)",
          list: [
            "Account structure and campaign hierarchy",
            "Intent-based keyword research and negative lists",
            "Responsive Search Ads (RSAs) and asset extensions",
            "Quality Score optimization (CTR, relevance, landing page)",
            "Performance Max (PMax) asset groups and audience signals"
          ]
        },
        {
          category: "Paid Social (Meta Ads)",
          list: [
            "Meta Ads Manager navigation and campaign objectives",
            "Advantage+ Shopping Campaigns (ASC) and broad targeting",
            "Custom Audiences and Lookalike (LAL) creation",
            "Creative testing methodologies and ad fatigue management",
            "Instagram Stories, Reels, and feed ad placements"
          ]
        },
        {
          category: "Measurement & Tracking",
          list: [
            "Google Tag Manager (GTM) containers, tags, and triggers",
            "Google Analytics 4 (GA4) event and conversion setup",
            "Meta Pixel and Conversions API (CAPI) integration",
            "Standardized UTM parameters and campaign naming hygiene",
            "Attribution models: last-click vs data-driven attribution (DDA)"
          ]
        },
        {
          category: "CRO & Landing Pages",
          list: [
            "Landing page wireframing and conversion copywriting",
            "Mobile UX optimization and page speed factors",
            "Heuristic audits to identify drop-off points",
            "A/B testing hypotheses and statistical significance",
            "Session recording and heatmap analysis via Clarity"
          ]
        },
        {
          category: "Scaling & Reporting",
          list: [
            "Vertical and horizontal ad account scaling frameworks",
            "Unit economics: CAC, LTV, ROAS, and breakeven equations",
            "Building automated Looker Studio executive dashboards",
            "Client performance reporting and insight communication",
            "Daily, weekly, and monthly campaign audit routines"
          ]
        }
      ],
      placement: {
        during: [
          "Week 4: Career orientation on Noida & Delhi-NCR performance marketing landscape",
          "Week 8: Resume and LinkedIn optimization targeting media buyer and SEM roles",
          "Week 12: Mock technical interview round 1 (account setups & keyword strategy)",
          "Week 16: Looker Studio portfolio review with media buyer feedback",
          "Week 20: Mock interview round 2 (live case-study solving & budget scaling logic)"
        ],
        after: [
          "Profile featured on Skillsha's hiring portal with direct access to 350+ partners",
          "Dedicated placement coordinator shares 2-3 verified job openings weekly",
          "Direct candidate submissions to hiring agencies in Sector 62, Sector 18, and NCR",
          "Weekly alumni interview prep sessions and case-study discussions",
          "Skill verification and certificate authentication for employers"
        ],
        network: [
          "Performance marketing agencies across Noida Sectors 2, 16, 62, and 63",
          "D2C and e-commerce brands based in Delhi-NCR",
          "B2B SaaS companies and IT service providers in Noida Tech Parks",
          "Real estate and healthcare lead generation marketing teams",
          "Remote agency opportunities across India and international clients"
        ]
      },
      careers: {
        roles: [
          { title: "Performance Marketer / Media Buyer", salary: "₹3.5 - 5.5 Lakh/year", duties: "End-to-end campaign execution, ad budget allocation, ROAS optimization", availability: "Performance agencies, D2C brands, startups" },
          { title: "Google Ads / SEM Specialist", salary: "₹3.5 - 6.0 Lakh/year", duties: "Search campaigns, keyword research, bidding strategies, Quality Score", availability: "Digital agencies, SaaS companies, lead-gen firms" },
          { title: "Paid Social Specialist (Meta Ads)", salary: "₹3.2 - 5.0 Lakh/year", duties: "Facebook/Instagram ads, creative testing, audience segmentation", availability: "E-commerce brands, fashion, D2C, marketing agencies" },
          { title: "CRO & Landing Page Executive", salary: "₹4.0 - 6.5 Lakh/year", duties: "Landing page optimization, A/B testing, user behavior analytics", availability: "Growth teams, e-commerce, tech startups" },
          { title: "Digital Media Planner / Growth Associate", salary: "₹4.5 - 7.5 Lakh/year", duties: "Multi-channel media mix planning, budget forecasting, Looker dashboards", availability: "Mid-to-large agencies, enterprise marketing teams" }
        ],
        growth: [
          "Year 1-2: Media Buyer / SEM Specialist managing ₹2L - ₹10L monthly budgets",
          "Year 3-4: Senior Performance Marketer / Team Lead managing ₹25L+ monthly budgets",
          "Year 5+: Head of Performance Marketing, Growth Director, or Agency Lead"
        ],
        salaryGrowth: [
          "After 2 years: ₹6 - 9 Lakh per year",
          "After 4 years: ₹10 - 16 Lakh per year",
          "After 6 years: ₹18 - 25+ Lakh per year in leadership & growth roles"
        ]
      },
      pricingDetail: {
        rows: [
          { cost: "Regular Course Fee", amount: "₹31,000" },
          { cost: "Special Discount (50% Off)", amount: "₹15,500" },
          { cost: "Bonus Cashback (One-Time)", amount: "₹2,000" },
          { cost: "Final Net Investment", amount: "₹13,500" }
        ],
        installments: [
          "3-month plan: ₹5,400/month (0% interest)",
          "6-month plan: ₹2,750/month (0% interest)",
          "Transparent pricing with no hidden registration or exam charges",
          "Multiple payment options: UPI, Net Banking, Credit/Debit cards"
        ],
        discounts: [
          "Enrolling 2+ people? Extra 10% group discount per person",
          "Corporate and team upskilling packages available in Noida",
          "Alumni referral incentives"
        ],
        includes: [
          "24 weeks (6 months) of structured performance marketing training",
          "Interactive live classes with Mr. Ibaad and experienced media buyers",
          "Live campaign labs managing real search and social ad budgets",
          "Full 6-week performance marketing internship in Milestone 10",
          "Hands-on Google Tag Manager, GA4, and Meta Pixel implementation",
          "Looker Studio portfolio and executive dashboard build",
          "10+ 1-on-1 mock technical interviews and case study prep",
          "Industry-recognized Skillsha Performance Marketing Certificate",
          "100% placement support with direct agency introductions in Noida/NCR",
          "Lifetime access to session recordings and curriculum updates",
          "Alumni network and active private mentor community access"
        ]
      },
      stories: [
        {
          name: "Aman V. (Noida)",
          before: "Working as a general social media executive earning ₹2.2 Lakh/year",
          after: "Performance Marketer at Noida D2C brand earning ₹5.2 Lakh/year",
          body: "I was only posting graphics on Instagram before this course. Skillsha's Performance Marketing course taught me actual media buying, Meta ASC campaigns, and GTM tracking. The capstone project gave me real numbers to show in interviews.",
          result: "136% salary increase within 2 months of completion"
        },
        {
          name: "Kavita S. (Delhi)",
          before: "Fresh graduate without technical marketing background",
          after: "SEM Executive at Sector 62 Digital Agency earning ₹4.0 Lakh/year",
          body: "Mr. Ibaad's sessions on Google Search Ads and Smart Bidding made everything clear. We practiced keyword intent and negative lists on real accounts. Having a verified Looker Studio dashboard set me apart from other freshers.",
          result: "Landed first job within 30 days of internship completion"
        },
        {
          name: "Rahul M. (Ghaziabad)",
          before: "Freelancer struggling with inconsistent ad results and low client retainers",
          after: "Senior Media Buyer managing ₹15L monthly ad spend, earning ₹7.5 Lakh/year",
          body: "Learning CRO and proper GA4/CAPI tracking was the biggest turning point. I stopped guessing why campaigns failed and started fixing conversion drop-offs. Skillsha helped me transition to a high-paying full-time role.",
          result: "Stable corporate career with 2x income growth"
        }
      ],
      enrollment: [
        { step: "Step 1", title: "Schedule a Free Counseling Call", bullets: ["Connect with a Skillsha course advisor to evaluate your career goals", "Understand batch options (Classroom in Sector 2 Noida vs Live Online)", "Review installment and cashback payment options", "Phone: +91 73030 82191 / +91 80907 25049, Email: info@skillsha.com"] },
        { step: "Step 2", title: "Attend the Strategy Orientation", bullets: ["Short 20-minute evaluation to align your current marketing knowledge", "Learn how the live budget labs and internship milestones operate", "Receive onboarding checklist for Google Ads and Meta accounts"] },
        { step: "Step 3", title: "Select Your Learning Mode", bullets: ["Classroom/Hybrid Track: In-person lab sessions at Sector 2 Noida centre (near Sector 16 Metro)", "Live Online Track: Real-time interactive weekend or weekday evening cohorts"] },
        { step: "Step 4", title: "Complete Enrollment", bullets: ["Choose one-time payment with ₹2,000 cashback or 0% interest EMI", "Sign the student enrollment agreement and receive portal credentials", "Join the private student cohort and mentor channel"] },
        { step: "Step 5", title: "Begin Your Performance Marketing Track", bullets: ["Attend cohort kick-off session", "Start Milestone 1: Performance Marketing Foundations & Account Architecture"] }
      ],
      quickFacts: [
        "Duration: 24 Weeks (6 Months) with flexible schedules",
        "Format: Classroom/Hybrid in Sector 2 Noida + Live Online",
        "Tuition: ₹15,500 (50% discount) with ₹2,000 cashback option",
        "Payment: 0% Interest EMI from ₹2,750/month",
        "Internship: Included 6-week hands-on performance capstone",
        "Placement: 100% placement support with 96% placement rate",
        "Certification: Skillsha Performance Marketing Verified Certificate",
        "Lead Trainer: Mr. Ibaad (SEM & CRO Expert, 12+ Yrs Experience)",
        "Location: D-34, Sector 2, Noida, UP (near Sector 16 Metro)"
      ],
      disclaimer: "Disclaimer: Results vary based on individual effort, prior background, and market conditions. While we maintain a 96% placement track record and provide 100% placement support, employment and exact salaries are not guaranteed. Course outcomes depend on active cohort participation and portfolio completion."
    }
  }
};

export const MENTORS_LIST = [
  { name: "Abhay", img: "/files/Mentors/student-photo-1.webp", company: "Zoho" },
  { name: "Pankhuri", img: "/files/Mentors/student-photo-2.webp", company: "Flipkart" },
  { name: "Lakshit", img: "/files/Mentors/student-photo-3.webp", company: "Razorpay" },
  { name: "Laxmi", img: "/files/Mentors/student-photo-4.webp", company: "Freshworks" },
  { name: "Gauri", img: "/files/Mentors/student-photo-5.webp", company: "Zomato" },
  { name: "Priya", img: "/files/Mentors/student-photo-6.webp", company: "Meesho" },
  { name: "Yogesh", img: "/files/Mentors/student-photo-7.webp", company: "Swiggy" },
  { name: "Ahmad", img: "/files/Mentors/student-photo-8.webp", company: "Paytm" },
  { name: "Abhishek", img: "/files/Mentors/student-photo-9.webp", company: "Cred" },
  { name: "Riya", img: "/files/Mentors/student-photo-10.webp", company: "Nykaa" },
  { name: "Sneha", img: "/files/Mentors/student-photo-12.webp", company: "Zepto" },
  { name: "Manish", img: "/files/Mentors/student-photo-13.webp", company: "PhonePe" },
  { name: "Deepika", img: "/files/Mentors/student-photo-14.webp", company: "Uber" },
  { name: "Alok", img: "/files/Mentors/student-photo-15.webp", company: "Tata Elxsi" },
  { name: "Shweta", img: "/files/Mentors/student-photo-16.webp", company: "Wipro" },
  { name: "Rahul", img: "/files/Mentors/student-photo-17.webp", company: "TCS" },
  { name: "Kavita", img: "/files/Mentors/student-photo-18.webp", company: "Cognizant" },
  { name: "Suresh", img: "/files/Mentors/student-photo-19.webp", company: "Capgemini" },
  { name: "Meera", img: "/files/Mentors/student-photo-20.webp", company: "HCLTech" },
  { name: "Vikram", img: "/files/Mentors/student-photo-21.webp", company: "Tech Mahindra" },
  { name: "Swati", img: "/files/Mentors/student-photo-22.webp", company: "LTIMindtree" },
  { name: "Gaurav", img: "/files/Mentors/student-photo-23.webp", company: "Hexaware" },
  { name: "Kiran", img: "/files/Mentors/student-photo-24.webp", company: "Mphasis" },
  { name: "Sunita", img: "/files/Mentors/student-photo-25.webp", company: "Genpact" },
  { name: "Rajesh", img: "/files/Mentors/student-photo-26.webp", company: "Birlasoft" },
  { name: "Anil", img: "/files/Mentors/student-photo-27.webp", company: "KPIT" },
  { name: "Pooja", img: "/files/Mentors/student-photo-28.webp", company: "UST" },
  { name: "Deepak", img: "/files/Mentors/student-photo-29.webp", company: "Coforge" },
  { name: "Ritu", img: "/files/Mentors/student-photo-30.webp", company: "Virtusa" }
];

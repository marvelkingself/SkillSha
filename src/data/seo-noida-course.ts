import type { CourseData } from "@/data/courses";

// SEO Course in Noida with Gen AI. Curriculum v1.0, content prepared 10 December 2026.
// Copy follows the approved content document. Offer ends 31 December 2026: update the fee, hero line,
// pricing blocks, Quick Facts and the schema priceValidUntil on that date.
export const SEO_NOIDA_COURSE: CourseData = {
  title: "SEO Course in Noida with Gen AI",
  certificateTitle: "SEO with Gen AI",
  typewriter: ["SEO with Gen AI", "Technical SEO", "Local SEO", "AI Search (AEO/GEO)", "Search Console & GA4"],
  description: "Learn SEO, AI search (AEO/GEO) and Gen AI workflows in a 3–4 month SkillSha course in Noida with projects, paid internship and placement assistance.",
  duration: "3–4 Months",
  salary: "₹1.0–4.2 LPA",
  liveSessions: "Hindi & English",
  projects: "5 (3 featured capstones)",
  milestoneWord: "8",
  milestones: [
    {
      number: 1,
      title: "SEO Foundations & How Search Works (Weeks 1–2)",
      modules: [{
        title: "SEO Foundations", icon: "travel_explore", color: "orange",
        bullets: [
          { title: "How search engines crawl, index and rank: Crawl → Index → Serve", icon: "travel_explore" },
          { title: "Types of SEO: on-page, technical, off-page, local, e-commerce", icon: "category" },
          { title: "Search intent and the results page, including AI Overviews and AI Mode", icon: "manage_search" },
          { title: "Setting up Search Console, GA4 and Bing Webmaster Tools", icon: "settings" },
          { title: "Gen AI basics for SEOs: prompting, limits, verification", icon: "psychology" }
        ]
      }]
    },
    {
      number: 2,
      title: "Keyword Research & Search Intent (Weeks 3–4)",
      modules: [{
        title: "Keyword Research", icon: "key", color: "blue",
        bullets: [
          { title: "Seed keywords, volume, difficulty and intent classification", icon: "key" },
          { title: "Topic clusters and pillar pages", icon: "hub" },
          { title: "Competitor and content-gap analysis", icon: "compare_arrows" },
          { title: "AI-assisted clustering and brief writing, with human review", icon: "smart_toy" },
          { title: "Local and question-based keywords for Noida and NCR", icon: "location_on" }
        ]
      }]
    },
    {
      number: 3,
      title: "On-Page SEO & Content Optimization (Weeks 5–6)",
      modules: [{
        title: "On-Page SEO", icon: "article", color: "indigo",
        bullets: [
          { title: "Titles, meta descriptions, headings, URLs and internal links", icon: "title" },
          { title: "People-first content and E-E-A-T signals", icon: "verified" },
          { title: "Content refresh, duplicate content and keyword cannibalisation", icon: "refresh" },
          { title: "Image SEO and snippet optimization", icon: "image" },
          { title: "AI-assisted drafting workflow: outline, draft, fact-check, edit", icon: "edit_note" }
        ]
      }]
    },
    {
      number: 4,
      title: "Technical SEO & Site Audits (Weeks 7–8)",
      modules: [{
        title: "Technical SEO", icon: "build", color: "teal",
        bullets: [
          { title: "Crawlability and indexing: robots.txt, sitemaps, canonicals, redirects, status codes", icon: "account_tree" },
          { title: "Site architecture and internal linking", icon: "lan" },
          { title: "Core Web Vitals and page speed", icon: "speed" },
          { title: "Structured data (JSON-LD) and validation", icon: "data_object" },
          { title: "Crawling with Screaming Frog; JavaScript SEO basics", icon: "bug_report" }
        ]
      }]
    },
    {
      number: 5,
      title: "Off-Page SEO & Link Building (Weeks 9–10)",
      modules: [{
        title: "Off-Page SEO", icon: "link", color: "rose",
        bullets: [
          { title: "How links work and what makes a link valuable", icon: "link" },
          { title: "Ethical outreach, digital PR and broken-link building", icon: "campaign" },
          { title: "Brand mentions and citations", icon: "record_voice_over" },
          { title: "Backlink audits with Ahrefs or Semrush; link-spam policy awareness", icon: "policy" },
          { title: "AI-assisted prospecting, with every outreach email reviewed by a human", icon: "mail" }
        ]
      }]
    },
    {
      number: 6,
      title: "Local & E-commerce SEO (Weeks 11–12)",
      modules: [{
        title: "Local & E-commerce SEO", icon: "storefront", color: "amber",
        bullets: [
          { title: "Google Business Profile setup and optimization", icon: "storefront" },
          { title: "Reviews, citations, NAP consistency and local landing pages", icon: "reviews" },
          { title: "Local pack tracking for Noida and NCR businesses", icon: "map" },
          { title: "E-commerce SEO: category and product pages, product structured data", icon: "shopping_cart" },
          { title: "Scaling content safely and avoiding scaled content abuse", icon: "shield" }
        ]
      }]
    },
    {
      number: 7,
      title: "AI Search Optimization (AEO/GEO) & Automation (Weeks 13–14)",
      modules: [{
        title: "AI Search & Automation", icon: "auto_awesome", color: "violet",
        bullets: [
          { title: "How AI Overviews and AI Mode retrieve pages; eligibility basics", icon: "auto_awesome" },
          { title: "Answer-first page structure: definitions, FAQs, comparison tables", icon: "quiz" },
          { title: "Entity consistency: Organization, Course and Person schema", icon: "schema" },
          { title: "Observing AI answers in Google, ChatGPT search, Perplexity and Copilot with a repeatable test-prompt method", icon: "visibility" },
          { title: "Automating SEO workflows with Sheets, Make or Zapier and LLM prompts", icon: "loop" }
        ]
      }]
    },
    {
      number: 8,
      title: "Analytics, Reporting & Career Prep (Weeks 15–16)",
      modules: [{
        title: "Analytics & Career Prep", icon: "monitoring", color: "emerald",
        bullets: [
          { title: "Search Console performance analysis: queries, pages, CTR, indexing", icon: "query_stats" },
          { title: "GA4 and Looker Studio dashboards", icon: "dashboard" },
          { title: "Client-style SEO reporting and KPIs", icon: "summarize" },
          { title: "Capstone presentation; paid internship on real-world projects after course completion", icon: "present_to_all" },
          { title: "Resume, portfolio and mock interviews", icon: "work" }
        ]
      }]
    }
  ],
  faqs: [
    { q: "What is the SEO Course in Noida with Gen AI at SkillSha?", a: "It is a 3–4 month program that teaches search engine optimization from the basics to AI-search readiness. You practise on live-style projects, use Gen AI tools for research and workflow automation, and finish with a paid internship." },
    { q: "Who should join this course?", a: "Freshers, students, graduates, working professionals, freelancers, business owners and career switchers. It is not the right fit if you want guaranteed rankings or quick tricks, because SEO takes steady work." },
    { q: "Do I need prior experience or coding knowledge?", a: "No SEO experience or coding is needed. Basic computer skills and a Google account help." },
    { q: "How long is the course, and in which language is it taught?", a: "It runs for 3–4 months depending on the batch. Classes are taught in Hindi and English, while tool names and industry terms stay in English." },
    { q: "What is the fee?", a: "The regular fee is ₹31,000. With the current 50% offer you pay ₹15,500, inclusive of GST, until 31 December 2026. You can pay by cash, card or EMI. Ask the counsellor for EMI terms." },
    { q: "What will I learn?", a: "Keyword research, on-page SEO, technical audits, link building, local SEO, AI-search optimization (AEO/GEO), Gen AI workflows, analytics and reporting across 8 milestones." },
    { q: "Which tools will I use?", a: "Google Search Console, GA4, Looker Studio, Screaming Frog, PageSpeed Insights, schema validators, Semrush or Ahrefs, Keyword Planner and AI assistants. Ask your counsellor which tools are free, trial or paid for your batch." },
    { q: "How is Gen AI used, and will AI replace SEOs?", a: "AI is used to speed up clustering, briefs, audits and automation. You fact-check every output, because AI can invent facts and produce generic content. AI changes the work, but strategy, verification and judgement still need a person." },
    { q: "Is SEO still relevant with Google AI Overviews and AI Mode?", a: "Yes. Google's guidance says a page must be indexed and eligible to show with a snippet to appear as a supporting link in its AI features, and it lists no extra technical requirements. Core SEO is therefore still the foundation, and the course adds answer-first content structure on top. Source: Google Search Central, AI features and your website (https://developers.google.com/search/docs/appearance/ai-features)." },
    { q: "What are AEO and GEO, and how are they different from SEO?", a: "AEO (answer engine optimization) and GEO (generative engine optimization) mean structuring accurate content so that answer engines can find and use it. They build on SEO instead of replacing it. No one can guarantee an AI citation, and SkillSha does not promise one." },
    { q: "Is an internship included?", a: "Yes. Every learner who completes the course gets a paid internship on real-world projects, with no separate selection test. The stipend is not fixed and is not guaranteed; it may be around ₹10,000–₹15,000. An internship is a learning opportunity, not a job offer." },
    { q: "Will I get a job after this course?", a: "SkillSha provides placement assistance: resume reviews, mock interviews and referrals. It does not guarantee a job. Your portfolio, communication and effort decide the outcome." },
    { q: "Which jobs can I apply for, and what do they pay?", a: "SEO Executive, SEO Analyst, Technical SEO Analyst, Content or SEO Strategist, Local SEO Specialist and Digital Marketing Executive. AmbitionBox lists SEO Executive pay at about ₹1.0–4.2 lakh per year in India and ₹1.1–4.0 lakh in Noida (updated 24 March 2025). These are third-party estimates, not SkillSha results." },
    { q: "Do I get a certificate?", a: "Yes. You receive a SkillSha Certificate of Completion after finishing the course and the final capstone. You can verify it on SkillSha's certificate page (https://skillsha.com/certificate)." },
    { q: "How is this different from SkillSha's Digital Marketing course?", a: "The Digital Marketing course (https://skillsha.com/course/digital-marketing-course-in-noida-with-gen-ai) covers many channels and includes a short SEO module. This course focuses only on SEO: technical audits, local SEO, AI-search optimization and reporting." },
    { q: "Can working professionals and students join?", a: "Yes. SkillSha runs weekday and weekend tracks across its programs. Ask the counsellor which one is open for this batch." },
    { q: "Is the course online or offline?", a: "SkillSha offers online, offline and hybrid formats. Your counsellor confirms the options open for your batch." },
    { q: "What is the refund policy?", a: "Under the official policy, you get a full refund if you cancel in writing within 3 working days of enrollment and before attending the first session. A partial refund of up to 60% may apply if you have completed less than 25% of the course. No refund is given after 50% completion. Read the full Refund Policy (https://skillsha.com/refund-policy)." },
    { q: "How soon will SEO results show, and what are the limits?", a: "Rankings depend on competition, site quality and time, so no course can promise positions. Expect steady practice, some technical learning, and regular updates to your skills as search changes." }
  ],
  portfolioProjects: [
    { milestone: 4, codename: "CRAWL", tagline: "Audit a Live Website End to End", description: "Run a technical and on-page audit, prioritise fixes and present a client-style report.", bg: "#C5E3F9", shape: "hexburst" },
    { milestone: 6, codename: "LOCAL", tagline: "Launch Local SEO for a Noida Business", description: "Build a Google Business Profile plan, citation list, review strategy and local landing page outline.", bg: "#D4F1C5", shape: "flower" },
    { milestone: 7, codename: "ANSWER", tagline: "Rebuild Pages for AI Search", description: "Restructure existing pages into answer-first formats, add schema, and test them against a set of prompts.", bg: "#F9E4C5", shape: "starburst" }
  ],
  flagshipContent: {
    heroSubtext: "SkillSha's SEO Course in Noida with Gen AI teaches you how search engines find, understand and rank web pages, and how to use AI tools for research, audits and content without losing accuracy. You start with SEO fundamentals, move to technical SEO, local SEO and link building, then learn how to make pages ready for AI search features such as Google AI Overviews and AI Mode.\n\nYou finish with audit reports, keyword maps and dashboards, followed by a paid internship on real-world projects. Together these make a portfolio you can show employers.\n\nSpecial Offer: 50% off. Pay ₹15,500 instead of ₹31,000, inclusive of GST. Offer valid till 31 December 2026. Pay by cash, card or EMI.",
    overrides: {
      h1: "SEO Course in Noida with Gen AI",
      offerBadge: "50% Off · Valid till 31 Dec 2026",
      offerNote: "Inclusive of GST",
      hideNetBadge: true,
      heroEmiLine: "Pay by cash, card or EMI",
      heroTrust: "Taught in Hindi & English · Online, offline and hybrid · Paid internship after course completion",
      modeLabel: "Online · Offline · Hybrid",
      sessionsLabel: "Language",
      supportLabel: "Placement Assistance + Paid Internship",
      whyTitle: "Why Choose SkillSha's SEO Course in Noida?",
      placementHeading: "Placement Assistance, Not Promises",
      placementFooter: "Placement assistance is support, not a job guarantee. Your results depend on your skills, portfolio, effort and the job market.",
      aiHeading: "Gen AI Integration, Used Responsibly",
      aiFooter: "AI speeds up execution. Strategy, judgement and fact-checking stay with you.",
      trainerHeading: "Mentors Who Practise What They Teach",
      trainerSubtext: "Mentor-led classes in Hindi and English, with feedback on your audits, reports and portfolio.",
      pricingBadge: "50% off · Valid till 31 Dec 2026",
      pricingEmi: "EMI available",
      widgetFlow: ["Crawl", "Index", "Rank", "Click"],
      widgetChips: ["Search Console", "Screaming Frog", "Schema"],
      terminalFile: "audit_checklist.txt",
      terminalLines: ["robots.txt → reviewed", "sitemap.xml → submitted", "canonical tags → checked", "structured data → validated"],
      terminalFooter: "added to portfolio",
      trackerTitle: "Live Audit Workflow",
      trackerItems: [
        { label: "Step 1", value: "Find issues" },
        { label: "Step 2", value: "Prioritise fixes" },
        { label: "Deliverable", value: "Client-style report" }
      ],
      placementTitle: "Placement Support: How SkillSha Helps You Prepare",
      networkTitle: "Where SEO Roles Exist",
      networkIntro: "Employer types, not a list of partners:",
      pricingSubtitle: "Transparent pricing with the current 50% offer, inclusive of GST. Pay by cash, card or EMI.",
      offerTag: "Offer valid till 31 Dec 2026",
      finalRowNote: "Inclusive of GST",
      currencyNote: "Pay by cash, card or EMI. EMI terms are confirmed by the counsellor.",
      emiBadge: "Available",
      discountsTitle: "Refund Policy",
      installmentsFooter: "Ask the counsellor for current EMI terms before you enrol.",
      includesFooter: "The internship stipend is not fixed and is not guaranteed.",
      needs: [
        { icon: "laptop_mac", text: "A laptop" },
        { icon: "wifi", text: "Stable internet" },
        { icon: "account_circle", text: "A Google account for Search Console and GA4" },
        { icon: "schedule", text: "Time to practise every week" }
      ],
      highlights: [
        { title: "3–4 Months", desc: "Mentor-led live classes in Hindi and English." },
        { title: "5 Projects", desc: "Audits, keyword maps, local SEO and AI-search rebuilds." },
        { title: "1:1 Mentor Review", desc: "Feedback on your audits, reports and portfolio." },
        { title: "Placement Assistance and Paid Internship", desc: "Resume, mock interviews and an internship after course completion." }
      ],
      pathwaySteps: [
        { fullTitle: "Live Classes", description: "Mentor-led sessions in Hindi and English" },
        { fullTitle: "Weekly Assignment", description: "Hands-on audits and graded tasks" },
        { fullTitle: "Mentor Support", description: "1:1 guidance, audit reviews and doubt solving" },
        { fullTitle: "Real-World Project", description: "A live website audit with prioritised fixes" },
        { fullTitle: "Portfolio", description: "Audit reports, keyword maps and dashboards in one shareable place" },
        { fullTitle: "Resume", description: "A resume tailored to SEO roles" },
        { fullTitle: "Mock Interview", description: "Practice rounds with SkillSha mentors" },
        { fullTitle: "Job Preparation", description: "Job-readiness check and referrals into the hiring network" }
      ],
      certLabel: "Sample Certificate",
      certLine: "Awarded after finishing the course and the final capstone."
    },
    whyChooseList: {
      placement: [
        "Resume and portfolio reviews tailored to SEO roles",
        "Mock interviews with SkillSha mentors",
        "LinkedIn profile optimization",
        "Job-readiness check before you apply",
        "Referrals into SkillSha's hiring-partner network (skillsha.com/hiring-partners)"
      ],
      ai: [
        "Use ChatGPT, Claude and Gemini for keyword clustering, content briefs and audit summaries, then verify every output",
        "Learn where AI fails: wrong facts, generic copy, and content that breaks search spam policies",
        "Build answer-ready pages for AI Overviews, AI Mode and AI assistants",
        "Automate routine SEO tasks with Google Sheets and Make or Zapier"
      ],
      trainers: [
        {
          name: "Mr. Ibaad",
          title: "Performance Marketing Specialist",
          bullets: ["Specialization: Google Ads, paid search, ROI optimization"],
          quote: "",
          exp: "12+ Yrs Exp",
          img: ""
        }
      ],
      pricing: [
        "Regular Fee: ₹31,000",
        "Special Offer: ₹15,500 (50% off), inclusive of GST",
        "Offer valid till 31 December 2026",
        "Payment: Cash / Card / EMI",
        "EMI: available; terms confirmed by the counsellor",
        "Fee shown is inclusive of GST"
      ]
    },
    differencesSubtext: "Practical SEO work you can show employers: live audits, keyword maps, local SEO plans and AI-search rebuilds.",
    differences: [
      {
        title: "1. Real-World Projects You'll Build",
        bullets: [
          "A full technical and on-page SEO audit of a live website",
          "A keyword map and content calendar for a real business type",
          "A local SEO launch plan for a Noida business",
          "An AI-search (AEO/GEO) rebuild of existing pages",
          "A Search Console and GA4 reporting dashboard"
        ]
      },
      {
        title: "2. Portfolio Building",
        bullets: [
          "Audit reports, keyword maps and Looker Studio dashboards",
          "Prompt libraries and automation sheets",
          "Organised in a shareable portfolio on Google Drive, GitHub or Notion"
        ]
      },
      {
        title: "3. SkillSha Certificate",
        bullets: [
          "SkillSha Certificate of Completion after finishing the course and the final capstone",
          "Verifiable on SkillSha's certificate page (skillsha.com/certificate)"
        ]
      },
      {
        title: "4. Learn by Doing: Live Audits and Internship",
        bullets: [
          "Audit real, live websites (practice sites or consenting business sites)",
          "Find issues, prioritise fixes and present findings the way agencies report to clients",
          "After the course, every learner who completes it gets a paid internship on real-world projects"
        ]
      }
    ],
    toolsSubtext: "Search performance, technical audit, research, content and AI tools grouped the way you will use them on real projects.",
    toolPillars: [
      {
        title: "Search Performance & Analytics",
        subtitle: "Measure and Report",
        icon: "query_stats",
        colorClass: "text-blue-500 bg-blue-500/10",
        tools: [
          { name: "Google Search Console", category: "Search Performance", desc: "Queries, pages, CTR and indexing reports", icon: "travel_explore" },
          { name: "GA4", category: "Analytics", desc: "Organic sessions, events and conversions", icon: "analytics" },
          { name: "Looker Studio", category: "Reporting", desc: "Client-style SEO dashboards", icon: "dashboard" },
          { name: "Bing Webmaster Tools", category: "Search Performance", desc: "Bing indexing and search data", icon: "search" }
        ],
        pipeline: { left: "Search Console", middle: "GA4", right: "Looker Studio", leftLabel: "Search Data", rightLabel: "Report" }
      },
      {
        title: "Audit & Technical SEO",
        subtitle: "Find and Fix Issues",
        icon: "build",
        colorClass: "text-purple-500 bg-purple-500/10",
        tools: [
          { name: "Screaming Frog SEO Spider", category: "Crawling", desc: "Site crawls, status codes, canonicals and redirects", icon: "bug_report" },
          { name: "PageSpeed Insights & Lighthouse", category: "Performance", desc: "Core Web Vitals and page speed checks", icon: "speed" },
          { name: "Rich Results Test & Schema Markup Validator", category: "Structured Data", desc: "JSON-LD testing and validation", icon: "data_object" },
          { name: "Chrome DevTools", category: "Debugging", desc: "Rendering, network and JavaScript SEO checks", icon: "terminal" }
        ],
        pipeline: { left: "Crawl", middle: "Audit", right: "Fix List", leftLabel: "Site", rightLabel: "Priorities" }
      },
      {
        title: "Research, Content & AI",
        subtitle: "Plan and Produce",
        icon: "psychology",
        colorClass: "text-emerald-500 bg-emerald-500/10",
        tools: [
          { name: "Semrush or Ahrefs", category: "Research", desc: "Keywords, competitors and backlink audits", icon: "manage_search" },
          { name: "Google Keyword Planner & Trends", category: "Keyword Data", desc: "Search volume and seasonal demand", icon: "trending_up" },
          { name: "ChatGPT, Claude & Gemini", category: "AI Assistants", desc: "Clustering, briefs and summaries, always fact-checked", icon: "smart_toy" },
          { name: "Make or Zapier", category: "Automation", desc: "Routine SEO workflows with Sheets", icon: "loop" }
        ],
        pipeline: { left: "Keyword Data", middle: "AI Brief", right: "Reviewed Page", leftLabel: "Research", rightLabel: "Publish" }
      }
    ],
    skills: [
      { category: "Content Skills", list: ["People-first writing", "Briefs and outlines", "Content refresh", "FAQ and definition writing", "Fact-checking AI drafts"] },
      { category: "Technical Skills", list: ["Crawl and index diagnosis", "Sitemaps and canonicals", "Core Web Vitals", "JSON-LD", "Crawl analysis"] },
      { category: "Strategy Skills", list: ["Intent mapping", "Topic clusters", "Prioritising fixes by impact", "Competitor gap analysis"] },
      { category: "Off-Page & Local Skills", list: ["Outreach", "Citations", "Google Business Profile", "Review strategy"] },
      { category: "Analytics Skills", list: ["Search Console analysis", "GA4 events", "Dashboards", "Reporting to non-technical clients"] },
      { category: "AI-Powered Skills", list: ["Prompt design", "AI clustering", "Automation", "AEO/GEO page structure", "AI-answer monitoring"] }
    ],
    placement: {
      during: [
        "Career counselling",
        "Resume and LinkedIn workshop",
        "Mock interview rounds",
        "Portfolio review",
        "The Placement team confirms the exact weeks for each batch"
      ],
      after: [
        "Paid internship for every learner who completes the course. You work on real-world projects. There is no separate selection process.",
        "The stipend is not fixed and is not guaranteed. It may be around ₹10,000–₹15,000.",
        "Access to SkillSha's job openings and referral network",
        "Interview question sets and a certificate for employers"
      ],
      network: [
        "Digital agencies",
        "In-house marketing teams",
        "E-commerce brands",
        "SaaS companies and startups",
        "Publishers"
      ]
    },
    careers: {
      salaryText: true,
      roles: [
        { title: "SEO Executive or Specialist", salary: "₹1.0–4.2 lakh/year (India)", salaryNote: "₹1.1–4.0 lakh in Noida · AmbitionBox, 17.5k salaries, updated 24 Mar 2025", duties: "Keyword research, on-page work, reporting", availability: "Agencies, in-house teams", keyPoints: ["Keyword research", "On-page optimization", "Search Console reporting", "Content briefs"] },
        { title: "Technical SEO Analyst", salary: "Figure not yet sourced", salaryNote: "", duties: "Audits, crawl and index fixes", availability: "Agencies, SaaS, e-commerce", keyPoints: ["Site audits", "Crawl and index fixes", "Core Web Vitals", "Structured data"] },
        { title: "Content or SEO Strategist", salary: "Figure not yet sourced", salaryNote: "", duties: "Briefs, topic clusters, content refreshes", availability: "Publishers, in-house teams", keyPoints: ["Content briefs", "Topic clusters", "Content refreshes", "Intent mapping"] },
        { title: "Local SEO Specialist", salary: "Figure not yet sourced", salaryNote: "", duties: "Google Business Profile, citations", availability: "Agencies, local businesses", keyPoints: ["Google Business Profile", "Citations and NAP", "Review strategy", "Local landing pages"] },
        { title: "E-commerce SEO Specialist", salary: "Figure not yet sourced", salaryNote: "", duties: "Category and product page optimization", availability: "E-commerce brands", keyPoints: ["Category pages", "Product pages", "Product structured data", "Faceted navigation basics"] },
        { title: "AI Search (AEO/GEO) Specialist", salary: "Emerging role, no reliable salary data", salaryNote: "", duties: "Answer-ready content and monitoring", availability: "Emerging role", keyPoints: ["Answer-first pages", "Entity and schema consistency", "AI-answer monitoring", "Test-prompt method"] },
        { title: "Digital Marketing Executive", salary: "Figure not yet sourced", salaryNote: "", duties: "Multi-channel support", availability: "Agencies, startups", keyPoints: ["SEO support", "Campaign coordination", "Reporting", "Content support"] }
      ],
      growth: [
        "SEO Executive -> SEO Specialist -> SEO Manager",
        "SEO Analyst -> Technical SEO Analyst -> Technical SEO Lead",
        "Content Writer -> Content or SEO Strategist -> Content Lead"
      ],
      salaryGrowth: [
        "Portfolio quality",
        "Tool skills",
        "Industry",
        "City",
        "Experience"
      ],
      marketSentiment: "Salaries vary widely. Figures are third-party estimates, not SkillSha outcomes."
    },
    pricingDetail: {
      rows: [
        { cost: "Regular Course Fee", amount: "₹31,000" },
        { cost: "Special Offer (50% off), valid till 31 Dec 2026", amount: "₹15,500" },
        { cost: "Final Investment (inclusive of GST)", amount: "₹15,500" }
      ],
      installments: [
        "EMI: available. Terms are confirmed by the counsellor.",
        "Payment by cash, card or EMI"
      ],
      discounts: [
        "Refund as per the Refund Policy (skillsha.com/refund-policy)"
      ],
      includes: [
        "3–4 months of mentor-led training in Hindi and English",
        "Access to class recordings",
        "5 projects",
        "A paid internship on real-world projects after course completion (stipend not fixed, not guaranteed)",
        "A SkillSha certificate",
        "Placement assistance",
        "Mock interviews and portfolio review"
      ]
    },
    enrollment: [
      { step: "Step 1", title: "Book a Free Counselling Call", bullets: ["Phone: +91 73030 82191", "Email: info@skillsha.com"] },
      { step: "Step 2", title: "Discuss Your Goals", bullets: ["Pick a batch and language preference (Hindi, English or both)"] },
      { step: "Step 3", title: "Choose Your Format", bullets: ["Online, offline or hybrid"] },
      { step: "Step 4", title: "Complete Enrollment", bullets: ["Pay by cash, card or EMI and complete enrollment"] },
      { step: "Step 5", title: "Start Learning", bullets: ["Join your batch and start with Milestone 1"] }
    ],
    quickFacts: [
      "Duration: 3–4 months",
      "Language: Hindi and English",
      "Format: online, offline and hybrid",
      "Cost: ₹15,500 inclusive of GST after the 50% offer, valid till 31 Dec 2026 (regular ₹31,000)",
      "Payment: cash, card or EMI",
      "Internship: paid, for every learner who completes the course (stipend not fixed, not guaranteed)",
      "Certificate: SkillSha completion certificate",
      "Placement: assistance, not a guarantee",
      "Curriculum version: 1.0",
      "Last reviewed: 10 December 2026"
    ],
    disclaimer: "Disclaimer: Results vary with individual effort, prior experience and market conditions. Placement assistance is not a job guarantee, and the internship stipend is not fixed. Content by Zara Khan · Last reviewed 10 December 2026. Spotted an error? Write to info@skillsha.com."
  }
};

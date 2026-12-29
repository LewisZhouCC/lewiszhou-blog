export const locales = ["zh-CN", "en"] as const;
export type Locale = (typeof locales)[number];
export type Category = "systems" | "agents" | "product" | "build";

export interface ProjectLink {
  label: string;
  href: string;
}

export interface ProjectItem {
  name: string;
  domain: string;
  href: string;
  description: string;
  linksLabel?: string;
  links?: readonly ProjectLink[];
}

export const paths = {
  "zh-CN": {
    home: "/zh/",
    writing: "/zh/writing/",
    rss: "/zh/rss.xml",
    post: (slug: string) => `/zh/writing/${slug}/`,
    topic: (category: Category) => `/zh/topics/${category}/`,
  },
  en: {
    home: "/",
    writing: "/writing/",
    rss: "/rss.xml",
    post: (slug: string) => `/writing/${slug}/`,
    topic: (category: Category) => `/topics/${category}/`,
  },
} as const;

export const categoryLabels: Record<Locale, Record<Category, string>> = {
  "zh-CN": {
    systems: "系统",
    agents: "Agent",
    product: "产品判断",
    build: "构建日志",
  },
  en: {
    systems: "Systems",
    agents: "Agents",
    product: "Product Decisions",
    build: "Build Log",
  },
};

export const ui = {
  "zh-CN": {
    siteTitle: "Lewis Zhou — 持续求解",
    siteDescription: "把复杂问题，一步步做实。记录系统、Agent、产品判断与构建过程。",
    navWriting: "文章",
    otherLanguage: "EN",
    footerName: "Lewis Zhou · Still Solving",
    footerLine: "复杂问题没有捷径，但可以持续求解。",
    backToWriting: "← 所有文章",
    updated: "最后更新于",
    latestLabel: "Latest writing / 最近文章",
    latestTitle: "最近文章",
    allWriting: "查看全部文章",
    read: "开始阅读 ↗",
    heroEyebrow: "Lewis Zhou · Personal Notes",
    heroTitleFirst: "持续",
    heroTitleSecond: "求解",
    projectsLabel: "Projects / 项目",
    projectsTitle: "项目",
    topicsLabel: "Topics / 主题",
    allTopics: "全部",
    topicCount: (count: number) => `${count} 篇文章`,
    topicsTitle: "主题",
    writingLabel: "Writing / 文章",
    writingTitle: "所有求解记录",
    writingIntro: "这里不收集正确答案，只记录问题如何被定义、验证，以及最后真正发生了什么。",
  },
  en: {
    siteTitle: "Lewis Zhou — Still Solving",
    siteDescription: "Making complex problems concrete, one verified step at a time. Notes on systems, agents, product decisions, and building.",
    navWriting: "Writing",
    otherLanguage: "中文",
    footerName: "Lewis Zhou · Still Solving",
    footerLine: "Complex problems have no shortcuts, only better ways to keep solving.",
    backToWriting: "← All writing",
    updated: "Last updated",
    latestLabel: "Latest writing",
    latestTitle: "Recent writing",
    allWriting: "View all writing",
    read: "Start reading ↗",
    heroEyebrow: "Lewis Zhou · Personal Notes",
    heroTitleFirst: "Still",
    heroTitleSecond: "Solving",
    projectsLabel: "Projects",
    projectsTitle: "Projects",
    topicsLabel: "Topics",
    allTopics: "All",
    topicCount: (count: number) => `${count} ${count === 1 ? "article" : "articles"}`,
    topicsTitle: "Topics",
    writingLabel: "Writing",
    writingTitle: "All solving notes",
    writingIntro: "This is not a collection of perfect answers. It is a record of how problems are framed, tested, and carried through to real outcomes.",
  },
} as const;

export const projects: Record<Locale, readonly ProjectItem[]> = {
  "zh-CN": [
    {
      name: "FundRadar",
      domain: "funds.lewiszhou.dev",
      href: "https://funds.lewiszhou.dev/zh",
      description: "全球公开监管申报与顶级投资机构公开组合情报，追踪 25 家已核验的全球与中国头部 VC、6,426 家 YC 创业公司，以及每日去噪的美国 SEC EDGAR Form D 运营企业申报，全站 100% 指向官方一手原文链接。",
      linksLabel: "FundRadar 公开数据索引",
      links: [
        { label: "顶级 VC 组合", href: "https://funds.lewiszhou.dev/zh/funds" },
        { label: "SEC Form D 申报", href: "https://funds.lewiszhou.dev/zh/filings" },
        { label: "YC 公司目录", href: "https://funds.lewiszhou.dev/zh/yc" },
      ],
    },
    {
      name: "BenchAtlas",
      domain: "bench.lewiszhou.dev",
      href: "https://bench.lewiszhou.dev/zh/",
      description: "按评测协议严格隔离的 40 榜 AI 基准索引，拆分模型底座、Agent 框架与单位成本，提供工作负载 TCO 计算器、榜单异动周报与开箱即用 MCP 接入。",
      linksLabel: "BenchAtlas 核心工具与接口",
      links: [
        { label: "TCO 计算器", href: "https://bench.lewiszhou.dev/zh/calculator/" },
        { label: "榜单周报", href: "https://bench.lewiszhou.dev/zh/digest/" },
        { label: "MCP 与 API", href: "https://bench.lewiszhou.dev/zh/api-docs/" },
      ],
    },
    {
      name: "MedRadar",
      domain: "medradar.lewiszhou.dev",
      href: "https://medradar.lewiszhou.dev/",
      description: "面向循证医学的一手文献与临床试验研究工作台，覆盖 22 个全球疾病专题库、2,400+ 条核验记录与横跨 76 国的 808 项在研试验，联动美国 FDA、欧盟 EMA、Cochrane 与 PubMed，支持导出医生复诊简报 2.0。",
      linksLabel: "MedRadar 公开循证专题",
      links: [
        { label: "22 个公开疾病库", href: "https://medradar.lewiszhou.dev/topics" },
        { label: "抗心磷脂综合征 (APS)", href: "https://medradar.lewiszhou.dev/topics/aps" },
        { label: "IgA 肾病", href: "https://medradar.lewiszhou.dev/topics/iga-nephropathy" },
      ],
    },
    {
      name: "SignalLens",
      domain: "lens.lewiszhou.dev",
      href: "https://lens.lewiszhou.dev/",
      description: "基于一手用户评论、购买信号与官网定价的海外竞品调研报告，所有结论均可点击原文溯源。",
    },
  ],
  en: [
    {
      name: "FundRadar",
      domain: "funds.lewiszhou.dev",
      href: "https://funds.lewiszhou.dev/",
      description: "Global public regulatory filing and top VC portfolio disclosure intelligence tracking 25 verified global and Chinese VCs, 6,426 Y Combinator companies, and daily denoised SEC EDGAR Form D operating filings with 100% official primary links.",
      linksLabel: "FundRadar public indexes",
      links: [
        { label: "VC Portfolios", href: "https://funds.lewiszhou.dev/funds" },
        { label: "SEC Form D Filings", href: "https://funds.lewiszhou.dev/filings" },
        { label: "YC Directory", href: "https://funds.lewiszhou.dev/yc" },
      ],
    },
    {
      name: "BenchAtlas",
      domain: "bench.lewiszhou.dev",
      href: "https://bench.lewiszhou.dev/",
      description: "Protocol-isolated index across 40 AI benchmarks separating model weights, agent frameworks, and unit cost, with a workload TCO calculator, Weekly Digest, and turnkey MCP.",
      linksLabel: "BenchAtlas tools and feeds",
      links: [
        { label: "TCO Calculator", href: "https://bench.lewiszhou.dev/calculator/" },
        { label: "Weekly Digest", href: "https://bench.lewiszhou.dev/digest/" },
        { label: "MCP & API", href: "https://bench.lewiszhou.dev/api-docs/" },
      ],
    },
    {
      name: "MedRadar",
      domain: "medradar.lewiszhou.dev",
      href: "https://medradar.lewiszhou.dev/en",
      description: "Evidence-cited clinical literature and trial workspace spanning 22 global condition hubs, 2,400+ verified records, and 808 active trials across 76 countries, connecting US FDA, EU EMA, Cochrane, PubMed, and Doctor-Ready Brief 2.0.",
      linksLabel: "MedRadar public evidence hubs",
      links: [
        { label: "22 Condition Hubs", href: "https://medradar.lewiszhou.dev/en/topics" },
        { label: "APS", href: "https://medradar.lewiszhou.dev/en/topics/aps" },
        { label: "IgA Nephropathy", href: "https://medradar.lewiszhou.dev/en/topics/iga-nephropathy" },
      ],
    },
    {
      name: "SignalLens",
      domain: "lens.lewiszhou.dev",
      href: "https://lens.lewiszhou.dev/",
      description: "Primary-evidence competitor review and buyer-signal intelligence reports grounded in traceable user reviews and official pricing.",
    },
  ],
};

export const otherLocale = (locale: Locale): Locale => locale === "zh-CN" ? "en" : "zh-CN";

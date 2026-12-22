import { fieldwork as sourceFieldwork } from "@/src/data/portfolio";
import type { CredentialItem, PortfolioConfig } from "@/src/types/portfolio";

const educationItems: readonly CredentialItem[] = [
  {
    title: "Bachelor of Business Administration — Marketing Major, HRM Minor",
    detail: "Independent University, Bangladesh · Graduated 2026",
    kind: "education",
  },
];

const credentialItems: readonly CredentialItem[] = [
  ...educationItems,
  {
    title: "Google Digital Marketing",
    detail: "Certification",
    kind: "certification",
  },
  {
    title: "Semrush AI-Powered Marketing",
    detail: "Certification",
    kind: "certification",
  },
  {
    title: "Computer Office Applications",
    detail: "Certification",
    kind: "certification",
  },
  {
    title: "Languages",
    detail: "Bengali — Native · English — Professional Working Proficiency",
    kind: "languages",
  },
];

/**
 * Single source of truth for the AKIB HASAN portfolio.
 * Every factual string, date, credential, link and asset path is verified
 * against the original source data.
 */
export const portfolioConfig: PortfolioConfig = {
  defaultTheme: "broadsheet",

  identity: {
    fullName: "Md. Akib Hasan",
    wordmark: "MD. AKIB HASAN",
    monogram: "AH",
    role: "Founder & Creative Director",
    tagline: "Building Brands. Creating Experiences. Driving Growth.",
    location: "Bangladesh",
    copyrightHolder: "Md. Akib Hasan",
  },

  headerPrimaryLinks: [
    { index: "01", label: "About", id: "about" },
    { index: "02", label: "Studio", id: "studio" },
    { index: "03", label: "Experience", id: "fieldwork" },
    { index: "06", label: "Capabilities", id: "capabilities" },
    { index: "09", label: "Contact", id: "contact" },
  ],

  navigation: [
    { index: "00", label: "Home", id: "home" },
    { index: "01", label: "About", id: "about" },
    { index: "02", label: "Bugichugi Studio", id: "studio" },
    { index: "03", label: "Real Experience", id: "fieldwork" },
    { index: "04", label: "Experience", id: "experience" },
    { index: "05", label: "Methodology", id: "methodology" },
    { index: "06", label: "Capabilities", id: "capabilities" },
    { index: "07", label: "Thought Leadership", id: "insights" },
    { index: "08", label: "Education", id: "credentials" },
    { index: "09", label: "Contact", id: "contact" },
  ],

  hero: {
    greeting: "Building Brands.",
    name: "Akib Hasan",
    portrait: {
      src: "/assets/hero-akib.webp",
      alt: "Md. Akib Hasan — Founder, Creative Director and Marketing Professional",
    },
    lead: "Bangladesh-based marketing professional, founder and creative director working across branding, trade marketing, digital growth and business development.",
    primaryCta: {
      label: "Explore real experience",
      href: "#fieldwork",
    },
    secondaryCta: {
      label: "Let's collaborate",
      href: "#contact",
    },
    helixFrames: [
      { src: "/assets/personal/02.webp", title: "Md. Akib Hasan — Portrait 01", index: "01" },
      { src: "/assets/personal/03.webp", title: "Md. Akib Hasan — Portrait 02", index: "02" },
      { src: "/assets/personal/04.webp", title: "Md. Akib Hasan — Portrait 03", index: "03" },
      { src: "/assets/personal/05.webp", title: "Md. Akib Hasan — Portrait 04", index: "04" },
      { src: "/assets/personal/06.webp", title: "Md. Akib Hasan — Portrait 05", index: "05" },
      { src: "/assets/personal/07.webp", title: "Md. Akib Hasan — Portrait 06", index: "06" },
      { src: "/assets/personal/08.webp", title: "Md. Akib Hasan — Portrait 07", index: "07" },
    ],
  },

  about: {
    sectionNumber: "01",
    eyebrow: "PERSONAL IDENTITY",
    headingLine1: "Creative instinct.",
    headingEmphasis: "Commercial thinking.",
    portrait: {
      src: "/assets/about-akib.webp",
      alt: "Md. Akib Hasan in a cafe portrait",
      indexLabel: "01 / THE PERSON",
    },
    leadParagraph:
      "I’m Md. Akib Hasan, a marketing professional and entrepreneur with an academic background in Marketing. My experience spans trade marketing, modern trade, retail execution, brand activation, digital marketing, branding, and business development.",
    paragraphs: [
      "Alongside corporate and trade work, I founded Bugichugi Studio to connect creative direction, brand systems, and measurable commercial growth. I focus on diagnosing business bottlenecks, decoding consumer behaviour, and turning strategy into disciplined market execution.",
      "Research. Strategy. Execution. Growth.",
    ],
    signatureName: "Md. Akib Hasan",
    signatureRole: "Founder & Creative Director",
  },

  studio: {
    sectionNumber: "02",
    eyebrow: "ENTREPRENEURSHIP",
    name: "Bugichugi",
    nameEmphasis: "Studio",
    divisionNote: "Creative Agency",
    logo: {
      src: "/assets/bugichugi-logo.png",
      alt: "Bugichugi Studio logo",
    },
    headline: "Where brands and creators grow together.",
    description:
      "An independent creative growth studio uniting brand strategy, content production, creator partnerships, and digital growth to turn creative chaos into measurable momentum.",
    website: {
      label: "Discover Bugichugi Studio",
      href: "https://bugichugistudio.com/",
    },
    socials: [
      {
        label: "Facebook",
        href: "https://www.facebook.com/share/1MQqiHastw/?mibextid=wwXIfr",
        platform: "facebook",
      },
      {
        label: "Instagram",
        href: "https://www.instagram.com/bugichugi_studio",
        platform: "instagram",
      },
    ],
    services: [
      {
        number: "01",
        title: "Creative & Content Studio",
        description: "Creative concepts, content production and communication.",
      },
      {
        number: "02",
        title: "Digital Growth & Marketing",
        description: "Digital marketing and practical growth support.",
      },
      {
        number: "03",
        title: "Influencer & Creator Marketing",
        description: "Creator collaborations and audience-led campaigns.",
      },
      {
        number: "04",
        title: "Branding & Business Development",
        description: "Brand positioning, identity and business development.",
      },
    ],
    pos: {
      eyebrow: "PRODUCT · BUGICHUGI STUDIO",
      name: "Bugichugi",
      nameEmphasis: "POS",
      image: {
        src: "/assets/bugichugi-pos-cover.webp",
        alt: "Bugichugi POS interface",
      },
      headline: "Built for practical retail operations.",
      description:
        "Supporting billing, sales, inventory and reporting for growing retail businesses within one streamlined workspace.",
      relationshipNote:
        "Bugichugi Studio is the creative agency. Bugichugi POS is a product developed within Bugichugi Studio.",
      website: {
        label: "Explore Bugichugi POS",
        href: "https://bugichugi-pos.vercel.app/",
      },
    },
  },

  fieldwork: {
    sectionNumber: "03",
    eyebrow: "REAL EXPERIENCE",
    headingLine1: "Out there, where",
    headingEmphasis: "brands meet people.",
    intro:
      "A selection of original photographs from retail execution, FMCG activations, event support and point-of-sale work.",
    filters: [
      { id: "all", label: "All photographs" },
      { id: "retail", label: "Retail & Modern Trade" },
      { id: "campaigns", label: "Campaigns & Activations" },
      { id: "execution", label: "In-store Execution" },
    ],
    items: sourceFieldwork,
  },

  experience: {
    sectionNumber: "04",
    eyebrow: "CAREER",
    headingLine1: "Built close",
    headingEmphasis: "to the market.",
    intro:
      "Commercial experience that grounds creative and strategic work in consumer behaviour, retail realities and execution.",
    items: [
      {
        dateRange: "OCTOBER 2026 — PRESENT",
        role: "Founder & Creative Director",
        organization: "Bugichugi Studio",
        location: "Bangladesh",
        highlights: [
          "Founded a creative production and digital growth agency focused on brand development and business growth.",
          "Lead brand positioning, creative direction, content strategy and digital marketing planning.",
          "Develop influencer and creator collaborations, client acquisition initiatives and business partnerships.",
          "Coordinate creative projects, campaign planning and client communication.",
        ],
      },
      {
        dateRange: "SEPTEMBER 2026 — NOVEMBER 2026",
        role: "Executive — Modern Trade",
        organization: "Wellspring Bangladesh Ltd. / Wellspring Global",
        location: "Dhaka, Bangladesh",
        highlights: [
          "Worked on new outlet penetration and existing outlet maintenance.",
          "Monitored modern trade merchandising, product visibility and display standards.",
          "Supported retail activation and product sampling at Meena Bazar, including Nutrilite Chocolate Spread and product displays.",
          "Coordinated with retail stakeholders and supported outlet-level execution.",
        ],
      },
      {
        dateRange: "APRIL 2026 — AUGUST 2026",
        role: "Trade Marketing Intern",
        organization: "Transcom Beverages Ltd.",
        location: "Dhaka, Bangladesh",
        highlights: [
          "Conducted retail market visits and observed product availability, sales execution and retailer feedback.",
          "Supported POSM implementation, visibility checks, cooler purity monitoring and field sales observation through the Durbin app.",
          "Supported 7UP and Mountain Dew brand activities, including Chorki Awards and NSU MIBC Marxcellence activations.",
          "Contributed to social media content planning and creative support for brand communication.",
        ],
      },
    ],
  },

  methodology: {
    sectionNumber: "05",
    eyebrow: "METHODOLOGY",
    headingLine1: "From understanding",
    headingEmphasis: "to meaningful impact.",
    steps: [
      {
        number: "01",
        title: "Research",
        description:
          "Understand the business, audience, market and the challenge that needs to be solved.",
      },
      {
        number: "02",
        title: "Strategy",
        description:
          "Turn insight into positioning, priorities and a practical direction.",
      },
      {
        number: "03",
        title: "Execution",
        description:
          "Translate the strategy into thoughtful creative and marketing activity.",
      },
      {
        number: "04",
        title: "Growth",
        description:
          "Learn from feedback, measure progress and improve the next iteration.",
      },
    ],
  },

  capabilities: {
    sectionNumber: "06",
    eyebrow: "CAPABILITIES",
    headingLine1: "Core disciplines",
    headingEmphasis: "in practice.",
    intro:
      "Five core areas spanning brand strategy, creative direction, digital growth, retail execution and creator-led business development.",
    clusters: [
      {
        number: "01",
        label: "Branding & Strategy",
        items: [
          "Brand Positioning",
          "Brand Identity Development",
          "Marketing Strategy",
          "Brand Communication",
        ],
      },
      {
        number: "02",
        label: "Creative Direction & Content",
        items: [
          "Creative Direction",
          "Creative Concept Development",
          "Content Strategy",
          "Visual Communication",
        ],
      },
      {
        number: "03",
        label: "Digital Marketing & Growth",
        items: [
          "Digital Marketing Planning",
          "Social Media Optimisation & Content",
          "Audience Engagement",
        ],
      },
      {
        number: "04",
        label: "Trade Marketing & Modern Trade",
        items: [
          "Retail Execution",
          "POSM & Visibility",
          "Brand Activation",
          "In-store Marketing",
        ],
      },
      {
        number: "05",
        label: "Business Development & Partnerships",
        items: [
          "Business Development",
          "Creator Collaboration",
          "Client Acquisition & Communication",
          "Business Partnerships",
        ],
      },
    ],
  },

  insights: {
    sectionNumber: "07",
    eyebrow: "THOUGHT LEADERSHIP",
    heading: "Thought Leadership",
    lead: "Ideas shaped by practice.",
    paragraphs: [
      "A space for practical insights drawn from building brands, developing campaigns, working with creators and understanding markets.",
      "Future articles will explore brand strategy, marketing, the creator economy, entrepreneurship and creative thinking. New perspectives will be published here as they are developed and ready to share.",
    ],
    statusLabel: "IN DEVELOPMENT",
  },

  education: educationItems,

  credentials: {
    sectionNumber: "08",
    eyebrow: "EDUCATION & RECOGNITION",
    headingLine1: "Curiosity is part",
    headingEmphasis: "of the craft.",
    intro:
      "A foundation in Marketing and Human Resource Management, strengthened through continued learning and practical experience.",
    education: educationItems,
    credentials: credentialItems,
  },

  contact: {
    sectionNumber: "09",
    eyebrow: "OPEN TO PROFESSIONAL & CREATIVE OPPORTUNITIES",
    headingLine1: "Let's build something",
    headingEmphasis: "meaningful.",
    intro:
      "I welcome conversations about brand development, creative collaboration, marketing opportunities and business partnerships.",
    availabilityLabel: "OPEN TO PROFESSIONAL & CREATIVE OPPORTUNITIES",
    primaryEmail: "mdakibhasan123@gmail.com",
    whatsappNumber: "8801973566276",
    whatsappUrl:
      "https://wa.me/8801973566276?text=Hello%20Akib%2C%20I%20visited%20your%20website%20and%20would%20like%20to%20connect.",
    whatsappLabel: "WhatsApp",
    linkedinUrl: "https://www.linkedin.com/in/md-akib-hasan-/",
    facebookUrl: "https://www.facebook.com/share/1MQqiHastw/?mibextid=wwXIfr",
    instagramUrl: "https://www.instagram.com/bugichugi_studio",
    inquiryTypes: [
      "Creative Opportunities",
      "Brand Collaboration",
      "Business Partnership",
      "Agency Collaboration",
      "Other",
    ],
    formSubmitLabel: "Continue on WhatsApp",
    formSuccessMessage:
      "WhatsApp has been prepared with your inquiry. Please review the message and press Send inside WhatsApp to complete it.",
  },

  seo: {
    title: "Md. Akib Hasan | Founder, Creative Director & Marketing Professional",
    description:
      "Md. Akib Hasan is a Bangladesh-based marketing professional, founder and creative director working across branding, trade marketing, digital growth and business development.",
    author: "Md. Akib Hasan",
    canonicalUrl: "https://akibhasan.vercel.app/",
    siteName: "Akib Hasan",
    locale: "en_BD",
    ogImage: "https://akibhasan.vercel.app/assets/hero-akib.webp",
    ogImageAlt: "Md. Akib Hasan — Founder, Creative Director and Marketing Professional",
    favicon: "/assets/bugichugi-logo.png",
    themeColor: "#E8E1D6",
    keywords: [
      "Md. Akib Hasan",
      "Akib Hasan",
      "marketing professional Bangladesh",
      "founder",
      "creative director",
      "branding",
      "trade marketing",
      "modern trade",
      "digital marketing",
      "Bugichugi Studio",
    ],
    robotsPath: "/robots.txt",
    sitemapPath: "/sitemap.xml",
  },
};

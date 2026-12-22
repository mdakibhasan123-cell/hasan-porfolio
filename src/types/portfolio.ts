export type ThemePreset = "broadsheet" | "darkroom" | "monolith";

export type SurfacePolarity = "limestone" | "obsidian" | "cherry";

export type FieldworkCategory = "all" | "retail" | "campaigns" | "execution";

export interface NavItem {
  readonly label: string;
  readonly id: string;
  readonly index: string;
}

export interface SocialLink {
  readonly label: string;
  readonly href: string;
  readonly platform: "website" | "linkedin" | "facebook" | "instagram" | "whatsapp" | "email";
}

export interface HeroFrame {
  readonly src: string;
  readonly title: string;
  readonly index: string;
}

export interface IdentityConfig {
  readonly fullName: string;
  readonly wordmark: string;
  readonly monogram: string;
  readonly role: string;
  readonly tagline: string;
  readonly location: string;
  readonly copyrightHolder: string;
}

export interface HeroConfig {
  readonly greeting: string;
  readonly name: string;
  readonly portrait: {
    readonly src: string;
    readonly alt: string;
  };
  readonly lead: string;
  readonly primaryCta: {
    readonly label: string;
    readonly href: string;
  };
  readonly secondaryCta: {
    readonly label: string;
    readonly href: string;
  };
  readonly helixFrames: readonly HeroFrame[];
}

export interface AboutConfig {
  readonly sectionNumber: string;
  readonly eyebrow: string;
  readonly headingLine1: string;
  readonly headingEmphasis: string;
  readonly portrait: {
    readonly src: string;
    readonly alt: string;
    readonly indexLabel: string;
  };
  readonly leadParagraph: string;
  readonly paragraphs: readonly string[];
  readonly signatureName: string;
  readonly signatureRole: string;
}

export interface StudioService {
  readonly number: string;
  readonly title: string;
  readonly description: string;
}

export interface StudioConfig {
  readonly sectionNumber: string;
  readonly eyebrow: string;
  readonly name: string;
  readonly nameEmphasis: string;
  readonly logo: {
    readonly src: string;
    readonly alt: string;
  };
  readonly headline: string;
  readonly description: string;
  readonly website: {
    readonly label: string;
    readonly href: string;
  };
  readonly socials: readonly SocialLink[];
  readonly services: readonly StudioService[];
}

export interface VentureItem {
  readonly number: string;
  readonly divisionLabel: string;
  readonly title: string;
  readonly titleEmphasis: string;
  readonly image: {
    readonly src: string;
    readonly alt: string;
  };
  readonly description: string;
  readonly statusLabel: string;
  readonly link: {
    readonly label: string;
    readonly href: string;
  };
}

export interface VenturesConfig {
  readonly sectionNumber: string;
  readonly eyebrow: string;
  readonly headingLine1: string;
  readonly headingEmphasis: string;
  readonly intro: string;
  readonly items: readonly VentureItem[];
}

export interface ProjectItem {
  readonly title: string;
  readonly category: string;
  readonly image: string | null;
  readonly intro: string;
  readonly role: string;
  readonly experience: string;
}

export interface ProjectsConfig {
  readonly sectionNumber: string;
  readonly eyebrow: string;
  readonly headingLine1: string;
  readonly headingEmphasis: string;
  readonly intro: string;
  readonly items: readonly ProjectItem[];
}

export interface FieldworkItem {
  readonly src: string;
  readonly title: string;
  readonly description: string;
  readonly category: Exclude<FieldworkCategory, "all">;
  readonly label: string;
}

export interface FieldworkFilterOption {
  readonly id: FieldworkCategory;
  readonly label: string;
}

export interface FieldworkConfig {
  readonly sectionNumber: string;
  readonly eyebrow: string;
  readonly headingLine1: string;
  readonly headingEmphasis: string;
  readonly intro: string;
  readonly filters: readonly FieldworkFilterOption[];
  readonly items: readonly FieldworkItem[];
}

export interface ExperienceItem {
  readonly dateRange: string;
  readonly role: string;
  readonly organization: string;
  readonly location: string;
  readonly highlights: readonly string[];
}

export interface ExperienceConfig {
  readonly sectionNumber: string;
  readonly eyebrow: string;
  readonly headingLine1: string;
  readonly headingEmphasis: string;
  readonly intro: string;
  readonly items: readonly ExperienceItem[];
}

export interface MethodologyStep {
  readonly number: string;
  readonly title: string;
  readonly description: string;
}

export interface MethodologyConfig {
  readonly sectionNumber: string;
  readonly eyebrow: string;
  readonly headingLine1: string;
  readonly headingEmphasis: string;
  readonly steps: readonly MethodologyStep[];
}

export interface CapabilityCluster {
  readonly number: string;
  readonly label: string;
}

export interface CapabilitiesConfig {
  readonly sectionNumber: string;
  readonly eyebrow: string;
  readonly headingLine1: string;
  readonly headingEmphasis: string;
  readonly intro: string;
  readonly clusters: readonly CapabilityCluster[];
}

export interface InsightsConfig {
  readonly sectionNumber: string;
  readonly eyebrow: string;
  readonly headingLine1: string;
  readonly headingEmphasis: string;
  readonly lead: string;
  readonly description: string;
  readonly statusLabel: string;
}

export interface CredentialItem {
  readonly title: string;
  readonly detail: string;
  readonly kind: "education" | "certification" | "languages";
}

export interface CredentialsConfig {
  readonly sectionNumber: string;
  readonly eyebrow: string;
  readonly headingLine1: string;
  readonly headingEmphasis: string;
  readonly intro: string;
  readonly education: readonly CredentialItem[];
  readonly credentials: readonly CredentialItem[];
}

export interface ContactConfig {
  readonly sectionNumber: string;
  readonly eyebrow: string;
  readonly headingLine1: string;
  readonly headingEmphasis: string;
  readonly intro: string;
  readonly availabilityLabel: string;
  readonly primaryEmail: string;
  readonly studioEmail: string;
  readonly whatsappNumber: string;
  readonly whatsappUrl: string;
  readonly whatsappLabel: string;
  readonly linkedinUrl: string;
  readonly facebookUrl: string;
  readonly instagramUrl: string;
  readonly inquiryTypes: readonly string[];
  readonly formSubmitLabel: string;
  readonly formSuccessMessage: string;
  readonly formDisclaimer: string;
}

export interface SeoConfig {
  readonly title: string;
  readonly description: string;
  readonly author: string;
  readonly canonicalUrl: string;
  readonly siteName: string;
  readonly locale: string;
  readonly ogImage: string;
  readonly ogImageAlt: string;
  readonly favicon: string;
  readonly themeColor: string;
  readonly keywords: readonly string[];
  readonly robotsPath: string;
  readonly sitemapPath: string;
}

export interface PortfolioConfig {
  readonly defaultTheme: ThemePreset;
  readonly identity: IdentityConfig;
  readonly navigation: readonly NavItem[];
  readonly headerPrimaryLinks: readonly NavItem[];
  readonly hero: HeroConfig;
  readonly about: AboutConfig;
  readonly studio: StudioConfig;
  readonly ventures: VenturesConfig;
  readonly projects: ProjectsConfig;
  readonly fieldwork: FieldworkConfig;
  readonly experience: ExperienceConfig;
  readonly methodology: MethodologyConfig;
  readonly capabilities: CapabilitiesConfig;
  readonly insights: InsightsConfig;
  readonly education: readonly CredentialItem[];
  readonly credentials: CredentialsConfig;
  readonly contact: ContactConfig;
  readonly seo: SeoConfig;
}

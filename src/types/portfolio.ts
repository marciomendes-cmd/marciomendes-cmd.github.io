// ============================================================
// PORTFOLIO DATA TYPES
// ============================================================

export interface HeroStat {
  value: string;
  label: string;
  color: string;
}

export interface HeroData {
  name: string;
  title: string;
  subtitle: string;
  description: string;
  email: string;
  phone: string;
  whatsapp: string;
  location: string;
  linkedinUrl: string;
  cvPath: string;
  cvDownloadName: string;
  bootLines: string[];
  stats: HeroStat[];
}

// ============================================================

export interface Skill {
  id: string;
  name: string;
  level: number;
}

export interface SkillCategory {
  id: string;
  name: string;
  icon: string;
  color: 'green' | 'cyan' | 'purple' | 'yellow';
  skills: Skill[];
}

export interface Language {
  id: string;
  name: string;
  level: string;
  flag: string;
  color: string;
}

export interface SkillsData {
  categories: SkillCategory[];
  tools: string[];
  languages: Language[];
}

// ============================================================

export interface Experience {
  id: number;
  title: string;
  company: string;
  location: string;
  period: string;
  type: 'current' | 'previous';
  responsibilities: string[];
  achievements: string[];
  technologies: string[];
}

export interface ExperienceData {
  entries: Experience[];
}

// ============================================================

export type CertCategory = 'vulnerability' | 'risk' | 'offensive' | 'compliance';

export interface Certification {
  id: number;
  name: string;
  issuer: string;
  year: string;
  category: CertCategory;
  description: string;
  verified: boolean;
}

export interface CertificationsData {
  entries: Certification[];
}

// ============================================================

export interface Education {
  id: number;
  degree: string;
  institution: string;
  location: string;
  period: string;
  description: string;
  highlights: string[];
}

export interface EducationData {
  entries: Education[];
}

// ============================================================

export type ArticleType = 'peerspot' | 'casestudy' | 'bugbounty' | 'writeup';

export interface Article {
  id: string;
  title: string;
  type: ArticleType;
  excerpt: string;
  content: string[];
  link?: string;
  linkLabel?: string;
  date: string;
  tags: string[];
  featured: boolean;
  draft?: boolean;
}

export interface ArticlesData {
  sectionDescription: string;
  articles: Article[];
}

// ============================================================

export type CommandType = 'success' | 'error' | 'info';

export interface TerminalCommand {
  output: string[];
  type: CommandType;
}

export interface ContactData {
  email: string;
  phone: string;
  whatsapp: string;
  location: string;
  linkedinUrl: string;
  linkedinHandle: string;
  cvPath: string;
  cvDownloadName: string;
  statusMessage: string;
  terminalCommands: Record<string, TerminalCommand>;
}

// ============================================================

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface NavigationData {
  brandName: string;
  brandPrefix: string;
  statusText: string;
  items: NavItem[];
}

// ============================================================

export interface SectionLayout {
  id: string;
  label: string;
  visible: boolean;
  order: number;
}

export interface LayoutData {
  sections: SectionLayout[];
}

// ============================================================
// COMPOSITE TYPE
// ============================================================

export type DataKey =
  | 'hero'
  | 'skills'
  | 'experience'
  | 'certifications'
  | 'education'
  | 'articles'
  | 'contact'
  | 'navigation'
  | 'layout';

export interface PortfolioData {
  hero: HeroData;
  skills: SkillsData;
  experience: ExperienceData;
  certifications: CertificationsData;
  education: EducationData;
  articles: ArticlesData;
  contact: ContactData;
  navigation: NavigationData;
  layout: LayoutData;
}

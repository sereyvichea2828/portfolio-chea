import type { LocalizedText } from '@/composables/useLocale';

export type ProjectCategory =
  | 'All'
  | 'Education'
  | 'Mathematics'
  | 'Hardware / Embedded Systems'
  | 'Full Stack'
  | 'Frontend'
  | 'Backend/API';

export interface ProjectMetric {
  label: LocalizedText;
  value: LocalizedText;
}

export interface Project {
  id: string;
  title: LocalizedText;
  tagline: LocalizedText;
  category: LocalizedText;
  description: LocalizedText;
  challenge: LocalizedText;
  solution: LocalizedText;
  metrics: ProjectMetric[];
  tags: string[];
  featured: boolean;
  demoUrl: string;
  githubUrl: string;
  mockupType: 'campus' | 'math' | 'hardware';
  imageUrl?: string;
  imageAlt?: LocalizedText;
}

export interface ServiceItem {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  items: LocalizedText[];
  iconName: 'Layout' | 'Server' | 'Layers' | 'Database';
}

export interface ReasonItem {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  actionLabel: LocalizedText;
  targetSection: string;
  iconName: 'Code2' | 'ShieldCheck' | 'Rocket';
}

export interface ProcessStep {
  number: string;
  title: LocalizedText;
  summary: LocalizedText;
  description: LocalizedText;
  deliverables: LocalizedText[];
}

export interface SkillMetricCard {
  id: string;
  title: LocalizedText;
  percentage: number;
  summary: LocalizedText;
}

export interface SkillItem {
  name: string;
  highlight: LocalizedText;
  category: 'frontend' | 'backend' | 'database' | 'tools';
}

export interface SkillGroup {
  id: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  iconName: 'Code2' | 'Server' | 'Database' | 'Cpu';
  skills: SkillItem[];
}

export interface ExperienceCertificate {
  id: string;
  title: string;
  issuer: string;
  issueDate: LocalizedText;
  credentialId?: string;
  category?: string;
  verifyUrl?: string;
  verificationUrl?: string;
  imageUrl?: string;
  image?: string;
  pdfUrl?: string;
  lecturerUrl?: string;
  lecturerWebsiteUrl?: string;
  lecturerName?: string;
}

export interface ExperienceItem {
  id: string;
  eraBadge?: LocalizedText;
  period: LocalizedText;
  role: LocalizedText;
  subtitle?: string;
  company?: string;
  description: LocalizedText;
  achievements?: LocalizedText[];
  technologies: string[];
  isCurrent?: boolean;
  certificate?: ExperienceCertificate;
}

export interface AboutStatItem {
  value: LocalizedText;
  label: LocalizedText;
}

export interface AboutCapabilityItem {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
}

export interface AboutContentData {
  sectionTag: LocalizedText;
  headline: LocalizedText;
  leadBio: LocalizedText;
  storyParagraphs: LocalizedText[];
  credentialNote: LocalizedText;
  stats: AboutStatItem[];
  capabilities: AboutCapabilityItem[];
}

export interface NavItem {
  label: LocalizedText;
  href: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  projectType: string;
  message: string;
}

export interface ContactFormErrors {
  name?: string;
  email?: string;
  projectType?: string;
  message?: string;
}

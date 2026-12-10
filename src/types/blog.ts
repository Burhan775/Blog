export type BlogCategory = 'Tümü' | 'Tasarım' | 'Yazılım' | 'Fotoğraf' | 'Deneme';

export interface PersonalDetail {
  id: string;
  label: string;
  value: string;
}

export interface DisciplineItem {
  id: string;
  index: string;
  title: string;
  description: string;
}

export interface SocialAccount {
  id: string;
  platform: string;
  handle: string;
  url: string;
  note: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string[];
  category: Exclude<BlogCategory, 'Tümü'>;
  date: string;
  readTime: string;
  image?: string;
  imageAlt?: string;
  featured?: boolean;
}

export interface ProfileData {
  name: string;
  role: string;
  location: string;
  headline: string;
  shortBio: string;
  aboutParagraphs: string[];
  experienceYears: string;
  focusArea: string;
  email: string;
  portraitCaption: string;
  details: PersonalDetail[];
  disciplines: DisciplineItem[];
  accounts: SocialAccount[];
}

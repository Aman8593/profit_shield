export interface SeoContent {
  title: string;
  description: string;
  keywords: string[];
}

export interface SocialLink {
  label: string;
  href: string;
}

export interface SiteContent {
  name: string;
  browserTitle: string;
  shortName: string;
  tagline: string;
  description: string;
  city: string;
  state: string;
  country: string;
  address: string;
  phone: string;
  email: string;
  whatsapp: string;
  mapUrl: string;
  mapEmbedUrl: string;
  openingHours: string;
  logo: string;
  social: SocialLink[];
  disclaimer: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface NavigationContent {
  primary: NavItem[];
  cta: { label: string; href: string };
}

export interface CourseModule {
  title: string;
  topics: string[];
}

export interface CourseFaq {
  question: string;
  answer: string;
}

export interface CourseContent {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  description: string;
  audience: string[];
  prerequisites: string[];
  duration: string | null;
  fees: string | null;
  deliveryMode: string[];
  featured: boolean;
  needsOwnerReview: boolean;
  published: boolean;
  learningOutcomes: string[];
  highlights: string[];
  modules: CourseModule[];
  faqs: CourseFaq[];
  seo: SeoContent;
}

export interface FaqContent {
  question: string;
  answer: string;
}

export interface ArticleBlock {
  type: "heading" | "paragraph" | "list" | "image" | "faq";
  text?: string;
  level?: 2 | 3;
  items?: string[];
  src?: string;
  alt?: string;
  question?: string;
  answer?: string;
}

export interface ArticleContent {
  slug: string;
  title: string;
  description: string;
  category: string;
  author: string;
  thumbnail: string;
  publishedAt: string;
  updatedAt: string;
  published: boolean;
  keywords: string[];
  seo: SeoContent;
  content: ArticleBlock[];
  relatedArticles: string[];
}

export interface TrainerContent {
  name: string;
  designation?: string;
  photo?: string;
  biography?: string[];
  expertise: string[];
  experience?: string;
  social?: SocialLink[];
}

export interface TestimonialContent {
  name: string;
  photo?: string;
  course: string;
  review: string;
  sourceUrl?: string;
}

export interface GalleryContent {
  src: string;
  alt: string;
  caption: string;
  category?: string;
}

export interface VideoContent {
  title: string;
  url: string;
  thumbnail?: string;
}

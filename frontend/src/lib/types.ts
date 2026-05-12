export interface Solution {
  id: number;
  slug: string;
  category: "blockchain" | "ai" | "defense";
  title: string;
  summary: string;
  body?: string;
  icon: string;
  accent_color: "silver" | "blue" | "steel";
  order: number;
  services?: Service[];
}

export interface Service {
  id: number;
  slug: string;
  title: string;
  summary: string;
  body?: string;
  icon: string;
  order: number;
  solution: number | null;
}

export interface BlogCategory {
  id: number;
  name: string;
  slug: string;
}

export interface BlogTag {
  id: number;
  name: string;
  slug: string;
}

export interface BlogPost {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  body?: string;
  cover: string | null;
  category: BlogCategory | null;
  tags: BlogTag[];
  published_at: string;
  reading_minutes: number;
}

export interface TeamMember {
  id: number;
  name: string;
  role: string;
  bio: string;
  photo: string | null;
  linkedin: string;
  twitter: string;
  github: string;
  order: number;
}

export interface Job {
  id: number;
  slug: string;
  title: string;
  department: string;
  location: string;
  location_type: "remote" | "hybrid" | "on_site";
  employment_type: "full_time" | "part_time" | "contract" | "intern";
  description?: string;
  requirements?: string;
  nice_to_have?: string;
  is_open: boolean;
}

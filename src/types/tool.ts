import type { LucideIcon } from "lucide-react";

export interface Tool {
  id: number;
  slug: string;
  title: string;
  description: string;
  category: ToolCategory;
  keywords: string[];
  icon: LucideIcon;
  color: string;
  featured: boolean;
}

export type ToolCategory =
  | "finance"
  | "developer"
  | "pdf"
  | "image"
  | "student"
  | "ai"
  | "utilities";
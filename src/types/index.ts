export interface PromptItem {
  id: string;
  subject: string;
  category: 'imagen' | 'texto' | 'audio' | 'video' | 'codigo' | 'otro';
  aiTool: string;
  prompt: string;
  tags: string[];
  notes: string;
  rating: number;
  createdAt: string;
  updatedAt: string;
  isFavorite: boolean;
}

export interface ProgrammingItem {
  id: string;
  title: string;
  language: string;
  framework: string;
  category: 'snippet' | 'tutorial' | 'documentacion' | 'proyecto' | 'error' | 'tip';
  code: string;
  description: string;
  tags: string[];
  sourceUrl: string;
  createdAt: string;
  updatedAt: string;
  isFavorite: boolean;
}

export interface CustomSection {
  id: string;
  name: string;
  icon: string;
  color: string;
  fields: CustomField[];
  items: CustomItem[];
  createdAt: string;
}

export interface CustomField {
  id: string;
  name: string;
  type: 'text' | 'textarea' | 'select' | 'tags' | 'url' | 'date' | 'rating';
  options?: string[];
  required: boolean;
}

export interface CustomItem {
  id: string;
  data: Record<string, any>;
  tags: string[];
  createdAt: string;
  updatedAt: string;
  isFavorite: boolean;
}

export type ViewMode = 'table' | 'cards';

export type SectionType = 'prompts' | 'programming' | 'custom';

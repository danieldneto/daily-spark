export type PageId =
  | 'inicio'
  | 'explorar'
  | 'favoritos'
  | 'rss'
  | 'enviar'
  | 'sobre';

export type ThemeMode = 'dark' | 'light';

export interface Quote {
  id: string;
  index: number;
  text: string;
  author: string;
  category: string;
  date: string;
  featured: boolean;
  reflection: string;
}

export interface CategoryInfo {
  name: string;
  count: number;
  accent: string;
  description: string;
}

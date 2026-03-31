export type NewsCategory =
  | 'premium_event'
  | 'building_update'
  | 'new_feature'
  | 'management'
  | 'life_at_sanctuary'
  | 'billing';

export interface NewsArticle {
  id: string;
  category: NewsCategory;
  categoryLabel: string;
  date: string;
  title: string;
  description: string;
  ctaLabel: string;
  featured?: boolean;
  authorAvatars?: string[];
  authorLabel?: string;
}

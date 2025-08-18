import { TCountry } from './country';

export type TUniversities = {
  _id?: string;
  name: string;
  short_name: string;
  country: TCountry | string;
  city: string;
  state_province: string;
  logo_url: string;
  banner_image_url: string;
  website_url: string;
  established_year: string;
  university_type: 'public' | 'private' | 'international';
  accreditation: string;
  ranking_national: number;
  ranking_international: number;
  total_students: number;
  international_students: number;
  description: string;
  facilities: string;
  is_featured: boolean;
  is_active: boolean;
  createdAt?: string;
  updatedAt?: string;
};

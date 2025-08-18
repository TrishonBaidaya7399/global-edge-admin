import { TUniversities } from './university';

export type TProgram = {
  _id?: string; // UUID
  university: string; // UUID (FK -> universities.id)
  degree_type_id: string; // UUID (FK -> degree_types.id)
  field_subcategory_id: string; // UUID (FK -> field_subcategories.id)
  name: string;
  concentration?: string | null;
  slug?: string;
  description?: string | null;
  overview?: string | null;
  duration_months: number;
  duration_display?: string | null; // e.g., "24 months", "2 years"
  study_mode?: 'full-time' | 'part-time' | 'online' | 'hybrid';
  attendance_type?: 'on-campus' | 'online' | 'hybrid';
  language_of_instruction?: string; // default "English"
  total_credits?: number | null;
  application_fee?: number | null;
  tuition_fee_local?: number | null;
  tuition_fee_international?: number | null;
  tuition_fee_currency?: string; // default "USD"
  tuition_fee_period?: 'total' | 'per_year' | 'per_semester' | 'per_month';
  other_fees?: Record<string, any> | null; // JSON
  intake_months: number[] | null; // e.g., [1, 5, 9]
  application_deadline?: Record<string, any> | null; // JSON (flexible structure)
  is_featured?: boolean;
  is_active?: boolean;
  createdAt?: string; // ISO timestamp
  updatedAt?: string; // ISO timestamp
};

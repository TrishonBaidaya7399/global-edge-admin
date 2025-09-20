import { TProgram } from './program';
import { TUniversities } from './university';

export interface IScholarship {
  _id: string;
  title: string;
  description: string;
  amount: string;
  deadline: string;
  eligibility: string;
  applicationLink?: string;
  type: 'merit-based' | 'need-based' | 'athletic' | 'academic' | 'other';
  university: TUniversities;
  programs: TProgram[]; // Changed to array to support multiple programs
  createdAt: Date;
  updatedAt: Date;
}

export interface ICreateScholarship {
  title: string;
  description: string;
  amount: string;
  deadline: string;
  eligibility: string;
  applicationLink?: string;
  type: 'merit-based' | 'need-based' | 'athletic' | 'academic' | 'other';
  university: string;
  programs: string[]; // Changed to array to support multiple programs
  country?: string;
  createdAt: Date;
  updatedAt: Date;
}

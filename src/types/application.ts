import { TCountry } from './country';
import { TProgram } from './program';
import { TUniversities } from './university';

export interface IApplication {
  _id: string;
  name: string;
  email: string;
  phoneNumber: string;
  country: TCountry;
  program: TProgram;
  university: TUniversities;
  message: string;
  nid?: string;
  highestEducationalCertificate?: string;
  additionalDocuments?: string[];
  status: 'pending' | 'approved' | 'rejected';
  is_active?: boolean;
  createdAt: string;
  updatedAt: string;
}

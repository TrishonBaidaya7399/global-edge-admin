'use client';
import {
  Building2,
  GraduationCap,
  FileText,
  Award,
  Globe,
  BookOpen,
} from 'lucide-react';
import { useRouter } from 'next/navigation';

const stats = [
  {
    title: 'Total Universities',
    value: '0',
    description: 'Active universities in system',
    icon: Building2,
    color: 'text-blue-600',
  },
  {
    title: 'Total Programs',
    value: '0',
    description: 'Available degree programs',
    icon: GraduationCap,
    color: 'text-green-600',
  },
  {
    title: 'Applications',
    value: '0',
    description: 'Submitted applications',
    icon: FileText,
    color: 'text-orange-600',
  },
  {
    title: 'Countries',
    value: '0',
    description: 'Supported countries',
    icon: Globe,
    color: 'text-purple-600',
  },
  {
    title: 'Field Categories',
    value: '0',
    description: 'Academic field categories',
    icon: BookOpen,
    color: 'text-indigo-600',
  },
  {
    title: 'Scholarships',
    value: '0',
    description: 'Available scholarships',
    icon: Award,
    color: 'text-yellow-600',
  },
];

export default function AdminDashboard() {
  const router = useRouter();

  return router.push('/programs');
}

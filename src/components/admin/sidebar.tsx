'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import {
  GraduationCap,
  Building2,
  BookOpen,
  FileText,
  Award,
  Globe,
  Settings,
  BarChart3,
  HelpCircle,
  Home,
} from 'lucide-react';

const navigation = [
  {
    name: 'Dashboard',
    href: '/',
    icon: Home,
  },
  {
    name: 'Universities',
    href: '/universities',
    icon: Building2,
  },
  {
    name: 'Programs',
    href: '/programs',
    icon: GraduationCap,
  },
  {
    name: 'Field Categories',
    href: '/field-categories',
    icon: BookOpen,
  },
  {
    name: 'Applications',
    href: '/applications',
    icon: FileText,
  },
  {
    name: 'Scholarships',
    href: '/scholarships',
    icon: Award,
  },
  {
    name: 'Countries',
    href: '/countries',
    icon: Globe,
  },
  {
    name: 'Statistics',
    href: '/statistics',
    icon: BarChart3,
  },
  {
    name: 'Content & FAQs',
    href: '/content',
    icon: HelpCircle,
  },
  {
    name: 'Settings',
    href: '/settings',
    icon: Settings,
  },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <div className="bg-card border-border sticky top-0 h-screen w-64 border-r">
      <div className="p-6">
        <h2 className="text-foreground text-2xl font-bold">Admin Panel</h2>
        <p className="text-muted-foreground mt-1 text-sm">
          Admission Site Management
        </p>
      </div>

      <ScrollArea className="h-[calc(100vh-120px)]">
        <nav className="px-4 pb-4">
          <ul className="space-y-2">
            {navigation.map((item) => {
              const isActive = pathname === item.href;
              return (
                <li key={item.name}>
                  <Link href={item.href}>
                    <Button
                      variant={isActive ? 'secondary' : 'ghost'}
                      className={cn(
                        'h-10 w-full justify-start gap-3',
                        isActive && 'bg-secondary text-secondary-foreground',
                      )}
                    >
                      <item.icon className="h-4 w-4" />
                      {item.name}
                    </Button>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </ScrollArea>
    </div>
  );
}

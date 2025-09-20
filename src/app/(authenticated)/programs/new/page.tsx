import { ProgramForm } from '@/components/admin/program-form';
import GlobalHeader from '@/components/global/GlobalHeader';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function NewProgramPage() {
  return (
    <div className="space-y-1">
      <GlobalHeader
        title={
          <div className="flex items-center gap-2">
            <Link href="/programs">
              <Button variant="secondary" size="sm" className="h-7">
                <ArrowLeft className="h-4 w-4" />
              </Button>
            </Link>
            Add New Program
          </div>
        }
        subTitle="Create a new degree program with all requirements and details"
      />

      <ProgramForm />
    </div>
  );
}

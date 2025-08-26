'use client';
import { useGetProgramByIdQuery } from '@/app/store/apis/programApi';
import { ProgramForm } from '@/components/admin/program-form';
import GlobalHeader from '@/components/global/GlobalHeader';
import { Button } from '@/components/ui/button';
import { TProgram } from '@/types/program';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import React from 'react';

const EditProgram = () => {
  const params = useParams();
  const id = params.id;
  const { data, error } = useGetProgramByIdQuery(id as string);

  const program: TProgram = data?.data;

  console.log({ program });

  return (
    <div>
      <GlobalHeader
        title={
          <div className="flex items-center gap-2">
            <Link href="/programs">
              <Button variant="secondary" size="sm" className="h-7">
                <ArrowLeft className="h-4 w-4" />
              </Button>
            </Link>
            Update Program ({program?.name})
          </div>
        }
        subTitle="Update program with all requirements and details"
      />
      <ProgramForm program={program} isEditing={true} />
    </div>
  );
};

export default EditProgram;

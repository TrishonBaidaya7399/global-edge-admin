'use client';
import { useGetSingleUniversityQuery } from '@/app/store/apis/universityApi';
import { UniversityForm } from '@/components/admin/university-form';
import GlobalHeader from '@/components/global/GlobalHeader';
import { useParams } from 'next/navigation';
import React from 'react';

const EditUniversity = () => {
  const params = useParams();
  const id = params.id;

  const { data, isLoading, error } = useGetSingleUniversityQuery(id as string, {
    skip: !id,
  });

  if (!isLoading && error) {
    return <div>Could not find university</div>;
  }

  return (
    <div className="space-y-1">
      <GlobalHeader
        title="Update University"
        subTitle="Update university profile with all required information"
      />

      <UniversityForm university={data?.data} isEditing />
    </div>
  );
};

export default EditUniversity;

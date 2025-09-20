import { UniversityForm } from '@/components/admin/university-form';
import GlobalHeader from '@/components/global/GlobalHeader';

export default function NewUniversityPage() {
  return (
    <div className="space-y-1">
      <GlobalHeader
        title="Add New University"
        subTitle="Create a new university profile with all required information"
      />

      <UniversityForm />
    </div>
  );
}

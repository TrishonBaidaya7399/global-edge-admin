import { UniversityForm } from '@/components/admin/university-form';

export default function NewUniversityPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-foreground text-3xl font-bold">
          Add New University
        </h1>
        <p className="text-muted-foreground mt-2">
          Create a new university profile with all required information
        </p>
      </div>

      <UniversityForm />
    </div>
  );
}

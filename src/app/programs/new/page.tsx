import { ProgramForm } from '@/components/admin/program-form';

export default function NewProgramPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-foreground text-3xl font-bold">Add New Program</h1>
        <p className="text-muted-foreground mt-2">
          Create a new degree program with all requirements and details
        </p>
      </div>

      <ProgramForm />
    </div>
  );
}

import { ApplicationDetail } from '@/components/admin/application-detail';

export default async function ApplicationDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const id = (await params).id;
  return <ApplicationDetail applicationId={id} />;
}

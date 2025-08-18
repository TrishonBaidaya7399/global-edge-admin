import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Building2,
  GraduationCap,
  FileText,
  Award,
  Globe,
  BookOpen,
} from 'lucide-react';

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
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-foreground text-3xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground mt-2">
          Welcome to the Admission Site Admin Panel. Manage universities,
          programs, applications and more.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-muted-foreground text-sm font-medium">
                {stat.title}
              </CardTitle>
              <stat.icon className={`h-4 w-4 ${stat.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-muted-foreground mt-1 text-xs">
                {stat.description}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Recent Applications</CardTitle>
            <CardDescription>Latest application submissions</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-muted-foreground py-8 text-center">
              No applications yet. Applications will appear here once submitted.
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Common administrative tasks</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex flex-col gap-2">
              <p className="text-muted-foreground text-sm">Get started by:</p>
              <ul className="ml-4 space-y-1 text-sm">
                <li>• Adding countries and field categories</li>
                <li>• Creating university profiles</li>
                <li>• Setting up degree programs</li>
                <li>• Configuring admission requirements</li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

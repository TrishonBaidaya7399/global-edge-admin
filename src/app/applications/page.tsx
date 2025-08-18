'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Search,
  MoreHorizontal,
  Eye,
  Edit,
  FileText,
  Calendar,
  Filter,
} from 'lucide-react';

// Mock data - replace with actual API calls
const mockApplications = [
  {
    id: '1',
    application_number: 'APP-2024-001',
    applicant_name: 'John Smith',
    email: 'john.smith@email.com',
    phone: '+1-555-0123',
    country: 'United States',
    program_name: 'Master of Business Administration',
    university_name: 'University of Technology Malaysia',
    status: 'under_review',
    application_date: '2024-01-15',
    review_date: null,
    decision_date: null,
    documents_count: 5,
    verified_documents: 3,
  },
  {
    id: '2',
    application_number: 'APP-2024-002',
    applicant_name: 'Sarah Johnson',
    email: 'sarah.j@email.com',
    phone: '+44-20-1234-5678',
    country: 'United Kingdom',
    program_name: 'Bachelor of Computer Science',
    university_name: 'International University of Business',
    status: 'accepted',
    application_date: '2024-01-10',
    review_date: '2024-01-20',
    decision_date: '2024-01-25',
    documents_count: 6,
    verified_documents: 6,
  },
  {
    id: '3',
    application_number: 'APP-2024-003',
    applicant_name: 'Ahmed Hassan',
    email: 'ahmed.hassan@email.com',
    phone: '+971-50-123-4567',
    country: 'United Arab Emirates',
    program_name: 'Master of Engineering',
    university_name: 'University of Technology Malaysia',
    status: 'submitted',
    application_date: '2024-01-18',
    review_date: null,
    decision_date: null,
    documents_count: 4,
    verified_documents: 2,
  },
];

const statusColors = {
  submitted: 'bg-blue-100 text-blue-800',
  under_review: 'bg-yellow-100 text-yellow-800',
  accepted: 'bg-green-100 text-green-800',
  rejected: 'bg-red-100 text-red-800',
  waitlisted: 'bg-purple-100 text-purple-800',
  withdrawn: 'bg-gray-100 text-gray-800',
};

const statusLabels = {
  submitted: 'Submitted',
  under_review: 'Under Review',
  accepted: 'Accepted',
  rejected: 'Rejected',
  waitlisted: 'Waitlisted',
  withdrawn: 'Withdrawn',
};

export default function ApplicationsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [universityFilter, setUniversityFilter] = useState('all');
  const [dateFilter, setDateFilter] = useState('all');
  const [applications] = useState(mockApplications);

  const filteredApplications = applications.filter((app) => {
    const matchesSearch =
      app.applicant_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      app.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      app.application_number.toLowerCase().includes(searchTerm.toLowerCase()) ||
      app.program_name.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus = statusFilter === 'all' || app.status === statusFilter;
    const matchesUniversity =
      universityFilter === 'all' || app.university_name === universityFilter;

    return matchesSearch && matchesStatus && matchesUniversity;
  });

  const getStatusBadge = (status: string) => {
    return (
      <Badge className={statusColors[status as keyof typeof statusColors]}>
        {statusLabels[status as keyof typeof statusLabels]}
      </Badge>
    );
  };

  const formatDate = (dateString: string | null) => {
    if (!dateString) return '—';
    return new Date(dateString).toLocaleDateString();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-foreground text-3xl font-bold">Applications</h1>
          <p className="text-muted-foreground mt-2">
            Manage student applications and review process
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <FileText className="mr-2 h-4 w-4" />
            Export
          </Button>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm">
                  Total Applications
                </p>
                <p className="text-2xl font-bold">{applications.length}</p>
              </div>
              <FileText className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm">Under Review</p>
                <p className="text-2xl font-bold">
                  {
                    applications.filter((app) => app.status === 'under_review')
                      .length
                  }
                </p>
              </div>
              <Calendar className="h-8 w-8 text-yellow-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm">Accepted</p>
                <p className="text-2xl font-bold">
                  {
                    applications.filter((app) => app.status === 'accepted')
                      .length
                  }
                </p>
              </div>
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-green-100">
                <div className="h-4 w-4 rounded-full bg-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm">
                  Pending Documents
                </p>
                <p className="text-2xl font-bold">
                  {applications.reduce(
                    (acc, app) =>
                      acc + (app.documents_count - app.verified_documents),
                    0,
                  )}
                </p>
              </div>
              <Filter className="h-8 w-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Application List</CardTitle>
          <CardDescription>
            View and manage all student applications
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="mb-6 flex flex-col gap-4 lg:flex-row">
            <div className="relative flex-1">
              <Search className="text-muted-foreground absolute top-2.5 left-2 h-4 w-4" />
              <Input
                placeholder="Search applications..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-8"
              />
            </div>

            <div className="flex gap-2">
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-[150px]">
                  <SelectValue placeholder="All Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="submitted">Submitted</SelectItem>
                  <SelectItem value="under_review">Under Review</SelectItem>
                  <SelectItem value="accepted">Accepted</SelectItem>
                  <SelectItem value="rejected">Rejected</SelectItem>
                  <SelectItem value="waitlisted">Waitlisted</SelectItem>
                  <SelectItem value="withdrawn">Withdrawn</SelectItem>
                </SelectContent>
              </Select>

              <Select
                value={universityFilter}
                onValueChange={setUniversityFilter}
              >
                <SelectTrigger className="w-[200px]">
                  <SelectValue placeholder="All Universities" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Universities</SelectItem>
                  <SelectItem value="University of Technology Malaysia">
                    UTM
                  </SelectItem>
                  <SelectItem value="International University of Business">
                    IUB
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Application</TableHead>
                  <TableHead>Applicant</TableHead>
                  <TableHead>Program</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Documents</TableHead>
                  <TableHead>Dates</TableHead>
                  <TableHead className="w-[70px]">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredApplications.map((application) => (
                  <TableRow key={application.id}>
                    <TableCell>
                      <div>
                        <p className="font-medium">
                          {application.application_number}
                        </p>
                        <p className="text-muted-foreground text-sm">
                          Applied: {formatDate(application.application_date)}
                        </p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div>
                        <p className="font-medium">
                          {application.applicant_name}
                        </p>
                        <p className="text-muted-foreground text-sm">
                          {application.email}
                        </p>
                        <p className="text-muted-foreground text-sm">
                          {application.country}
                        </p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div>
                        <p className="font-medium">
                          {application.program_name}
                        </p>
                        <p className="text-muted-foreground text-sm">
                          {application.university_name}
                        </p>
                      </div>
                    </TableCell>
                    <TableCell>{getStatusBadge(application.status)}</TableCell>
                    <TableCell>
                      <div>
                        <p className="font-medium">
                          {application.verified_documents}/
                          {application.documents_count}
                        </p>
                        <p className="text-muted-foreground text-sm">
                          Verified
                        </p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm">
                        <p>
                          Applied: {formatDate(application.application_date)}
                        </p>
                        {application.review_date && (
                          <p>Reviewed: {formatDate(application.review_date)}</p>
                        )}
                        {application.decision_date && (
                          <p>
                            Decision: {formatDate(application.decision_date)}
                          </p>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" className="h-8 w-8 p-0">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem asChild>
                            <Link
                              href={`/admin/applications/${application.id}`}
                            >
                              <Eye className="mr-2 h-4 w-4" />
                              View Details
                            </Link>
                          </DropdownMenuItem>
                          <DropdownMenuItem asChild>
                            <Link
                              href={`/admin/applications/${application.id}/review`}
                            >
                              <Edit className="mr-2 h-4 w-4" />
                              Review
                            </Link>
                          </DropdownMenuItem>
                          <DropdownMenuItem asChild>
                            <Link
                              href={`/admin/applications/${application.id}/documents`}
                            >
                              <FileText className="mr-2 h-4 w-4" />
                              Documents
                            </Link>
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {filteredApplications.length === 0 && (
            <div className="text-muted-foreground py-8 text-center">
              No applications found.{' '}
              {searchTerm && 'Try adjusting your search terms or filters.'}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

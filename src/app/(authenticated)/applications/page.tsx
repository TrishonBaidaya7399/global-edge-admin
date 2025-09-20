'use client';

import { useEffect, useState } from 'react';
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
import { useGetAllApplicationsQuery } from '../../../store/apis/application';
import { IApplication } from '@/types/application';
import GlobalPagination from '@/components/global/GlobalPagination';
import GlobalHeader from '@/components/global/GlobalHeader';
import { useGetProgramsQuery } from '../../../store/apis/programApi';
import { TProgram } from '@/types/program';
import { DateRangePicker } from '@/components/ui/date-range-picker';
import { DateRange } from 'react-day-picker';

// Mock data - replace with actual API calls
const statusColors: Record<IApplication['status'], string> = {
  pending: 'bg-blue-100 text-blue-800',
  approved: 'bg-green-100 text-green-800',
  rejected: 'bg-red-100 text-red-800',
};

const statusLabels: Record<IApplication['status'], string> = {
  pending: 'Pending',
  approved: 'Approved',
  rejected: 'Rejected',
};

export default function ApplicationsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [universityFilter, setUniversityFilter] = useState('all');
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 20,
    total: 0,
  });
  const [date, setDate] = useState<DateRange>();
  const [selectedProgram, setSelectedProgram] = useState('all');
  const { data } = useGetAllApplicationsQuery({
    page: pagination.page,
    limit: pagination.limit,
    startDate: date?.from?.toDateString(),
    endDate: date?.to?.toDateString(),
    program: selectedProgram,
    status: statusFilter,
  });
  const { data: Pdata } = useGetProgramsQuery({
    page: 1,
    limit: 50,
  });

  const programs: TProgram[] = Pdata?.data || [];

  const total = data?.pagination?.total || 0;

  const applications: IApplication[] = data?.data || [];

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
    <div className="space-y-2">
      <GlobalHeader
        title="Applications"
        subTitle=" Manage student applications and review process"
      />

      <Card>
        <CardHeader>
          <CardTitle>Application List (total: {total})</CardTitle>
          <CardDescription>
            View and manage all student applications
          </CardDescription>
        </CardHeader>
        <CardContent className="w-full">
          <div className="mb-3 flex w-full gap-2">
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="All Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="approved">approved</SelectItem>
                <SelectItem value="rejected">Rejected</SelectItem>
              </SelectContent>
            </Select>

            <Select value={selectedProgram} onValueChange={setSelectedProgram}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="All Universities" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Programs</SelectItem>
                {programs?.map((p) => (
                  <SelectItem key={p._id} value={p._id}>
                    {p?.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <div className="w-full">
              <DateRangePicker
                className="w-full"
                date={date}
                onChange={setDate}
              />
            </div>
          </div>

          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Application</TableHead>
                  <TableHead>Applicant</TableHead>
                  <TableHead>Program</TableHead>
                  <TableHead>University</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Documents</TableHead>
                  <TableHead>Dates</TableHead>
                  <TableHead className="w-[70px]">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {applications.map((application) => (
                  <TableRow key={application._id}>
                    <TableCell>
                      <div>
                        <p className="font-medium">1</p>
                        <p className="text-muted-foreground text-sm">
                          Applied: {formatDate(application.createdAt)}
                        </p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div>
                        <p className="font-medium">{application.name}</p>
                        <p className="text-muted-foreground text-sm">
                          {application.email}
                        </p>
                        <p className="text-muted-foreground text-sm">
                          {application?.country?.name}
                        </p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <p className="truncate font-medium">
                        {application?.program?.name}
                      </p>
                    </TableCell>
                    <TableCell>
                      <p className="text-muted-foreground truncate text-sm">
                        {application.university?.name}
                      </p>
                    </TableCell>
                    <TableCell>{getStatusBadge(application.status)}</TableCell>
                    <TableCell>
                      <div>
                        <p className="font-medium">
                          {/* {application.verified_documents} */}/
                          {/* {application.documents_count} */}
                        </p>
                        <p className="text-muted-foreground text-sm">
                          Verified
                        </p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm">
                        <p>Applied: {formatDate(application.createdAt)}</p>
                        {application.updatedAt && (
                          <p>Reviewed: {formatDate(application.updatedAt)}</p>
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
                              href={`/admin/applications/${application._id}`}
                            >
                              <Eye className="mr-2 h-4 w-4" />
                              View Details
                            </Link>
                          </DropdownMenuItem>
                          <DropdownMenuItem asChild>
                            <Link
                              href={`/admin/applications/${application._id}/review`}
                            >
                              <Edit className="mr-2 h-4 w-4" />
                              Review
                            </Link>
                          </DropdownMenuItem>
                          <DropdownMenuItem asChild>
                            <Link
                              href={`/admin/applications/${application._id}/documents`}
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

          {applications?.length === 0 && (
            <div className="text-muted-foreground py-8 text-center">
              No applications found.{' '}
              {searchTerm && 'Try adjusting your search terms or filters.'}
            </div>
          )}

          <GlobalPagination
            currentPage={pagination.page}
            itemsPerPage={pagination.limit}
            totalItems={total}
            onPageChange={(page, limit) =>
              setPagination((prev) => ({ ...prev, page, limit }))
            }
          />
        </CardContent>
      </Card>
    </div>
  );
}

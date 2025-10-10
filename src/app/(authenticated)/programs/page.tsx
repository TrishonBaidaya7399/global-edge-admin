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
  Plus,
  Search,
  MoreHorizontal,
  Edit,
  Trash2,
  Eye,
  Star,
  Trash,
} from 'lucide-react';
import GlobalHeader from '@/components/global/GlobalHeader';
import {
  useGetProgramsQuery,
  useDeleteProgramMutation,
  useCreateProgramMutation,
} from '../../../store/apis/programApi';
import { TProgram } from '@/types/program'; // Assuming you have a toast component for notifications
import { toast } from 'sonner';
import { useGetUniversitiesQuery } from '../../../store/apis/universityApi';
import { TUniversities } from '@/types/university';
import { useGetCategoriesQuery } from '../../../store/apis/categoryApi';
import { IFieldCategory } from '../field-categories/page';
import GlobalPagination from '@/components/global/GlobalPagination';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';

export default function ProgramsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [universityFilter, setUniversityFilter] = useState('all');
  const [degreeFilter, setDegreeFilter] = useState('all');
  const [fieldFilter, setFieldFilter] = useState('all');
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
  });

  const { data: uniData } = useGetUniversitiesQuery({
    limit: 100,
    page: 1,
    select: '_id name',
  });
  const universities: TUniversities[] = uniData?.data?.universities || [];
  const { data: catData } = useGetCategoriesQuery({
    tree: false,
    select: '_id name',
  });

  const categories: IFieldCategory[] = catData?.data || [];

  // Fetch programs using RTK Query
  const { data, isLoading, error } = useGetProgramsQuery({
    page: pagination.page,
    limit: pagination.limit,
    search: searchTerm || undefined,
    university: universityFilter,
    category: fieldFilter,
    degree_type: degreeFilter,
  });

  const programs: TProgram[] = data?.data || [];
  const total = data?.pagination?.total || 0;

  const [deleteProgram] = useDeleteProgramMutation();

  // Handle delete action
  const handleDelete = async (id: string) => {
    try {
      await deleteProgram(id).unwrap();
      toast.success('Program deleted successfully');
    } catch (err: any) {
      toast.error(err?.data?.message || 'Failed to delete program');
    }
  };

  const degreeTypes = [
    { value: 'all', label: 'All Degrees' },
    { value: 'certificate', label: 'Certificate' },
    { value: 'diploma', label: 'Diploma' },
    { value: 'bachelor', label: "Bachelor's" },
    { value: 'master', label: "Master's" },
    { value: 'phd', label: 'PhD' },
  ];

  return (
    <div className="space-y-1">
      <GlobalHeader
        title="Programs"
        subTitle="Manage degree programs and academic offerings"
        buttons={
          <Link href="/programs/new">
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Add Program
            </Button>
          </Link>
        }
      />

      <Card>
        <CardHeader>
          <CardTitle>Program List</CardTitle>
          <CardDescription>
            View and manage all degree programs in the system
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="mb-6 flex flex-col gap-4 lg:flex-row">
            <div className="relative flex-1">
              <Search className="text-muted-foreground absolute top-2.5 left-2 h-4 w-4" />
              <Input
                placeholder="Search programs..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-8"
              />
            </div>

            <div className="flex gap-2">
              <Select
                value={universityFilter}
                onValueChange={setUniversityFilter}
              >
                <SelectTrigger className="w-[200px]">
                  <SelectValue placeholder="All Universities" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem key={'all'} value={'all'}>
                    All Universities
                  </SelectItem>
                  {universities.map((uni) => (
                    <SelectItem key={uni._id} value={uni._id}>
                      {uni?.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={degreeFilter} onValueChange={setDegreeFilter}>
                <SelectTrigger className="w-[150px]">
                  <SelectValue placeholder="All Degrees" />
                </SelectTrigger>
                <SelectContent>
                  {degreeTypes.map((degree) => (
                    <SelectItem key={degree.value} value={degree.value}>
                      {degree.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={fieldFilter} onValueChange={setFieldFilter}>
                <SelectTrigger className="w-[200px]">
                  <SelectValue placeholder="All Fields" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem key={'all'} value={'all'}>
                    All Categories
                  </SelectItem>
                  {categories.map((cat) => (
                    <SelectItem key={cat?._id} value={cat?._id}>
                      {cat?.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Button
                onClick={() => {
                  setDegreeFilter('all');
                  setFieldFilter('all');
                  setUniversityFilter('all');
                  setSearchTerm('');
                }}
              >
                Clear Filters
              </Button>
            </div>
          </div>

          {isLoading && (
            <div className="py-8 text-center">Loading programs...</div>
          )}

          {/* {error && (
            <div className="text-destructive py-8 text-center">
              Failed to load programs. Please try again.
            </div>
          )} */}

          {!isLoading && !error && (
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Program</TableHead>
                    <TableHead>University</TableHead>
                    <TableHead>Degree & Field</TableHead>
                    <TableHead>Duration</TableHead>
                    <TableHead>Tuition</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="w-[70px]">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {programs.map((program) => (
                    <TableRow key={program._id}>
                      <TableCell>
                        <div>
                          <div className="flex items-center gap-2">
                            <p className="font-medium">{program.name}</p>
                            {program.is_featured && (
                              <Star className="h-4 w-4 fill-current text-yellow-500" />
                            )}
                          </div>
                          {program.concentration && (
                            <p className="text-muted-foreground text-sm">
                              Concentration: {program.concentration}
                            </p>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        <p className="font-medium">
                          {(program.university as any)?.name || 'N/A'}
                        </p>
                      </TableCell>
                      <TableCell>
                        <div>
                          <Badge variant="outline" className="mb-1">
                            {degreeTypes.find(
                              (d) => d.value === program.degree_type,
                            )?.label || program.degree_type}
                          </Badge>
                          <p className="text-muted-foreground text-sm">
                            {(program?.category as any)?.name || 'N/A'}
                          </p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <p className="font-medium">
                            {program.duration_display}
                          </p>
                          <Badge variant="secondary" className="text-xs">
                            {program.study_mode}
                          </Badge>
                        </div>
                      </TableCell>
                      <TableCell>
                        <p className="font-medium">
                          {program.tuition_fee_currency}{' '}
                          {program.tuition_fee_international?.toLocaleString()}
                        </p>
                        <p className="text-muted-foreground text-sm">
                          International
                        </p>
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant={program.is_active ? 'default' : 'secondary'}
                        >
                          {program.is_active ? 'Active' : 'Inactive'}
                        </Badge>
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
                              <Link href={`/programs/${program._id}`}>
                                <Eye className="mr-2 h-4 w-4" />
                                View Details
                              </Link>
                            </DropdownMenuItem>
                            <DropdownMenuItem asChild>
                              <Link href={`/programs/${program._id}`}>
                                <Edit className="mr-2 h-4 w-4" />
                                Edit
                              </Link>
                            </DropdownMenuItem>
                            <Dialog>
                              <DialogTrigger asChild>
                                <Button
                                  size={'sm'}
                                  className="text-destructive w-full justify-start gap-3"
                                  variant={'ghost'}
                                >
                                  <Trash />
                                  Delete
                                </Button>
                              </DialogTrigger>
                              <DialogContent className="sm:max-w-[425px]">
                                <DialogHeader>
                                  <DialogTitle>Delete Program</DialogTitle>
                                  <DialogDescription className="text-gray-700">
                                    Are you sure you want to delete "
                                    {program?.name}"? This action cannot be
                                    undone.
                                  </DialogDescription>
                                </DialogHeader>

                                <DialogFooter>
                                  <DialogClose asChild>
                                    <Button variant="outline">Cancel</Button>
                                  </DialogClose>
                                  <DialogClose asChild>
                                    <Button
                                      variant="destructive"
                                      onClick={() => handleDelete(program._id)}
                                    >
                                      Delete
                                    </Button>
                                  </DialogClose>
                                </DialogFooter>
                              </DialogContent>
                            </Dialog>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}

          {!isLoading && !error && programs.length === 0 && (
            <div className="text-muted-foreground py-8 text-center">
              No programs found.{' '}
              {searchTerm && 'Try adjusting your search terms or filters.'}
            </div>
          )}

          {/* Pagination Controls */}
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

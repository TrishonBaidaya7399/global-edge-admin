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
} from 'lucide-react';

// Mock data - replace with actual API calls
const mockPrograms = [
  {
    id: '1',
    name: 'Master of Business Administration',
    concentration: 'Strategic Management',
    university_name: 'University of Technology Malaysia',
    degree_type: "Master's",
    field_category: 'Applied Sciences & Professions',
    duration_display: '24 months',
    study_mode: 'full-time',
    tuition_fee_international: 25000,
    tuition_fee_currency: 'USD',
    is_featured: true,
    is_active: true,
  },
  {
    id: '2',
    name: 'Bachelor of Computer Science',
    concentration: 'Artificial Intelligence',
    university_name: 'International University of Business',
    degree_type: "Bachelor's",
    field_category: 'Computer Science & IT',
    duration_display: '48 months',
    study_mode: 'full-time',
    tuition_fee_international: 18000,
    tuition_fee_currency: 'USD',
    is_featured: false,
    is_active: true,
  },
];

export default function ProgramsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [universityFilter, setUniversityFilter] = useState('all');
  const [degreeFilter, setDegreeFilter] = useState('all');
  const [fieldFilter, setFieldFilter] = useState('all');
  const [programs] = useState(mockPrograms);

  const filteredPrograms = programs.filter((program) => {
    const matchesSearch =
      program.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      program.concentration.toLowerCase().includes(searchTerm.toLowerCase()) ||
      program.university_name.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesUniversity =
      universityFilter === 'all' ||
      program.university_name === universityFilter;
    const matchesDegree =
      degreeFilter === 'all' || program.degree_type === degreeFilter;
    const matchesField =
      fieldFilter === 'all' || program.field_category === fieldFilter;

    return matchesSearch && matchesUniversity && matchesDegree && matchesField;
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-foreground text-3xl font-bold">Programs</h1>
          <p className="text-muted-foreground mt-2">
            Manage degree programs and academic offerings
          </p>
        </div>
        <Link href="/admin/programs/new">
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Add Program
          </Button>
        </Link>
      </div>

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
                  <SelectItem value="all">All Universities</SelectItem>
                  <SelectItem value="University of Technology Malaysia">
                    UTM
                  </SelectItem>
                  <SelectItem value="International University of Business">
                    IUB
                  </SelectItem>
                </SelectContent>
              </Select>

              <Select value={degreeFilter} onValueChange={setDegreeFilter}>
                <SelectTrigger className="w-[150px]">
                  <SelectValue placeholder="All Degrees" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Degrees</SelectItem>
                  <SelectItem value="Bachelor's">Bachelor's</SelectItem>
                  <SelectItem value="Master's">Master's</SelectItem>
                  <SelectItem value="PhD">PhD</SelectItem>
                </SelectContent>
              </Select>

              <Select value={fieldFilter} onValueChange={setFieldFilter}>
                <SelectTrigger className="w-[200px]">
                  <SelectValue placeholder="All Fields" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Fields</SelectItem>
                  <SelectItem value="Computer Science & IT">
                    Computer Science & IT
                  </SelectItem>
                  <SelectItem value="Applied Sciences & Professions">
                    Applied Sciences
                  </SelectItem>
                  <SelectItem value="Medicine & Health">
                    Medicine & Health
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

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
                {filteredPrograms.map((program) => (
                  <TableRow key={program.id}>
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
                      <p className="font-medium">{program.university_name}</p>
                    </TableCell>
                    <TableCell>
                      <div>
                        <Badge variant="outline" className="mb-1">
                          {program.degree_type}
                        </Badge>
                        <p className="text-muted-foreground text-sm">
                          {program.field_category}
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
                            <Link href={`/admin/programs/${program.id}`}>
                              <Eye className="mr-2 h-4 w-4" />
                              View Details
                            </Link>
                          </DropdownMenuItem>
                          <DropdownMenuItem asChild>
                            <Link href={`/admin/programs/${program.id}/edit`}>
                              <Edit className="mr-2 h-4 w-4" />
                              Edit
                            </Link>
                          </DropdownMenuItem>
                          <DropdownMenuItem className="text-destructive">
                            <Trash2 className="mr-2 h-4 w-4" />
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {filteredPrograms.length === 0 && (
            <div className="text-muted-foreground py-8 text-center">
              No programs found.{' '}
              {searchTerm && 'Try adjusting your search terms or filters.'}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

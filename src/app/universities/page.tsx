'use client';

import { use, useEffect, useState } from 'react';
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
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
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
  Plus,
  Search,
  MoreHorizontal,
  Edit,
  Trash2,
  Eye,
  Star,
} from 'lucide-react';
import { useGetUniversitiesQuery } from '../store/apis/universityApi';
import { TUniversities } from '@/types/university';
import GlobalPagination from '@/components/global/GlobalPagination';
import GlobalHeader from '@/components/global/GlobalHeader';
import { TCountry } from '@/types/country';

export default function UniversitiesPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
  });
  const { data } = useGetUniversitiesQuery({
    page: pagination.page,
    limit: pagination.limit,
  });

  useEffect(() => {
    if (data) {
      setPagination((prev) => ({
        ...prev,
        total: data.data.pagination.total || 0,
      }));
    }
  }, [data]);

  const universities: TUniversities[] = data?.data?.universities || [];

  const filteredUniversities = universities.filter(
    (uni) =>
      uni.name?.toLowerCase()?.includes(searchTerm.toLowerCase()) ||
      // uni.country.toLowerCase().includes(searchTerm.toLowerCase()) ||
      uni.city?.toLowerCase()?.includes(searchTerm.toLowerCase()),
  );

  return (
    <div className="space-y-1">
      <GlobalHeader
        title="Universities"
        subTitle="Manage university profiles and information"
        buttons={
          <Link href="/universities/new">
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Add University
            </Button>
          </Link>
        }
      />

      <Card>
        <CardHeader>
          <CardTitle>University List</CardTitle>
          <CardDescription>
            View and manage all universities in the system
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="mb-4 flex items-center space-x-2">
            <div className="relative max-w-sm flex-1">
              <Search className="text-muted-foreground absolute top-2.5 left-2 h-4 w-4" />
              <Input
                placeholder="Search universities..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-8"
              />
            </div>
          </div>

          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>University</TableHead>
                  <TableHead>Location</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Students</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="w-[70px]">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredUniversities.map((university) => (
                  <TableRow key={university._id}>
                    <TableCell>
                      <div className="flex items-center space-x-3">
                        <Avatar className="h-10 w-10">
                          <AvatarImage
                            src={university.logo_url || '/placeholder.svg'}
                            alt={university.name}
                          />
                          <AvatarFallback>
                            {university.short_name}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <div className="flex items-center gap-2">
                            <p className="font-medium">{university.name}</p>
                            {university.is_featured && (
                              <Star className="h-4 w-4 fill-current text-yellow-500" />
                            )}
                          </div>
                          <p className="text-muted-foreground text-sm">
                            {university.short_name} • Est.{' '}
                            {university.established_year}
                          </p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div>
                        <p className="font-medium">{university.city}</p>
                        <p className="text-muted-foreground text-sm">
                          {(university.country as TCountry)?.name}
                        </p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          university.university_type === 'public'
                            ? 'default'
                            : 'secondary'
                        }
                      >
                        {university.university_type}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      {university.total_students?.toLocaleString() || 'N/A'}
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant={university.is_active ? 'default' : 'secondary'}
                      >
                        {university.is_active ? 'Active' : 'Inactive'}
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
                            <Link href={`/universities/${university._id}`}>
                              <Eye className="mr-2 h-4 w-4" />
                              View Details
                            </Link>
                          </DropdownMenuItem>
                          <DropdownMenuItem asChild>
                            <Link href={`/universities/${university._id}/edit`}>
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

            <GlobalPagination
              key={'_id'}
              onPageChange={(page, limit) =>
                setPagination((prev) => ({ ...prev, page, limit }))
              }
              currentPage={pagination.page}
              totalItems={pagination.total}
              itemsPerPage={pagination.limit}
            />
          </div>

          {filteredUniversities.length === 0 && (
            <div className="text-muted-foreground py-8 text-center">
              No universities found.{' '}
              {searchTerm && 'Try adjusting your search terms.'}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

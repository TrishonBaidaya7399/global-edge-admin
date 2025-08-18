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

// Mock data - replace with actual API calls
const mockUniversities = [
  {
    id: '1',
    name: 'University of Technology Malaysia',
    short_name: 'UTM',
    country: 'Malaysia',
    city: 'Johor Bahru',
    logo_url: '/placeholder.svg?height=40&width=40',
    university_type: 'public',
    established_year: 1984,
    total_students: 25000,
    is_featured: true,
    is_active: true,
  },
  {
    id: '2',
    name: 'International University of Business',
    short_name: 'IUB',
    country: 'United Kingdom',
    city: 'London',
    logo_url: '/placeholder.svg?height=40&width=40',
    university_type: 'private',
    established_year: 1995,
    total_students: 8500,
    is_featured: false,
    is_active: true,
  },
];

export default function UniversitiesPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [universities] = useState(mockUniversities);

  const filteredUniversities = universities.filter(
    (uni) =>
      uni.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      uni.country.toLowerCase().includes(searchTerm.toLowerCase()) ||
      uni.city.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-foreground text-3xl font-bold">Universities</h1>
          <p className="text-muted-foreground mt-2">
            Manage university profiles and information
          </p>
        </div>
        <Link href="/universities/new">
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Add University
          </Button>
        </Link>
      </div>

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
                  <TableRow key={university.id}>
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
                          {university.country}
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
                            <Link href={`/universities/${university.id}`}>
                              <Eye className="mr-2 h-4 w-4" />
                              View Details
                            </Link>
                          </DropdownMenuItem>
                          <DropdownMenuItem asChild>
                            <Link href={`/universities/${university.id}/edit`}>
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

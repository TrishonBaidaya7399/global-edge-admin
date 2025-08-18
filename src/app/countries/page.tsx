'use client';

import { useState } from 'react';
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
import { Plus, Search, MoreHorizontal, Edit, Trash2 } from 'lucide-react';

// Mock data - replace with actual API calls
const mockCountries = [
  {
    id: '1',
    name: 'Malaysia',
    code: 'MY',
    phone_code: '+60',
    flag_url: '/placeholder.svg?height=20&width=30',
    is_active: true,
    universities_count: 25,
    applications_count: 150,
  },
  {
    id: '2',
    name: 'United Kingdom',
    code: 'GB',
    phone_code: '+44',
    flag_url: '/placeholder.svg?height=20&width=30',
    is_active: true,
    universities_count: 18,
    applications_count: 89,
  },
  {
    id: '3',
    name: 'United States',
    code: 'US',
    phone_code: '+1',
    flag_url: '/placeholder.svg?height=20&width=30',
    is_active: true,
    universities_count: 32,
    applications_count: 203,
  },
  {
    id: '4',
    name: 'Australia',
    code: 'AU',
    phone_code: '+61',
    flag_url: '/placeholder.svg?height=20&width=30',
    is_active: true,
    universities_count: 12,
    applications_count: 67,
  },
];

export default function CountriesPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [countries] = useState(mockCountries);

  const filteredCountries = countries.filter((country) =>
    country.name.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-foreground text-3xl font-bold">Countries</h1>
          <p className="text-muted-foreground mt-2">
            Manage supported countries and regions
          </p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Add Country
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Country List</CardTitle>
          <CardDescription>
            Manage countries available for universities and applications
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="mb-4 flex items-center space-x-2">
            <div className="relative max-w-sm flex-1">
              <Search className="text-muted-foreground absolute top-2.5 left-2 h-4 w-4" />
              <Input
                placeholder="Search countries..."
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
                  <TableHead>Country</TableHead>
                  <TableHead>Code</TableHead>
                  <TableHead>Phone Code</TableHead>
                  <TableHead>Universities</TableHead>
                  <TableHead>Applications</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="w-[70px]">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredCountries.map((country) => (
                  <TableRow key={country.id}>
                    <TableCell>
                      <div className="flex items-center space-x-3">
                        <img
                          src={country.flag_url || '/placeholder.svg'}
                          alt={`${country.name} flag`}
                          className="h-4 w-6 rounded object-cover"
                        />
                        <span className="font-medium">{country.name}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">{country.code}</Badge>
                    </TableCell>
                    <TableCell>
                      <code className="bg-muted rounded px-2 py-1 text-sm">
                        {country.phone_code}
                      </code>
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary">
                        {country.universities_count}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary">
                        {country.applications_count}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant={country.is_active ? 'default' : 'secondary'}
                      >
                        {country.is_active ? 'Active' : 'Inactive'}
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
                          <DropdownMenuItem>
                            <Edit className="mr-2 h-4 w-4" />
                            Edit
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
        </CardContent>
      </Card>
    </div>
  );
}

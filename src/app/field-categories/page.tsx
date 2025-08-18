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
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Plus,
  Search,
  MoreHorizontal,
  Edit,
  Trash2,
  GripVertical,
} from 'lucide-react';

// Mock data - replace with actual API calls
const mockCategories = [
  {
    id: '1',
    name: 'Computer Science & IT',
    slug: 'computer-science-it',
    icon: '💻',
    description:
      'Information technology, software development, and computer systems',
    sort_order: 1,
    is_active: true,
    subcategories_count: 8,
  },
  {
    id: '2',
    name: 'Medicine & Health',
    slug: 'medicine-health',
    icon: '🏥',
    description: 'Medical sciences, healthcare, and health-related programs',
    sort_order: 2,
    is_active: true,
    subcategories_count: 12,
  },
  {
    id: '3',
    name: 'Applied Sciences & Professions',
    slug: 'applied-sciences-professions',
    icon: '🔬',
    description: 'Applied sciences and professional programs',
    sort_order: 3,
    is_active: true,
    subcategories_count: 6,
  },
];

const mockSubcategories = [
  {
    id: '1',
    name: 'Artificial Intelligence',
    slug: 'artificial-intelligence',
    category_name: 'Computer Science & IT',
    description: 'Machine learning, neural networks, and AI systems',
    sort_order: 1,
    is_active: true,
    programs_count: 15,
  },
  {
    id: '2',
    name: 'Software Engineering',
    slug: 'software-engineering',
    category_name: 'Computer Science & IT',
    description: 'Software development methodologies and engineering practices',
    sort_order: 2,
    is_active: true,
    programs_count: 23,
  },
  {
    id: '3',
    name: 'Medicine',
    slug: 'medicine',
    category_name: 'Medicine & Health',
    description: 'General medicine and medical practice',
    sort_order: 1,
    is_active: true,
    programs_count: 8,
  },
];

export default function FieldCategoriesPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [categories] = useState(mockCategories);
  const [subcategories] = useState(mockSubcategories);

  const filteredCategories = categories.filter((cat) =>
    cat.name.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  const filteredSubcategories = subcategories.filter((sub) =>
    sub.name.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-foreground text-3xl font-bold">
            Field Categories
          </h1>
          <p className="text-muted-foreground mt-2">
            Manage academic field categories and subcategories
          </p>
        </div>
      </div>

      <Tabs defaultValue="categories" className="space-y-6">
        <TabsList>
          <TabsTrigger value="categories">Main Categories</TabsTrigger>
          <TabsTrigger value="subcategories">Subcategories</TabsTrigger>
        </TabsList>

        <TabsContent value="categories" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Field Categories</CardTitle>
                  <CardDescription>
                    Main academic field categories
                  </CardDescription>
                </div>
                <Button>
                  <Plus className="mr-2 h-4 w-4" />
                  Add Category
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="mb-4 flex items-center space-x-2">
                <div className="relative max-w-sm flex-1">
                  <Search className="text-muted-foreground absolute top-2.5 left-2 h-4 w-4" />
                  <Input
                    placeholder="Search categories..."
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
                      <TableHead className="w-[50px]">Order</TableHead>
                      <TableHead>Category</TableHead>
                      <TableHead>Subcategories</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="w-[70px]">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredCategories.map((category) => (
                      <TableRow key={category.id}>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <GripVertical className="text-muted-foreground h-4 w-4 cursor-move" />
                            <span className="text-sm">
                              {category.sort_order}
                            </span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-3">
                            <div className="text-2xl">{category.icon}</div>
                            <div>
                              <p className="font-medium">{category.name}</p>
                              <p className="text-muted-foreground text-sm">
                                {category.description}
                              </p>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="secondary">
                            {category.subcategories_count} subcategories
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Badge
                            variant={
                              category.is_active ? 'default' : 'secondary'
                            }
                          >
                            {category.is_active ? 'Active' : 'Inactive'}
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
        </TabsContent>

        <TabsContent value="subcategories" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Field Subcategories</CardTitle>
                  <CardDescription>
                    Specific academic subjects within each category
                  </CardDescription>
                </div>
                <Button>
                  <Plus className="mr-2 h-4 w-4" />
                  Add Subcategory
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="mb-4 flex items-center space-x-2">
                <div className="relative max-w-sm flex-1">
                  <Search className="text-muted-foreground absolute top-2.5 left-2 h-4 w-4" />
                  <Input
                    placeholder="Search subcategories..."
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
                      <TableHead>Subcategory</TableHead>
                      <TableHead>Category</TableHead>
                      <TableHead>Programs</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="w-[70px]">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredSubcategories.map((subcategory) => (
                      <TableRow key={subcategory.id}>
                        <TableCell>
                          <div>
                            <p className="font-medium">{subcategory.name}</p>
                            <p className="text-muted-foreground text-sm">
                              {subcategory.description}
                            </p>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline">
                            {subcategory.category_name}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Badge variant="secondary">
                            {subcategory.programs_count} programs
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Badge
                            variant={
                              subcategory.is_active ? 'default' : 'secondary'
                            }
                          >
                            {subcategory.is_active ? 'Active' : 'Inactive'}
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
        </TabsContent>
      </Tabs>
    </div>
  );
}

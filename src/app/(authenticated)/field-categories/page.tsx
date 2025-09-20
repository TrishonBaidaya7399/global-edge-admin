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
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import {
  Plus,
  Search,
  MoreHorizontal,
  Edit,
  Trash2,
  GripVertical,
  ChevronDown,
} from 'lucide-react';
import {
  useDeleteCategoryMutation,
  useGetCategoriesQuery,
} from '../../../store/apis/categoryApi';
import CreateUpdateCategoryForm from '@/components/category/createUpdateCategory';
import GlobalHeader from '@/components/global/GlobalHeader';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { toast } from 'sonner';

export interface IFieldCategory {
  _id: string;
  parent?: string | null;
  name: string;
  slug: string;
  description?: string;
  is_active: boolean;
  subCategories?: IFieldCategory[];
}

export default function FieldCategoriesPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [subcategories] = useState<IFieldCategory[]>([]);
  const [createOpen, setCreateOpen] = useState(false);
  const [selected, setSelected] = useState<IFieldCategory | null>(null);
  const [parent, setParent] = useState<IFieldCategory | null>(null);
  const [deleteCategory] = useDeleteCategoryMutation();

  const { data } = useGetCategoriesQuery({});

  const categories: IFieldCategory[] = data?.data || [];

  const filteredCategories = categories.filter((cat) =>
    cat.name?.toLowerCase().includes(searchTerm?.toLowerCase()),
  );

  const handleDelete = async (id: string) => {
    try {
      const res = await deleteCategory(id).unwrap();
      toast.success(res.message);
    } catch (err: any) {
      console.log(err);
      toast.error(err?.response?.data?.message || 'Failed to delete category');
    }
  };

  return (
    <div className="space-y-1">
      <GlobalHeader
        title="Field Categories"
        subTitle=" Manage academic field categories and subcategories"
        buttons={
          <Button onClick={() => setCreateOpen(true)}>
            <Plus className="mr-2 h-4 w-4" />
            Add Category
          </Button>
        }
      />

      <CreateUpdateCategoryForm
        selected={selected}
        parent={parent}
        isOpen={createOpen}
        setOpen={(open) => {
          setCreateOpen(open);
          setSelected(null);
          setParent(null);
        }}
      />

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Categories & Subcategories</CardTitle>
              <CardDescription>
                Organize and manage academic fields and their subcategories
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="mb-4 flex items-center space-x-2">
            <div className="relative max-w-sm flex-1">
              <Search className="text-muted-foreground absolute top-2.5 left-2 h-4 w-4" />
              <Input
                placeholder="Search categories and subcategories..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-8"
              />
            </div>
          </div>

          <Accordion type="single" collapsible className="w-full">
            {filteredCategories.map((category) => {
              const categorySubcategories = category.subCategories || [];

              return (
                <AccordionItem
                  className="py-2 last-of-type:pb-0"
                  key={category._id}
                  value={category._id!}
                >
                  <div className="flex items-center gap-3">
                    {categorySubcategories?.length > 0 && (
                      <AccordionTrigger></AccordionTrigger>
                    )}
                    <div className="flex flex-1 items-center space-x-3">
                      <div className="text-2xl">📚</div>
                      <div>
                        <p className="font-medium">{category.name}</p>
                        <p className="text-muted-foreground text-sm">
                          {category.description}
                        </p>
                        <div className="flex items-center space-x-4">
                          <Badge variant="secondary">
                            {categorySubcategories.length} subcategories
                          </Badge>
                          <Badge
                            variant={
                              category.is_active ? 'default' : 'secondary'
                            }
                          >
                            {category.is_active ? 'Active' : 'Inactive'}
                          </Badge>
                        </div>
                      </div>
                    </div>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem
                          onClick={() => {
                            setCreateOpen(true);
                            setSelected(category);
                          }}
                        >
                          <Edit className="mr-2 h-4 w-4" />
                          Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={() => {
                            setCreateOpen(true);
                            // setSelected(category);
                            setParent(category);
                          }}
                        >
                          <Plus size={16} className="mr-2" /> Add Sub-Category
                        </DropdownMenuItem>
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button
                              variant={'ghost'}
                              className="text-destructive"
                            >
                              <Trash2 className="mr-2 h-4 w-4" />
                              Delete
                            </Button>
                          </DialogTrigger>
                          <DialogContent>
                            <DialogHeader>
                              <DialogTitle>Delete Category</DialogTitle>
                            </DialogHeader>
                            <div>
                              <h2 className="text-base font-semibold">
                                Delete "{category?.name}"?
                              </h2>
                              <p className="mb-3 text-sm text-gray-600">
                                Are you sure you want to delete this category?
                                this action is not reversible.
                              </p>

                              <div className="flex items-center justify-end gap-3">
                                <DialogClose asChild>
                                  <Button variant={'outline'}>Cancel</Button>
                                </DialogClose>
                                <DialogClose asChild>
                                  <Button
                                    onClick={() => handleDelete(category._id)}
                                    variant={'destructive'}
                                  >
                                    Delete
                                  </Button>
                                </DialogClose>
                              </div>
                            </div>
                          </DialogContent>
                        </Dialog>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                  {categorySubcategories?.length > 0 && (
                    <AccordionContent className="mt-3">
                      <div className="rounded-md border">
                        <Table>
                          <TableHeader>
                            <TableRow>
                              <TableHead>Subcategory</TableHead>
                              <TableHead>Status</TableHead>
                              <TableHead className="w-[70px]">
                                Actions
                              </TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {categorySubcategories.map((subcategory) => (
                              <TableRow key={subcategory._id}>
                                <TableCell>
                                  <div>
                                    <p className="font-medium">
                                      {subcategory.name}
                                    </p>
                                    <p className="text-muted-foreground text-sm">
                                      {subcategory.description}
                                    </p>
                                  </div>
                                </TableCell>

                                <TableCell>
                                  <Badge
                                    variant={
                                      subcategory.is_active
                                        ? 'default'
                                        : 'secondary'
                                    }
                                  >
                                    {subcategory.is_active
                                      ? 'Active'
                                      : 'Inactive'}
                                  </Badge>
                                </TableCell>
                                <TableCell>
                                  <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                      <Button
                                        variant="ghost"
                                        className="h-8 w-8 p-0"
                                      >
                                        <MoreHorizontal className="h-4 w-4" />
                                      </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent align="end">
                                      <DropdownMenuItem asChild>
                                        <Button
                                          variant={'ghost'}
                                          onClick={() => {
                                            setCreateOpen(true);
                                            setSelected(subcategory);
                                          }}
                                        >
                                          <Edit className="mr-2 h-4 w-4" />
                                          Edit
                                        </Button>
                                      </DropdownMenuItem>
                                      <Dialog>
                                        <DialogTrigger asChild>
                                          <Button
                                            variant={'ghost'}
                                            className="text-destructive"
                                          >
                                            <Trash2 className="mr-2 h-4 w-4" />
                                            Delete
                                          </Button>
                                        </DialogTrigger>
                                        <DialogContent>
                                          <DialogHeader>
                                            <DialogTitle>
                                              Delete Category
                                            </DialogTitle>
                                          </DialogHeader>
                                          <div>
                                            <h2 className="text-base font-semibold">
                                              Delete "{subcategory.name}"?
                                            </h2>
                                            <p className="mb-3 text-sm text-gray-600">
                                              Are you sure you want to delete
                                              this category? this action is not
                                              reversible.
                                            </p>

                                            <div className="flex items-center justify-end gap-3">
                                              <DialogClose asChild>
                                                <Button variant={'outline'}>
                                                  Cancel
                                                </Button>
                                              </DialogClose>
                                              <DialogClose asChild>
                                                <Button
                                                  onClick={() =>
                                                    handleDelete(
                                                      subcategory._id,
                                                    )
                                                  }
                                                  variant={'destructive'}
                                                >
                                                  Delete
                                                </Button>
                                              </DialogClose>
                                            </div>
                                          </div>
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
                    </AccordionContent>
                  )}
                </AccordionItem>
              );
            })}
          </Accordion>
        </CardContent>
      </Card>
    </div>
  );
}

'use client';

import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog';
import { toast } from 'sonner';
import { Label } from '../ui/label';
import { IFieldCategory } from '@/app/(authenticated)/field-categories/page';
import {
  useCreateCategoryMutation,
  useUpdateCategoryMutation,
} from '@/store/apis/categoryApi';

// Form validation schema
const categorySchema = z.object({
  name: z
    .string()
    .min(1, 'Category name is required')
    .max(100, 'Category name must be 100 characters or less'),
  description: z
    .string()
    .max(500, 'Description must be 500 characters or less')
    .optional(),
  is_active: z.boolean(),
});

type CategoryFormData = z.infer<typeof categorySchema>;

interface CreateUpdateCategoryProps {
  selected: IFieldCategory | null;
  isOpen: boolean;
  setOpen: (_: boolean) => void;
  parent: IFieldCategory | null;
}

export default function CreateUpdateCategoryForm({
  selected,
  isOpen,
  setOpen,
  parent,
}: CreateUpdateCategoryProps) {
  const [createCategory] = useCreateCategoryMutation();
  const [updateCategory] = useUpdateCategoryMutation();

  const defaultValues = {
    name: selected?.name || '',
    description: selected?.description || '',
    is_active: selected?.is_active ?? true,
    parent: null,
  };

  const form = useForm<CategoryFormData>({
    resolver: zodResolver(categorySchema),
    defaultValues,
  });

  useEffect(() => {
    if (selected) {
      form.reset({
        description: selected.description,
        is_active: selected.is_active,
        name: selected.name,
      });
    } else {
      form.reset(defaultValues);
    }
  }, [selected]);

  const handleClose = () => {
    form.reset(defaultValues);
    setOpen(false);
  };

  const handleSubmit = async (data: CategoryFormData) => {
    const payload: Partial<IFieldCategory> = { ...data };
    if (parent) {
      payload.parent = parent._id;
    }
    try {
      if (selected) {
        const res = await updateCategory({
          id: selected._id,
          data: payload,
        }).unwrap();
        if (res) {
          toast.success(res.message);
        }
      } else {
        const res = await createCategory(payload).unwrap();
        if (res) {
          toast.success(res.message);
        }
      }
      handleClose();
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setOpen}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Create new category</DialogTitle>
        </DialogHeader>
        <div>
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(handleSubmit)}
              className="space-y-6"
            >
              {parent !== null && (
                <div>
                  <Label className="mb-2">Parent Category</Label>
                  <Input className="bg-input" disabled value={parent?.name} />
                </div>
              )}
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Category Name</FormLabel>
                    <FormControl>
                      <Input placeholder="Enter category name" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Description (Optional)</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Enter category description"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="is_active"
                render={({ field }) => (
                  <FormItem className="flex items-center space-x-2">
                    <FormControl>
                      <Switch
                        checked={field.value}
                        onCheckedChange={field.onChange}
                      />
                    </FormControl>
                    <FormLabel className="mb-0">Active</FormLabel>
                  </FormItem>
                )}
              />

              <div className="flex justify-end space-x-2">
                <Button type="submit">
                  {selected ? 'Update Category' : 'Create Category'}
                </Button>
              </div>
            </form>
          </Form>
        </div>
      </DialogContent>
    </Dialog>
  );
}

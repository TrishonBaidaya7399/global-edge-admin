'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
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
import GlobalHeader from '@/components/global/GlobalHeader';
import {
  useCreateCountryMutation,
  useDeleteCountryMutation,
  useGetCountriesQuery,
  useUpdateCountryMutation,
} from '../../../store/apis/countryApi';
import { TCountry } from '@/types/country';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import Image from 'next/image';
import { toast } from 'sonner';
import UploadThumbnail from '@/components/global/ThumbnailUpload';

export default function CountriesPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const { data } = useGetCountriesQuery(undefined);
  const countries: (TCountry & {
    universities_count: number;
    applications_count?: number;
  })[] = data?.data?.countries || [];
  const [isAddEditModalOpen, setIsAddEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [createCountry] = useCreateCountryMutation();
  const [updateCountry] = useUpdateCountryMutation();
  const [deleteCountry] = useDeleteCountryMutation();
  const [selectedCountry, setSelectedCountry] = useState<any>(null);
  const [formData, setFormData] = useState({
    name: '',
    code: '',
    phone_code: '',
    flag_url: '',
    is_active: true,
  });

  const handleAddCountry = () => {
    setSelectedCountry(null);
    setFormData({
      name: '',
      code: '',
      phone_code: '',
      flag_url: '',
      is_active: true,
    });
    setIsAddEditModalOpen(true);
  };

  const handleEditCountry = (country: any) => {
    setSelectedCountry(country);
    setFormData({
      name: country.name,
      code: country.code,
      phone_code: country.phone_code,
      flag_url: country.flag_url || '',
      is_active: country.is_active,
    });
    setIsAddEditModalOpen(true);
  };

  const handleDeleteCountry = (country: any) => {
    setSelectedCountry(country);
    setIsDeleteModalOpen(true);
  };

  const handleConfirmDelete = async () => {
    try {
      const res = await deleteCountry(selectedCountry._id).unwrap();
      if (res) {
        toast.success(res?.message);
        setSelectedCountry(null);
        setIsDeleteModalOpen(false);
      }
    } catch (err) {
      console.log(err);
      toast.error('Failed to delete country');
    }
  };

  const handleSaveCountry = async () => {
    try {
      let res;
      if (selectedCountry) {
        res = await updateCountry({
          id: selectedCountry._id,
          data: formData,
        }).unwrap();
      } else {
        res = await createCountry(formData).unwrap();
      }
      if (res) {
        toast.success(res.message);
        setSelectedCountry(null);
        setFormData({
          name: '',
          code: '',
          phone_code: '',
          flag_url: '',
          is_active: true,
        });
        setIsAddEditModalOpen(false);
      }
    } catch (err) {
      console.log(err);
      toast.error('Failed to create country');
    }
  };

  return (
    <div className="space-y-1">
      <GlobalHeader
        title="Countries"
        subTitle="Manage supported countries and regions"
        buttons={
          <Button onClick={handleAddCountry}>
            <Plus className="mr-2 h-4 w-4" />
            Add Country
          </Button>
        }
      />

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
                {countries.map((country) => (
                  <TableRow key={country._id}>
                    <TableCell>
                      <div className="flex items-center space-x-3">
                        <Image
                          height={300}
                          width={300}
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
                        {country?.universities_count}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary">
                        {country?.applications_count}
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
                          <DropdownMenuItem
                            onClick={() => handleEditCountry(country)}
                          >
                            <Edit className="mr-2 h-4 w-4" />
                            Edit
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            className="text-destructive"
                            onClick={() => handleDeleteCountry(country)}
                          >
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

      {/* ================================== */}
      <Dialog open={isAddEditModalOpen} onOpenChange={setIsAddEditModalOpen}>
        <DialogContent className="max-h-[80vh] overflow-y-auto sm:max-w-xl">
          <DialogHeader>
            <DialogTitle>
              {selectedCountry ? 'Edit Country' : 'Add New Country'}
            </DialogTitle>
            <DialogDescription>
              {selectedCountry
                ? 'Update the country information below.'
                : 'Enter the details for the new country.'}
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="name" className="text-right">
                Name
              </Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                className="col-span-3"
                placeholder="e.g., Malaysia"
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="code" className="text-right">
                Code
              </Label>
              <Input
                id="code"
                value={formData.code}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    code: e.target.value.toUpperCase(),
                  })
                }
                className="col-span-3"
                placeholder="e.g., MY"
                maxLength={2}
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="phone_code" className="text-right">
                Phone Code
              </Label>
              <Input
                id="phone_code"
                value={formData.phone_code}
                onChange={(e) =>
                  setFormData({ ...formData, phone_code: e.target.value })
                }
                className="col-span-3"
                placeholder="e.g., +60"
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="flag_url" className="text-right">
                Flag URL
              </Label>
              <div className="col-span-3">
                <UploadThumbnail
                  value={formData.flag_url}
                  onChange={(val) =>
                    setFormData((prev) => ({ ...prev, flag_url: val }))
                  }
                />
              </div>
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="is_active" className="text-right">
                Active
              </Label>
              <Switch
                id="is_active"
                checked={formData.is_active}
                onCheckedChange={(checked) =>
                  setFormData({ ...formData, is_active: checked })
                }
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setIsAddEditModalOpen(false)}
            >
              Cancel
            </Button>
            <Button onClick={handleSaveCountry}>
              {selectedCountry ? 'Update' : 'Create'} Country
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={isDeleteModalOpen} onOpenChange={setIsDeleteModalOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Delete Country</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete "{selectedCountry?.name}"? This
              action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <div className="py-4">
            <div className="bg-muted rounded-lg p-4">
              <div className="flex items-center space-x-3">
                <img
                  src={selectedCountry?.flag_url || '/placeholder.svg'}
                  alt={`${selectedCountry?.name} flag`}
                  className="h-4 w-6 rounded object-cover"
                />
                <div>
                  <p className="font-medium">{selectedCountry?.name}</p>
                  <p className="text-muted-foreground text-sm">
                    {selectedCountry?.universities_count} universities,{' '}
                    {selectedCountry?.applications_count} applications
                  </p>
                </div>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setIsDeleteModalOpen(false)}
            >
              Cancel
            </Button>
            <Button variant="destructive" onClick={handleConfirmDelete}>
              Delete Country
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

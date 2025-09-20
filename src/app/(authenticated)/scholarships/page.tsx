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
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import {
  Plus,
  Search,
  Edit,
  Trash2,
  DollarSign,
  Calendar,
  MapPin,
  GraduationCap,
  X,
  Loader,
} from 'lucide-react';
import { ICreateScholarship, IScholarship } from '@/types/scholarship';
import {
  useAddScholarshipMutation,
  useDeleteScholarshipMutation,
  useGetAllScholarshipsQuery,
  useUpdateScholarshipMutation,
} from '@/store/apis/scholarshipApi';
import { useGetUniversitiesQuery } from '@/store/apis/universityApi';
import { TUniversities } from '@/types/university';
import { useGetProgramsQuery } from '@/store/apis/programApi';
import { TProgram } from '@/types/program';
import Editor from '@/components/editor/Editor';
import { DatePicker } from '@/components/ui/date-picker';
import RenderHtml from '@/components/editor/RenderHtml';
import { toast } from 'sonner';

export default function ScholarshipsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<string>('all');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedScholarship, setSelectedScholarship] =
    useState<IScholarship | null>(null);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 20,
  });
  const [createScholarship, { isLoading: isCreating }] =
    useAddScholarshipMutation();
  const [updateScholarship, { isLoading: isUpdating }] =
    useUpdateScholarshipMutation();
  const [deleteScholarship] = useDeleteScholarshipMutation();
  const { data } = useGetAllScholarshipsQuery({
    limit: pagination.limit,
    page: pagination.page,
  });
  const scholarships: IScholarship[] = data?.data || [];

  const { data: uniData } = useGetUniversitiesQuery({ page: 1, limit: 100 });
  const universities: TUniversities[] = uniData?.data?.universities || [];

  const [formData, setFormData] = useState<Partial<ICreateScholarship>>({
    title: '',
    description: '',
    amount: '',
    deadline: new Date().toISOString(),
    eligibility: '',
    applicationLink: '',
    type: 'merit-based',
    university: '',
    programs: [],
    country: '',
  });

  const { data: programData, isLoading: isProgramLoading } =
    useGetProgramsQuery(
      {
        page: 1,
        limit: 100,
        university: formData?.university,
      },
      { skip: !formData?.university },
    );

  const programs: TProgram[] = programData?.data || [];

  const handleAddScholarship = async () => {
    try {
      const res = await createScholarship(formData).unwrap();
      if (res) {
        setIsAddModalOpen(false);
        resetForm();
      }
      toast.success(res?.message);
    } catch (err) {
      console.log(err);
    }
  };

  const handleEditScholarship = async () => {
    console.log({ formData });
    try {
      const res = await updateScholarship({
        id: selectedScholarship?._id as string,
        data: formData,
      }).unwrap();
      if (res) {
        setIsEditModalOpen(false);
        setSelectedScholarship(null);
        resetForm();
      }
      toast.success(res?.message);
    } catch (err) {
      console.log(err);
    }
  };

  const handleDeleteScholarship = async () => {
    try {
      const res = await deleteScholarship(
        selectedScholarship?._id as string,
      ).unwrap();
      if (res) {
        setIsDeleteModalOpen(false);
        setSelectedScholarship(null);
        toast.success(res.message);
      }
    } catch (err) {
      console.log(err);
    }
  };

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      amount: '',
      deadline: new Date().toISOString(),
      eligibility: '',
      applicationLink: '',
      type: 'merit-based',
      university: '',
      programs: [],
      country: '',
    });
    setSelectedScholarship(null);
  };

  const openEditModal = (scholarship: IScholarship) => {
    setSelectedScholarship(scholarship);
    setFormData({
      amount: scholarship.amount,
      deadline: scholarship.deadline,
      description: scholarship.description,
      programs: scholarship.programs?.map((p) => p._id),
      type: scholarship.type,
      title: scholarship.title,
      university: scholarship?.university?._id,
      eligibility: scholarship?.eligibility,
    });
    setIsEditModalOpen(true);
  };

  const openDeleteModal = (scholarship: IScholarship) => {
    setSelectedScholarship(scholarship);
    setIsDeleteModalOpen(true);
  };

  const toggleProgram = (program: string) => {
    const currentPrograms = formData.programs || [];
    if (currentPrograms.includes(program)) {
      setFormData({
        ...formData,
        programs: currentPrograms.filter((p) => p !== program),
      });
    } else {
      setFormData({
        ...formData,
        programs: [...currentPrograms, program],
      });
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'merit-based':
        return 'bg-blue-100 text-blue-800';
      case 'need-based':
        return 'bg-green-100 text-green-800';
      case 'athletic':
        return 'bg-orange-100 text-orange-800';
      case 'academic':
        return 'bg-purple-100 text-purple-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Scholarships</h1>
          <p className="text-muted-foreground">
            Manage scholarship opportunities and financial aid programs
          </p>
        </div>
        <Dialog open={isAddModalOpen} onOpenChange={setIsAddModalOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Add Scholarship
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-card max-h-[90vh] overflow-y-auto sm:max-w-4xl">
            <DialogHeader>
              <DialogTitle>Add New Scholarship</DialogTitle>
              <DialogDescription>
                Create a new scholarship opportunity
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Title</Label>
                  <Input
                    id="title"
                    value={formData.title}
                    onChange={(e) =>
                      setFormData({ ...formData, title: e.target.value })
                    }
                    placeholder="Scholarship title"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="amount">Amount</Label>
                  <Input
                    id="amount"
                    value={formData.amount}
                    onChange={(e) =>
                      setFormData({ ...formData, amount: e.target.value })
                    }
                    placeholder="e.g., $50,000"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Editor
                  content={formData?.description}
                  onChange={(val) =>
                    setFormData({ ...formData, description: val })
                  }
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="type">Type</Label>
                  <Select
                    value={formData.type}
                    onValueChange={(value: any) =>
                      setFormData({ ...formData, type: value })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="merit-based">Merit-based</SelectItem>
                      <SelectItem value="need-based">Need-based</SelectItem>
                      <SelectItem value="athletic">Athletic</SelectItem>
                      <SelectItem value="academic">Academic</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="deadline">Deadline</Label>
                  <DatePicker
                    date={
                      formData.deadline
                        ? new Date(formData.deadline)
                        : new Date()
                    }
                    onChange={(val) =>
                      setFormData({ ...formData, deadline: val?.toISOString() })
                    }
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="university">University</Label>
                <Select
                  value={formData.university}
                  onValueChange={(value) =>
                    setFormData({ ...formData, university: value })
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select university" />
                  </SelectTrigger>
                  <SelectContent>
                    {universities?.map((uni) => (
                      <SelectItem key={uni._id} value={uni._id}>
                        {uni.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Eligible Programs</Label>
                <div className="grid grid-cols-2 gap-2">
                  {programs?.map((program) => (
                    <div
                      key={program._id}
                      className="flex items-center space-x-2"
                    >
                      <input
                        type="checkbox"
                        id={program._id}
                        checked={
                          formData.programs?.includes(program._id) || false
                        }
                        onChange={() => toggleProgram(program._id)}
                        className="rounded border-gray-300"
                      />
                      <Label htmlFor={program._id} className="text-sm">
                        {program?.name}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <Label>Eligibility Criteria</Label>
                <Editor
                  content={formData.eligibility}
                  onChange={(val) =>
                    setFormData({ ...formData, eligibility: val })
                  }
                />
              </div>
            </div>
            <DialogFooter>
              <Button
                variant="outline"
                onClick={() => setIsAddModalOpen(false)}
              >
                Cancel
              </Button>
              <Button disabled={isCreating} onClick={handleAddScholarship}>
                {isCreating && <Loader className="size-4 animate-spin" />}
                Add Scholarship
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative max-w-sm flex-1">
          <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 transform text-gray-400" />
          <Input
            placeholder="Search scholarships..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        <Select value={filterType} onValueChange={setFilterType}>
          <SelectTrigger className="w-48">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Types</SelectItem>
            <SelectItem value="merit-based">Merit-based</SelectItem>
            <SelectItem value="need-based">Need-based</SelectItem>
            <SelectItem value="athletic">Athletic</SelectItem>
            <SelectItem value="academic">Academic</SelectItem>
            <SelectItem value="other">Other</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid gap-6">
        {scholarships.map((scholarship) => (
          <Card key={scholarship._id}>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <CardTitle className="text-xl">{scholarship.title}</CardTitle>
                  <RenderHtml text={scholarship?.description} />
                </div>
                <div className="flex items-center gap-2">
                  <Badge className={getTypeColor(scholarship.type)}>
                    {scholarship.type.replace('-', ' ')}
                  </Badge>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => openEditModal(scholarship)}
                  >
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => openDeleteModal(scholarship)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
                <div className="flex items-center gap-2">
                  <DollarSign className="h-4 w-4 text-green-600" />
                  <span className="font-semibold">{scholarship.amount}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-blue-600" />
                  <span>
                    {new Date(scholarship.deadline).toLocaleDateString()}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <GraduationCap className="h-4 w-4 text-purple-600" />
                  <span>{scholarship.university?.name}</span>
                </div>
              </div>

              <div className="mt-4 space-y-2">
                <div>
                  <span className="text-sm font-medium">
                    Eligible Programs:
                  </span>
                  <div className="mt-1 flex flex-wrap gap-1">
                    {scholarship?.programs.map((program) => (
                      <Badge
                        key={program._id}
                        variant="outline"
                        className="text-xs"
                      >
                        {program.name}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="text-sm font-medium">Eligibility:</span>
                  <div className="mt-1 flex flex-wrap gap-1">
                    <RenderHtml text={scholarship?.eligibility || ''} />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Edit Modal */}
      <Dialog open={isEditModalOpen} onOpenChange={setIsEditModalOpen}>
        <DialogContent className="bg-card max-h-[90vh] overflow-y-auto sm:max-w-4xl">
          <DialogHeader>
            <DialogTitle>Edit Scholarship</DialogTitle>
            <DialogDescription>
              Update scholarship information
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            {/* Same form fields as add modal */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="edit-title">Title</Label>
                <Input
                  id="edit-title"
                  value={formData.title}
                  onChange={(e) =>
                    setFormData({ ...formData, title: e.target.value })
                  }
                  placeholder="Scholarship title"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-amount">Amount</Label>
                <Input
                  id="edit-amount"
                  value={formData.amount}
                  onChange={(e) =>
                    setFormData({ ...formData, amount: e.target.value })
                  }
                  placeholder="e.g., $50,000"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="edit-description">Description</Label>
              <Editor
                content={formData?.description}
                onChange={(val) =>
                  setFormData({ ...formData, description: val })
                }
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="edit-type">Type</Label>
                <Select
                  value={formData.type}
                  onValueChange={(value: any) =>
                    setFormData({ ...formData, type: value })
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="merit-based">Merit-based</SelectItem>
                    <SelectItem value="need-based">Need-based</SelectItem>
                    <SelectItem value="athletic">Athletic</SelectItem>
                    <SelectItem value="academic">Academic</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-deadline">Deadline</Label>
                <DatePicker
                  date={
                    formData.deadline ? new Date(formData.deadline) : new Date()
                  }
                  onChange={(val) =>
                    setFormData({ ...formData, deadline: val?.toISOString() })
                  }
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-university">University</Label>
              <Select
                value={formData.university}
                onValueChange={(value) =>
                  setFormData({ ...formData, university: value })
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select university" />
                </SelectTrigger>
                <SelectContent>
                  {universities?.map((uni) => (
                    <SelectItem key={uni._id} value={uni._id}>
                      {uni.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Eligible Programs</Label>
              <div className="grid grid-cols-2 gap-2">
                {programs?.map((program) => (
                  <div
                    key={program._id}
                    className="flex items-center space-x-2"
                  >
                    <input
                      type="checkbox"
                      id={`edit-${program}`}
                      checked={
                        formData.programs?.includes(program._id) || false
                      }
                      onChange={() => toggleProgram(program._id)}
                      className="rounded border-gray-300"
                    />
                    <Label htmlFor={`edit-${program}`} className="text-sm">
                      {program?.name}
                    </Label>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <Label>Eligibility Criteria</Label>
              <Editor
                content={formData.eligibility}
                onChange={(val) =>
                  setFormData({ ...formData, eligibility: val })
                }
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsEditModalOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleEditScholarship}>Update Scholarship</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Modal */}
      <AlertDialog open={isDeleteModalOpen} onOpenChange={setIsDeleteModalOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Scholarship</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete "{selectedScholarship?.title}"?
              This action cannot be undone. This will permanently remove the
              scholarship and all associated data.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDeleteScholarship}
              className="bg-red-600 hover:bg-red-700"
            >
              Delete Scholarship
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

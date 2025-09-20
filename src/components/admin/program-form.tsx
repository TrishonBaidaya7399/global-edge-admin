'use client';

import type React from 'react';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Save, ArrowLeft, Plus, X } from 'lucide-react';
import Link from 'next/link';
import { TUniversities } from '@/types/university';
import Editor from '../editor/Editor';
import { toast } from 'sonner';
import { TCreateProgram, TProgram } from '@/types/program';
import {
  useCreateProgramMutation,
  useUpdateProgramMutation,
} from '@/store/apis/programApi';
import { useGetUniversitiesQuery } from '@/store/apis/universityApi';
import { useGetCategoriesQuery } from '@/store/apis/categoryApi';
import { IFieldCategory } from '@/app/(authenticated)/field-categories/page';

interface ProgramFormProps {
  program?: TProgram; // Replace with proper type
  isEditing?: boolean;
}

export function ProgramForm({ program, isEditing = false }: ProgramFormProps) {
  const router = useRouter();
  const [updateProgram] = useUpdateProgramMutation();
  const [formData, setFormData] = useState<TCreateProgram>({
    name: program?.name || '',
    concentration: program?.concentration || '',
    average_living_cost: program?.average_living_cost || 0,
    university: program?.university?._id || '',
    degree_type: program?.degree_type || 'certificate',
    category: program?.category?._id || '',
    description: program?.description || '',
    overview: program?.overview || '',
    duration_months: program?.duration_months || 0,
    duration_display: program?.duration_display || '',
    study_mode: program?.study_mode || 'full-time',
    attendance_type: program?.attendance_type || 'on-campus',
    language_of_instruction: program?.language_of_instruction || 'English',
    total_credits: program?.total_credits || 0,
    application_fee: program?.application_fee || 0,
    tution_info: program?.tution_info || '',
    tuition_fee_local: program?.tuition_fee_local || 0,
    tuition_fee_international: program?.tuition_fee_international || 0,
    tuition_fee_currency: program?.tuition_fee_currency || 'USD',
    tuition_fee_period: program?.tuition_fee_period || 'per_year',
    intake_months: program?.intake_months || [],
    is_featured: program?.is_featured || false,
    is_active: program?.is_active ?? true,
    process_time: program?.process_time || 0,
    gpa_requirement: program?.gpa_requirement || {
      type: 'gpa',
      minScore: 0,
      score: 0,
    },
    work_permit: program?.work_permit || '',
    faqs: program?.faqs || [],
  });

  const { data: uniData } = useGetUniversitiesQuery({
    limit: 100,
    page: 1,
    select: '_id name',
  });
  const universities: TUniversities[] = uniData?.data?.universities || [];
  const [createProgram] = useCreateProgramMutation();

  const { data: catData } = useGetCategoriesQuery({
    tree: false,
    select: '_id name',
  });

  const categories: IFieldCategory[] = catData?.data || [];

  const [admissionRequirements, setAdmissionRequirements] = useState([
    {
      type: 'academic',
      name: "Bachelor's Degree",
      description: 'Minimum GPA 3.0',
      mandatory: true,
    },
  ]);

  const [languageRequirements, setLanguageRequirements] = useState([
    {
      test_type: 'IELTS',
      overall_score: '6.5',
      reading: '6.0',
      writing: '6.0',
      listening: '6.0',
      speaking: '6.0',
    },
  ]);

  const [faqs, setFaqs] = useState<{ question: string; answer: string }[]>(
    program?.faqs || [],
  );

  useEffect(() => {
    if (program) {
      setFormData({
        name: program?.name || '',
        tution_info: program?.tution_info || '',
        concentration: program?.concentration || '',
        average_living_cost: program?.average_living_cost || 0,
        university: program?.university?._id || '',
        degree_type: program?.degree_type || 'certificate',
        category: program?.category?._id || '',
        description: program?.description || '',
        overview: program?.overview || '',
        duration_months: program?.duration_months || 0,
        duration_display: program?.duration_display || '',
        study_mode: program?.study_mode || 'full-time',
        attendance_type: program?.attendance_type || 'on-campus',
        language_of_instruction: program?.language_of_instruction || 'English',
        total_credits: program?.total_credits || 0,
        application_fee: program?.application_fee || 0,
        tuition_fee_local: program?.tuition_fee_local || 0,
        tuition_fee_international: program?.tuition_fee_international || 0,
        tuition_fee_currency: program?.tuition_fee_currency || 'USD',
        tuition_fee_period: program?.tuition_fee_period || 'per_year',
        intake_months: program?.intake_months || [],
        is_featured: program?.is_featured || false,
        is_active: program?.is_active ?? true,
        process_time: program?.process_time || 0,
        gpa_requirement: program?.gpa_requirement || {
          type: 'gpa',
          minScore: 0,
          score: 0,
        },
        work_permit: program?.work_permit || '',
        faqs: program?.faqs || [],
      });
      setAdmissionRequirements(program.admission_requirements);
      setLanguageRequirements(program.language_requirements);
      setFaqs(program.faqs || []);
    }
  }, [program]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      ...formData,
      admissionRequirements,
      languageRequirements,
      faqs,
    };

    try {
      let res = null;
      if (program) {
        res = await updateProgram({ id: program._id, data: payload }).unwrap();
      } else {
        res = await createProgram(payload).unwrap();
      }
      toast.success(res.message);
      router.push('/programs');
    } catch (err: any) {
      toast.error(err?.data?.message);
    }
  };

  const handleInputChange = (field: keyof TCreateProgram, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const addIntakeMonth = (month: number) => {
    if (!formData?.intake_months?.includes(month)) {
      setFormData((prev) => ({
        ...prev,
        intake_months: [...(prev?.intake_months || []), month],
      }));
    }
  };

  const removeIntakeMonth = (month: number) => {
    setFormData((prev) => ({
      ...prev,
      intake_months: prev?.intake_months?.filter((m) => m !== month) || [],
    }));
  };

  const addFaq = () => {
    setFaqs([...faqs, { question: '', answer: '' }]);
  };

  const updateFaq = (
    index: number,
    field: 'question' | 'answer',
    value: string,
  ) => {
    const updatedFaqs = [...faqs];
    updatedFaqs[index][field] = value;
    setFaqs(updatedFaqs);
  };

  const removeFaq = (index: number) => {
    setFaqs(faqs.filter((_, i) => i !== index));
  };

  const months = [
    { value: 1, label: 'January' },
    { value: 2, label: 'February' },
    { value: 3, label: 'March' },
    { value: 4, label: 'April' },
    { value: 5, label: 'May' },
    { value: 6, label: 'June' },
    { value: 7, label: 'July' },
    { value: 8, label: 'August' },
    { value: 9, label: 'September' },
    { value: 10, label: 'October' },
    { value: 11, label: 'November' },
    { value: 12, label: 'December' },
  ];

  return (
    <form onSubmit={handleSubmit}>
      <Tabs defaultValue="basic" className="space-y-4">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="basic">Basic Info</TabsTrigger>
          <TabsTrigger value="academic">Academic Details</TabsTrigger>
          <TabsTrigger value="requirements">Requirements</TabsTrigger>
          <TabsTrigger value="financial">Financial & Status</TabsTrigger>
          <TabsTrigger value="faqs">FAQs</TabsTrigger>
        </TabsList>

        <TabsContent value="basic" className="space-y-4">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Program Information */}
            <Card>
              <CardHeader>
                <CardTitle>Program Information</CardTitle>
                <CardDescription>
                  Basic program details and identification
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Program Name *</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    placeholder="e.g., Master of Business Administration"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="concentration">
                    Concentration/Specialization
                  </Label>
                  <Input
                    id="concentration"
                    value={formData.concentration || ''}
                    onChange={(e) =>
                      handleInputChange('concentration', e.target.value)
                    }
                    placeholder="e.g., Strategic Management, Data Analytics"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="university">University *</Label>
                  <Select
                    value={formData.university}
                    onValueChange={(value) =>
                      handleInputChange('university', value)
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

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="degree_type_id">Degree Type *</Label>
                    <Select
                      value={formData.degree_type}
                      onValueChange={(value) =>
                        handleInputChange('degree_type', value)
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select degree" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="certificate">Certificate</SelectItem>
                        <SelectItem value="diploma">Diploma</SelectItem>
                        <SelectItem value="bachelor">Bachelor's</SelectItem>
                        <SelectItem value="master">Master's</SelectItem>
                        <SelectItem value="phd">PhD</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="field_subcategory_id">
                      Field Category *
                    </Label>
                    <Select
                      value={formData.category}
                      onValueChange={(value) =>
                        handleInputChange('category', value)
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select field" />
                      </SelectTrigger>
                      <SelectContent>
                        {categories?.map((cat) => (
                          <SelectItem key={cat?._id} value={cat?._id}>
                            {cat?.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Application processing time (hours)</Label>
                  <Input
                    value={formData.process_time}
                    type="number"
                    min={0}
                    className="w-full"
                    placeholder="enter application process time for this program"
                    onChange={(e) =>
                      handleInputChange('process_time', e.target.value)
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label>
                    Work permit type (if not available, leave empty)
                  </Label>
                  <Input
                    value={formData.work_permit}
                    type="text"
                    className="w-full"
                    placeholder="Example: PGWP, 'OPT', 'CPT', 'PSW', 'Graduate Work Visa', 'Work Rights'"
                    onChange={(e) =>
                      handleInputChange('work_permit', e.target.value)
                    }
                  />
                </div>
              </CardContent>
            </Card>

            {/* Program Description */}
            <Card>
              <CardHeader>
                <CardTitle>Program Description</CardTitle>
                <CardDescription>
                  Detailed program information for students
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="description">Short Description</Label>
                  <Editor
                    className="max-h-[500px]"
                    content={formData.description || ''}
                    onChange={(value) =>
                      handleInputChange('description', value)
                    }
                    placeholder="Brief program description for listings"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="overview">Detailed Overview</Label>
                  <Editor
                    className="max-h-[500px]"
                    key="overview"
                    content={formData.overview || ''}
                    onChange={(value) => handleInputChange('overview', value)}
                    placeholder="Comprehensive program overview, curriculum highlights, career prospects"
                  />
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="academic" className="space-y-6">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Duration & Study Mode */}
            <Card>
              <CardHeader>
                <CardTitle>Duration & Study Mode</CardTitle>
                <CardDescription>
                  Program duration and delivery format
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="duration_months">Duration (Months) *</Label>
                    <Input
                      id="duration_months"
                      type="number"
                      value={formData.duration_months}
                      onChange={(e) =>
                        handleInputChange(
                          'duration_months',
                          Number.parseInt(e.target.value),
                        )
                      }
                      placeholder="24"
                      min="1"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="duration_display">Display Duration</Label>
                    <Input
                      id="duration_display"
                      value={formData.duration_display || ''}
                      onChange={(e) =>
                        handleInputChange('duration_display', e.target.value)
                      }
                      placeholder="2 years"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="study_mode">Study Mode</Label>
                    <Select
                      value={formData.study_mode}
                      onValueChange={(value) =>
                        handleInputChange('study_mode', value)
                      }
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="full-time">Full-time</SelectItem>
                        <SelectItem value="part-time">Part-time</SelectItem>
                        <SelectItem value="online">Online</SelectItem>
                        <SelectItem value="hybrid">Hybrid</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="attendance_type">Attendance Type</Label>
                    <Select
                      value={formData.attendance_type}
                      onValueChange={(value) =>
                        handleInputChange('attendance_type', value)
                      }
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="on-campus">On-campus</SelectItem>
                        <SelectItem value="online">Online</SelectItem>
                        <SelectItem value="hybrid">Hybrid</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="language_of_instruction">
                      Language of Instruction
                    </Label>
                    <Input
                      id="language_of_instruction"
                      value={formData.language_of_instruction}
                      onChange={(e) =>
                        handleInputChange(
                          'language_of_instruction',
                          e.target.value,
                        )
                      }
                      placeholder="English"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="total_credits">Total Credits</Label>
                    <Input
                      id="total_credits"
                      type="number"
                      value={formData.total_credits || 0}
                      onChange={(e) =>
                        handleInputChange(
                          'total_credits',
                          Number.parseInt(e.target.value),
                        )
                      }
                      placeholder="120"
                      min="0"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Intake Schedule */}
            <Card>
              <CardHeader>
                <CardTitle>Intake Schedule</CardTitle>
                <CardDescription>
                  Available intake months for applications
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Selected Intake Months</Label>
                  <div className="flex flex-wrap gap-2">
                    {formData.intake_months?.map((month) => {
                      const monthLabel = months.find(
                        (m) => m.value === month,
                      )?.label;
                      return (
                        <Badge
                          key={month}
                          variant="secondary"
                          className="flex items-center gap-1"
                        >
                          {monthLabel}
                          <button onClick={() => removeIntakeMonth(month)}>
                            <X className="h-3 w-3 cursor-pointer" />
                          </button>
                        </Badge>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Add Intake Month</Label>
                  <Select onValueChange={(val) => addIntakeMonth(Number(val))}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select month to add" />
                    </SelectTrigger>
                    <SelectContent>
                      {months
                        .filter(
                          (month) =>
                            !formData.intake_months?.includes(month.value),
                        )
                        .map((month) => (
                          <SelectItem
                            key={month.value}
                            value={String(month.value)}
                          >
                            {month.label}
                          </SelectItem>
                        ))}
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="requirements" className="space-y-6">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Admission Requirements */}
            <Card>
              <CardHeader>
                <CardTitle>Admission Requirements</CardTitle>
                <CardDescription>
                  Academic and general admission requirements
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {admissionRequirements.map((req, index) => (
                  <div key={index} className="space-y-3 rounded-lg border p-4">
                    <div className="flex items-start justify-between">
                      <div className="flex-1 space-y-2">
                        <Input
                          placeholder="Requirement name"
                          value={req.name}
                          onChange={(e) => {
                            const updated = [...admissionRequirements];
                            updated[index].name = e.target.value;
                            setAdmissionRequirements(updated);
                          }}
                        />
                        <Textarea
                          placeholder="Requirement description"
                          value={req.description}
                          onChange={(e) => {
                            const updated = [...admissionRequirements];
                            updated[index].description = e.target.value;
                            setAdmissionRequirements(updated);
                          }}
                          rows={2}
                        />
                      </div>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => {
                          setAdmissionRequirements(
                            admissionRequirements.filter((_, i) => i !== index),
                          );
                        }}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setAdmissionRequirements([
                      ...admissionRequirements,
                      {
                        type: 'academic',
                        name: '',
                        description: '',
                        mandatory: true,
                      },
                    ]);
                  }}
                >
                  <Plus className="mr-2 h-4 w-4" />
                  Add Requirement
                </Button>
              </CardContent>
            </Card>

            {/* Language Requirements */}
            <Card>
              <CardHeader>
                <CardTitle>Language Requirements</CardTitle>
                <CardDescription>
                  English proficiency test requirements
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {languageRequirements.map((req, index) => (
                  <div key={index} className="space-y-3 rounded-lg border p-4">
                    <div className="flex items-start justify-between">
                      <div className="flex-1 space-y-3">
                        <Select
                          value={req.test_type}
                          onValueChange={(value) => {
                            const updated = [...languageRequirements];
                            updated[index].test_type = value;
                            setLanguageRequirements(updated);
                          }}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Test type" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="IELTS">IELTS</SelectItem>
                            <SelectItem value="TOEFL">TOEFL</SelectItem>
                            <SelectItem value="PTE">PTE</SelectItem>
                            <SelectItem value="DUOLINGO">Duolingo</SelectItem>
                          </SelectContent>
                        </Select>
                        <div className="grid grid-cols-3 gap-2">
                          <Input
                            placeholder="Overall"
                            value={req.overall_score}
                            onChange={(e) => {
                              const updated = [...languageRequirements];
                              updated[index].overall_score = e.target.value;
                              setLanguageRequirements(updated);
                            }}
                          />
                          <Input
                            placeholder="Reading"
                            value={req.reading}
                            onChange={(e) => {
                              const updated = [...languageRequirements];
                              updated[index].reading = e.target.value;
                              setLanguageRequirements(updated);
                            }}
                          />
                          <Input
                            placeholder="Writing"
                            value={req.writing}
                            onChange={(e) => {
                              const updated = [...languageRequirements];
                              updated[index].writing = e.target.value;
                              setLanguageRequirements(updated);
                            }}
                          />
                        </div>
                      </div>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => {
                          setLanguageRequirements(
                            languageRequirements.filter((_, i) => i !== index),
                          );
                        }}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setLanguageRequirements([
                      ...languageRequirements,
                      {
                        test_type: 'IELTS',
                        overall_score: '',
                        reading: '',
                        writing: '',
                        listening: '',
                        speaking: '',
                      },
                    ]);
                  }}
                >
                  <Plus className="mr-2 h-4 w-4" />
                  Add Language Test
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>CGPA Requirements</CardTitle>
                <CardDescription>
                  Academic and general admission requirements
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Select Type</Label>
                  <Select
                    value={formData.gpa_requirement.type}
                    onValueChange={(val) =>
                      handleInputChange('gpa_requirement', {
                        ...formData.gpa_requirement,
                        type: val,
                      })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue></SelectValue>
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="gpa">GPA</SelectItem>
                      <SelectItem value="cgpa">CGPA</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Total Score</Label>
                  <Input
                    value={formData.gpa_requirement.score}
                    onChange={(e) =>
                      handleInputChange('gpa_requirement', {
                        ...formData.gpa_requirement,
                        score: e.target.value,
                      })
                    }
                    type="number"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Required Score</Label>
                  <Input
                    type="number"
                    max={formData.gpa_requirement.score}
                    value={formData.gpa_requirement.minScore}
                    onChange={(e) =>
                      handleInputChange('gpa_requirement', {
                        ...formData.gpa_requirement,
                        minScore: e.target.value,
                      })
                    }
                  />
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="financial" className="space-y-6">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Financial Information */}
            <Card>
              <CardHeader>
                <CardTitle>Financial Information</CardTitle>
                <CardDescription>
                  Tuition fees and application costs
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="tution_info">Tuition Info</Label>
                  <Editor
                    placeholder="Write some detailed information about tuition fee."
                    content={formData.tution_info}
                    onChange={(value) =>
                      handleInputChange('tution_info', value)
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="application_fee">
                    Average cost of living (per year)
                  </Label>
                  <Input
                    id="application_fee"
                    type="number"
                    value={formData.average_living_cost || 0}
                    onChange={(e) =>
                      handleInputChange(
                        'average_living_cost',
                        Number.parseFloat(e.target.value),
                      )
                    }
                    placeholder="100"
                    min="0"
                    step="1"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="application_fee">Application Fee</Label>
                  <Input
                    id="application_fee"
                    type="number"
                    value={formData.application_fee || 0}
                    onChange={(e) =>
                      handleInputChange(
                        'application_fee',
                        Number.parseFloat(e.target.value),
                      )
                    }
                    placeholder="100"
                    min="0"
                    step="0.01"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="tuition_fee_local">Local Tuition Fee</Label>
                    <Input
                      id="tuition_fee_local"
                      type="number"
                      value={formData.tuition_fee_local || 0}
                      onChange={(e) =>
                        handleInputChange(
                          'tuition_fee_local',
                          Number.parseFloat(e.target.value),
                        )
                      }
                      placeholder="15000"
                      min="0"
                      step="0.01"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="tuition_fee_international">
                      International Tuition Fee
                    </Label>
                    <Input
                      id="tuition_fee_international"
                      type="number"
                      value={formData.tuition_fee_international || 0}
                      onChange={(e) =>
                        handleInputChange(
                          'tuition_fee_international',
                          Number.parseFloat(e.target.value),
                        )
                      }
                      placeholder="25000"
                      min="0"
                      step="0.01"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="tuition_fee_currency">Currency</Label>
                    <Select
                      value={formData.tuition_fee_currency}
                      onValueChange={(value) =>
                        handleInputChange('tuition_fee_currency', value)
                      }
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="USD">USD</SelectItem>
                        <SelectItem value="EUR">EUR</SelectItem>
                        <SelectItem value="GBP">GBP</SelectItem>
                        <SelectItem value="MYR">MYR</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="tuition_fee_period">Fee Period</Label>
                    <Select
                      value={formData.tuition_fee_period}
                      onValueChange={(value) =>
                        handleInputChange('tuition_fee_period', value)
                      }
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="total">Total Program</SelectItem>
                        <SelectItem value="per_year">Per Year</SelectItem>
                        <SelectItem value="per_semester">
                          Per Semester
                        </SelectItem>
                        <SelectItem value="per_month">Per Month</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Status Settings */}
            <Card>
              <CardHeader>
                <CardTitle>Status Settings</CardTitle>
                <CardDescription>
                  Program visibility and feature settings
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between space-x-4">
                  <div className="space-y-1">
                    <Label htmlFor="is_featured">Featured Program</Label>
                    <p className="text-muted-foreground text-sm">
                      Display this program prominently
                    </p>
                  </div>
                  <Switch
                    id="is_featured"
                    checked={formData.is_featured}
                    onCheckedChange={(checked) =>
                      handleInputChange('is_featured', checked)
                    }
                  />
                </div>

                <div className="flex items-center justify-between space-x-4">
                  <div className="space-y-1">
                    <Label htmlFor="is_active">Active Status</Label>
                    <p className="text-muted-foreground text-sm">
                      Make this program visible to students
                    </p>
                  </div>
                  <Switch
                    id="is_active"
                    checked={formData.is_active}
                    onCheckedChange={(checked) =>
                      handleInputChange('is_active', checked)
                    }
                  />
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="faqs" className="space-y-6">
          <div className="grid grid-cols-1 gap-6">
            {/* FAQs */}
            <Card>
              <CardHeader>
                <CardTitle>Frequently Asked Questions</CardTitle>
                <CardDescription>
                  Add frequently asked questions and answers for the program
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {faqs.map((faq, index) => (
                  <div key={index} className="space-y-3 rounded-lg border p-4">
                    <div className="flex items-start justify-between">
                      <div className="flex-1 space-y-2">
                        <Input
                          placeholder="Question"
                          value={faq.question}
                          onChange={(e) =>
                            updateFaq(index, 'question', e.target.value)
                          }
                          required
                        />
                        <Textarea
                          placeholder="Answer"
                          value={faq.answer}
                          onChange={(e) =>
                            updateFaq(index, 'answer', e.target.value)
                          }
                          rows={4}
                          required
                        />
                      </div>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => removeFaq(index)}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
                <Button type="button" variant="outline" onClick={addFaq}>
                  <Plus className="mr-2 h-4 w-4" />
                  Add FAQ
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      {/* Form Actions */}
      <div className="flex justify-end space-x-4">
        <Link href="/programs">
          <Button variant="outline">Cancel</Button>
        </Link>
        <Button type="submit">
          <Save className="mr-2 h-4 w-4" />
          {isEditing ? 'Update Program' : 'Create Program'}
        </Button>
      </div>
    </form>
  );
}

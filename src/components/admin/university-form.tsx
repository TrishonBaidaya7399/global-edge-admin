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
import { Save, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { TUniversities } from '@/types/university';
import { TCountry } from '@/types/country';
import { toast } from 'sonner';
import {
  useAddUniversitiesMutation,
  useUpdateUniversityMutation,
} from '@/store/apis/universityApi';
import { useGetCountriesQuery } from '@/store/apis/countryApi';
import UploadThumbnail from '../global/ThumbnailUpload';

interface UniversityFormProps {
  university?: TUniversities; // Replace with proper type
  isEditing?: boolean;
}

export function UniversityForm({
  university,
  isEditing = false,
}: UniversityFormProps) {
  const [createUni] = useAddUniversitiesMutation();
  const { data: countryData } = useGetCountriesQuery(undefined);
  const [updateUni] = useUpdateUniversityMutation();
  const countries: TCountry[] = countryData?.data?.countries || [];

  const router = useRouter();
  const [formData, setFormData] = useState<Partial<TUniversities>>({
    name: university?.name || '',
    short_name: university?.short_name || '',
    country: university?.country || '',
    city: university?.city || '',
    state_province: university?.state_province || '',
    logo_url: university?.logo_url || '',
    banner_image_url: university?.banner_image_url || '',
    website_url: university?.website_url || '',
    established_year: university?.established_year || '',
    university_type: university?.university_type || 'public',
    accreditation: university?.accreditation || '',
    ranking_national: university?.ranking_national || 0,
    ranking_international: university?.ranking_international || 0,
    total_students: university?.total_students || 0,
    international_students: university?.international_students || 0,
    description: university?.description || '',
    facilities: university?.facilities || '',
    is_featured: university?.is_featured || false,
    is_active: university?.is_active ?? true,
  });

  useEffect(() => {
    if (university) {
      setFormData({
        name: university?.name || '',
        short_name: university?.short_name || '',
        country: university?.country || '',
        city: university?.city || '',
        state_province: university?.state_province || '',
        logo_url: university?.logo_url || '',
        banner_image_url: university?.banner_image_url || '',
        website_url: university?.website_url || '',
        established_year: university?.established_year || '',
        university_type: university?.university_type || 'public',
        accreditation: university?.accreditation || '',
        ranking_national: university?.ranking_national || 0,
        ranking_international: university?.ranking_international || 0,
        total_students: university?.total_students || 0,
        international_students: university?.international_students || 0,
        description: university?.description || '',
        facilities: university?.facilities || '',
        is_featured: university?.is_featured || false,
        is_active: university?.is_active ?? true,
      });
    }
  }, [university]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    let res;
    try {
      if (university) {
        res = await updateUni({ id: university._id, data: formData }).unwrap();
      } else {
        res = await createUni(formData).unwrap();
      }
      if (res.data) {
        console.log(res.data);
        toast.success(res?.message);
        router.push('/universities');
      }
    } catch (err: any) {
      console.log(err);
      toast.error(err?.response?.data?.message);
    }
  };

  const handleInputChange = (
    field: keyof TUniversities,
    value: TUniversities[keyof TUniversities],
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/universities">
          <Button variant="outline" size="sm">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Universities
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Basic Information */}
        <Card>
          <CardHeader>
            <CardTitle>Basic Information</CardTitle>
            <CardDescription>
              Essential university details and identification
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">University Name *</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => handleInputChange('name', e.target.value)}
                placeholder="e.g., University of Technology Malaysia"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="short_name">Short Name *</Label>
              <Input
                id="short_name"
                value={formData.short_name}
                onChange={(e) =>
                  handleInputChange('short_name', e.target.value)
                }
                placeholder="e.g., UTM"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="country">Country *</Label>
                <Select
                  value={formData.country as string}
                  onValueChange={(value) => handleInputChange('country', value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select country" />
                  </SelectTrigger>
                  <SelectContent>
                    {countries?.map((country) => (
                      <SelectItem key={country._id} value={country._id}>
                        {country.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="city">City *</Label>
                <Input
                  id="city"
                  value={formData.city}
                  onChange={(e) => handleInputChange('city', e.target.value)}
                  placeholder="e.g., Johor Bahru"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="state_province">State/Province</Label>
              <Input
                id="state_province"
                value={formData.state_province}
                onChange={(e) =>
                  handleInputChange('state_province', e.target.value)
                }
                placeholder="e.g., Johor"
              />
            </div>
          </CardContent>
        </Card>

        {/* Media & Links */}
        <Card>
          <CardHeader>
            <CardTitle>Media & Links</CardTitle>
            <CardDescription>
              University branding and web presence
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="logo_url">Logo</Label>
              <UploadThumbnail
                ratio="16:6"
                placeholder="Click to upload logo"
                value={formData.logo_url || ''}
                onChange={(val) =>
                  setFormData((prev) => ({ ...prev, logo_url: val }))
                }
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="banner_image_url">Banner Image</Label>
              <UploadThumbnail
                placeholder="Click to upload banner image"
                value={formData.banner_image_url || ''}
                onChange={(val) =>
                  setFormData((prev) => ({ ...prev, banner_image_url: val }))
                }
                ratio="16:9"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="website_url">Website URL</Label>
              <Input
                id="website_url"
                value={formData.website_url}
                onChange={(e) =>
                  handleInputChange('website_url', e.target.value)
                }
                placeholder="https://university.edu"
                type="url"
              />
            </div>
          </CardContent>
        </Card>

        {/* University Details */}
        <Card>
          <CardHeader>
            <CardTitle>University Details</CardTitle>
            <CardDescription>
              Academic and institutional information
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="established_year">Established Year</Label>
                <Input
                  id="established_year"
                  type="number"
                  value={formData.established_year}
                  onChange={(e) =>
                    handleInputChange(
                      'established_year',
                      Number.parseInt(e.target.value),
                    )
                  }
                  placeholder="1984"
                  // min="1800"
                  max={new Date().getFullYear()}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="university_type">University Type</Label>
                <Select
                  value={formData.university_type}
                  onValueChange={(value) =>
                    handleInputChange('university_type', value)
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="public">Public</SelectItem>
                    <SelectItem value="private">Private</SelectItem>
                    <SelectItem value="international">International</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="accreditation">Accreditation</Label>
              <Textarea
                id="accreditation"
                value={formData.accreditation}
                onChange={(e) =>
                  handleInputChange('accreditation', e.target.value)
                }
                placeholder="List accreditation bodies and certifications"
                rows={3}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="ranking_national">National Ranking</Label>
                <Input
                  id="ranking_national"
                  type="number"
                  value={formData.ranking_national}
                  onChange={(e) =>
                    handleInputChange(
                      'ranking_national',
                      Number.parseInt(e.target.value),
                    )
                  }
                  placeholder="5"
                  min="1"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="ranking_international">
                  International Ranking
                </Label>
                <Input
                  id="ranking_international"
                  type="number"
                  value={formData.ranking_international}
                  onChange={(e) =>
                    handleInputChange(
                      'ranking_international',
                      Number.parseInt(e.target.value),
                    )
                  }
                  placeholder="150"
                  min="1"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Student Information */}
        <Card>
          <CardHeader>
            <CardTitle>Student Information</CardTitle>
            <CardDescription>
              Enrollment and student body details
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="total_students">Total Students</Label>
                <Input
                  id="total_students"
                  type="number"
                  value={formData.total_students}
                  onChange={(e) =>
                    handleInputChange(
                      'total_students',
                      Number.parseInt(e.target.value),
                    )
                  }
                  placeholder="25000"
                  min="0"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="international_students">
                  International Students
                </Label>
                <Input
                  id="international_students"
                  type="number"
                  value={formData.international_students}
                  onChange={(e) =>
                    handleInputChange(
                      'international_students',
                      Number.parseInt(e.target.value),
                    )
                  }
                  placeholder="5000"
                  min="0"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                value={formData.description}
                onChange={(e) =>
                  handleInputChange('description', e.target.value)
                }
                placeholder="Brief description of the university, its mission, and key features"
                rows={4}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="facilities">Facilities</Label>
              <Textarea
                id="facilities"
                value={formData.facilities}
                onChange={(e) =>
                  handleInputChange('facilities', e.target.value)
                }
                placeholder="List key facilities: libraries, labs, sports centers, dormitories, etc."
                rows={3}
              />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Status Settings */}
      <Card>
        <CardHeader>
          <CardTitle>Status Settings</CardTitle>
          <CardDescription>
            Control university visibility and features
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between space-x-4">
            <div className="space-y-1">
              <Label htmlFor="is_featured">Featured University</Label>
              <p className="text-muted-foreground text-sm">
                Display this university prominently on the homepage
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

          <div className="mt-4 flex items-center justify-between space-x-4">
            <div className="space-y-1">
              <Label htmlFor="is_active">Active Status</Label>
              <p className="text-muted-foreground text-sm">
                Make this university visible to students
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

      {/* Form Actions */}
      <div className="flex justify-end space-x-4">
        <Link href="/universities">
          <Button variant="outline">Cancel</Button>
        </Link>
        <Button type="submit">
          <Save className="mr-2 h-4 w-4" />
          {isEditing ? 'Update University' : 'Create University'}
        </Button>
      </div>
    </form>
  );
}

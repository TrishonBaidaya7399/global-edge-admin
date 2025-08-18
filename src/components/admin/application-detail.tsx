'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  ArrowLeft,
  User,
  GraduationCap,
  FileText,
  MessageSquare,
  Calendar,
  Save,
  Download,
} from 'lucide-react';

interface ApplicationDetailProps {
  applicationId: string;
}

// Mock data - replace with actual API call
const mockApplication = {
  id: '1',
  application_number: 'APP-2024-001',
  applicant_name: 'John Smith',
  email: 'john.smith@email.com',
  phone: '+1-555-0123',
  country: 'United States',
  program_name: 'Master of Business Administration',
  concentration: 'Strategic Management',
  university_name: 'University of Technology Malaysia',
  status: 'under_review',
  application_date: '2024-01-15',
  review_date: null,
  decision_date: null,
  message:
    'I am very interested in pursuing my MBA at your prestigious university. I have 5 years of experience in business development and believe this program will help me advance my career in strategic management.',
  notes:
    'Strong academic background. Previous work experience aligns well with program requirements.',
  documents: [
    {
      id: '1',
      type: 'transcript',
      name: 'Official Transcript.pdf',
      verified: true,
      upload_date: '2024-01-15',
    },
    {
      id: '2',
      type: 'diploma',
      name: 'Bachelor Degree.pdf',
      verified: true,
      upload_date: '2024-01-15',
    },
    {
      id: '3',
      type: 'passport',
      name: 'Passport Copy.pdf',
      verified: true,
      upload_date: '2024-01-15',
    },
    {
      id: '4',
      type: 'language_test',
      name: 'IELTS Results.pdf',
      verified: false,
      upload_date: '2024-01-16',
    },
    {
      id: '5',
      type: 'personal_statement',
      name: 'Personal Statement.pdf',
      verified: false,
      upload_date: '2024-01-16',
    },
  ],
};

const statusColors = {
  submitted: 'bg-blue-100 text-blue-800',
  under_review: 'bg-yellow-100 text-yellow-800',
  accepted: 'bg-green-100 text-green-800',
  rejected: 'bg-red-100 text-red-800',
  waitlisted: 'bg-purple-100 text-purple-800',
  withdrawn: 'bg-gray-100 text-gray-800',
};

const statusLabels = {
  submitted: 'Submitted',
  under_review: 'Under Review',
  accepted: 'Accepted',
  rejected: 'Rejected',
  waitlisted: 'Waitlisted',
  withdrawn: 'Withdrawn',
};

const documentTypeLabels = {
  transcript: 'Academic Transcript',
  diploma: 'Diploma/Certificate',
  passport: 'Passport Copy',
  language_test: 'Language Test Results',
  recommendation_letter: 'Recommendation Letter',
  personal_statement: 'Personal Statement',
  cv: 'CV/Resume',
  portfolio: 'Portfolio',
  other: 'Other Document',
};

export function ApplicationDetail({ applicationId }: ApplicationDetailProps) {
  const [application] = useState(mockApplication);
  const [status, setStatus] = useState(application.status);
  const [notes, setNotes] = useState(application.notes);

  const handleStatusUpdate = () => {
    // Handle status update - replace with actual API call
    console.log('Updating status to:', status);
    console.log('Notes:', notes);
  };

  const formatDate = (dateString: string | null) => {
    if (!dateString) return '—';
    return new Date(dateString).toLocaleDateString();
  };

  const getStatusBadge = (status: string) => {
    return (
      <Badge className={statusColors[status as keyof typeof statusColors]}>
        {statusLabels[status as keyof typeof statusLabels]}
      </Badge>
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/admin/applications">
          <Button variant="outline" size="sm">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Applications
          </Button>
        </Link>
        <div>
          <h1 className="text-foreground text-3xl font-bold">
            {application.application_number}
          </h1>
          <p className="text-muted-foreground mt-1">Application Details</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Main Content */}
        <div className="lg:col-span-2">
          <Tabs defaultValue="overview" className="space-y-6">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="documents">Documents</TabsTrigger>
              <TabsTrigger value="timeline">Timeline</TabsTrigger>
              <TabsTrigger value="review">Review</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-6">
              {/* Applicant Information */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <User className="h-5 w-5" />
                    Applicant Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label className="text-muted-foreground text-sm font-medium">
                        Full Name
                      </Label>
                      <p className="font-medium">
                        {application.applicant_name}
                      </p>
                    </div>
                    <div>
                      <Label className="text-muted-foreground text-sm font-medium">
                        Email
                      </Label>
                      <p className="font-medium">{application.email}</p>
                    </div>
                    <div>
                      <Label className="text-muted-foreground text-sm font-medium">
                        Phone
                      </Label>
                      <p className="font-medium">{application.phone}</p>
                    </div>
                    <div>
                      <Label className="text-muted-foreground text-sm font-medium">
                        Country
                      </Label>
                      <p className="font-medium">{application.country}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Program Information */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <GraduationCap className="h-5 w-5" />
                    Program Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 gap-4">
                    <div>
                      <Label className="text-muted-foreground text-sm font-medium">
                        Program
                      </Label>
                      <p className="font-medium">{application.program_name}</p>
                      {application.concentration && (
                        <p className="text-muted-foreground text-sm">
                          Concentration: {application.concentration}
                        </p>
                      )}
                    </div>
                    <div>
                      <Label className="text-muted-foreground text-sm font-medium">
                        University
                      </Label>
                      <p className="font-medium">
                        {application.university_name}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Personal Statement */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MessageSquare className="h-5 w-5" />
                    Personal Statement
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm leading-relaxed">
                    {application.message}
                  </p>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="documents" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <FileText className="h-5 w-5" />
                    Submitted Documents
                  </CardTitle>
                  <CardDescription>
                    Review and verify application documents
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {application.documents.map((doc) => (
                      <div
                        key={doc.id}
                        className="flex items-center justify-between rounded-lg border p-4"
                      >
                        <div className="flex items-center gap-3">
                          <FileText className="text-muted-foreground h-5 w-5" />
                          <div>
                            <p className="font-medium">{doc.name}</p>
                            <p className="text-muted-foreground text-sm">
                              {
                                documentTypeLabels[
                                  doc.type as keyof typeof documentTypeLabels
                                ]
                              }{' '}
                              • {formatDate(doc.upload_date)}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge
                            variant={doc.verified ? 'default' : 'secondary'}
                          >
                            {doc.verified ? 'Verified' : 'Pending'}
                          </Badge>
                          <Button variant="outline" size="sm">
                            <Download className="mr-2 h-4 w-4" />
                            Download
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="timeline" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Calendar className="h-5 w-5" />
                    Application Timeline
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <div className="mt-2 h-2 w-2 rounded-full bg-blue-600" />
                      <div>
                        <p className="font-medium">Application Submitted</p>
                        <p className="text-muted-foreground text-sm">
                          {formatDate(application.application_date)}
                        </p>
                      </div>
                    </div>
                    {application.review_date && (
                      <div className="flex items-start gap-3">
                        <div className="mt-2 h-2 w-2 rounded-full bg-yellow-600" />
                        <div>
                          <p className="font-medium">Review Started</p>
                          <p className="text-muted-foreground text-sm">
                            {formatDate(application.review_date)}
                          </p>
                        </div>
                      </div>
                    )}
                    {application.decision_date && (
                      <div className="flex items-start gap-3">
                        <div className="mt-2 h-2 w-2 rounded-full bg-green-600" />
                        <div>
                          <p className="font-medium">Decision Made</p>
                          <p className="text-muted-foreground text-sm">
                            {formatDate(application.decision_date)}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="review" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Application Review</CardTitle>
                  <CardDescription>
                    Update application status and add review notes
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="status">Application Status</Label>
                    <Select value={status} onValueChange={setStatus}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="submitted">Submitted</SelectItem>
                        <SelectItem value="under_review">
                          Under Review
                        </SelectItem>
                        <SelectItem value="accepted">Accepted</SelectItem>
                        <SelectItem value="rejected">Rejected</SelectItem>
                        <SelectItem value="waitlisted">Waitlisted</SelectItem>
                        <SelectItem value="withdrawn">Withdrawn</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="notes">Review Notes</Label>
                    <Textarea
                      id="notes"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Add review notes, feedback, or decision rationale..."
                      rows={6}
                    />
                  </div>

                  <Button onClick={handleStatusUpdate}>
                    <Save className="mr-2 h-4 w-4" />
                    Update Application
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Status Card */}
          <Card>
            <CardHeader>
              <CardTitle>Application Status</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Current Status</span>
                {getStatusBadge(application.status)}
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Application ID</span>
                  <span className="font-medium">
                    {application.application_number}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Submitted</span>
                  <span className="font-medium">
                    {formatDate(application.application_date)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Documents</span>
                  <span className="font-medium">
                    {application.documents.filter((d) => d.verified).length}/
                    {application.documents.length} verified
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button
                variant="outline"
                className="w-full justify-start bg-transparent"
              >
                <FileText className="mr-2 h-4 w-4" />
                Download All Documents
              </Button>
              <Button
                variant="outline"
                className="w-full justify-start bg-transparent"
              >
                <MessageSquare className="mr-2 h-4 w-4" />
                Send Message
              </Button>
              <Button
                variant="outline"
                className="w-full justify-start bg-transparent"
              >
                <Calendar className="mr-2 h-4 w-4" />
                Schedule Interview
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

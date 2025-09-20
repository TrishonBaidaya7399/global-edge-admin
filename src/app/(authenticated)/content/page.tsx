'use client';

import { useState } from 'react';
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
  Save,
  HelpCircle,
} from 'lucide-react';

// Mock data - replace with actual API calls
const mockFAQs = [
  {
    id: '1',
    category: 'Applications',
    question: 'How long does the application process take?',
    answer:
      'The application process typically takes 2-4 weeks from submission to decision, depending on the program and completeness of your application.',
    sort_order: 1,
    is_active: true,
  },
  {
    id: '2',
    category: 'Requirements',
    question: 'What English language tests are accepted?',
    answer:
      'We accept IELTS, TOEFL, PTE Academic, and Duolingo English Test. Minimum scores vary by program.',
    sort_order: 2,
    is_active: true,
  },
  {
    id: '3',
    category: 'Fees',
    question: 'Are there any application fees?',
    answer:
      'Yes, most programs have an application fee ranging from $50-$150 USD. This fee is non-refundable and must be paid during application submission.',
    sort_order: 3,
    is_active: true,
  },
];

const mockContent = [
  {
    id: '1',
    page: 'homepage',
    section: 'hero',
    content_key: 'title',
    content_value: 'Find Your Perfect University Program',
    content_type: 'text',
    language: 'en',
  },
  {
    id: '2',
    page: 'homepage',
    section: 'hero',
    content_key: 'subtitle',
    content_value:
      'Discover thousands of programs from top universities worldwide. Start your academic journey today.',
    content_type: 'text',
    language: 'en',
  },
];

export default function ContentPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [faqs] = useState(mockFAQs);
  const [content] = useState(mockContent);
  const [newFAQ, setNewFAQ] = useState({
    category: '',
    question: '',
    answer: '',
  });

  const filteredFAQs = faqs.filter(
    (faq) =>
      faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
      faq.category.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  const handleAddFAQ = () => {
    // Handle adding new FAQ - replace with actual API call
    console.log('Adding FAQ:', newFAQ);
    setNewFAQ({ category: '', question: '', answer: '' });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-foreground text-3xl font-bold">Content & FAQs</h1>
          <p className="text-muted-foreground mt-2">
            Manage website content and frequently asked questions
          </p>
        </div>
      </div>

      <Tabs defaultValue="faqs" className="space-y-6">
        <TabsList>
          <TabsTrigger value="faqs">FAQs</TabsTrigger>
          <TabsTrigger value="content">Site Content</TabsTrigger>
        </TabsList>

        <TabsContent value="faqs" className="space-y-6">
          {/* Add New FAQ */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Plus className="h-5 w-5" />
                Add New FAQ
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="category">Category</Label>
                  <Input
                    id="category"
                    value={newFAQ.category}
                    onChange={(e) =>
                      setNewFAQ({ ...newFAQ, category: e.target.value })
                    }
                    placeholder="e.g., Applications, Requirements, Fees"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="question">Question</Label>
                  <Input
                    id="question"
                    value={newFAQ.question}
                    onChange={(e) =>
                      setNewFAQ({ ...newFAQ, question: e.target.value })
                    }
                    placeholder="Enter the frequently asked question"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="answer">Answer</Label>
                <Textarea
                  id="answer"
                  value={newFAQ.answer}
                  onChange={(e) =>
                    setNewFAQ({ ...newFAQ, answer: e.target.value })
                  }
                  placeholder="Provide a comprehensive answer to the question"
                  rows={4}
                />
              </div>
              <Button onClick={handleAddFAQ}>
                <Save className="mr-2 h-4 w-4" />
                Add FAQ
              </Button>
            </CardContent>
          </Card>

          {/* FAQ List */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <HelpCircle className="h-5 w-5" />
                FAQ List
              </CardTitle>
              <CardDescription>
                Manage frequently asked questions
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="mb-4 flex items-center space-x-2">
                <div className="relative max-w-sm flex-1">
                  <Search className="text-muted-foreground absolute top-2.5 left-2 h-4 w-4" />
                  <Input
                    placeholder="Search FAQs..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-8"
                  />
                </div>
              </div>

              <div className="space-y-4">
                {filteredFAQs.map((faq) => (
                  <div key={faq.id} className="rounded-lg border p-4">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="mb-2 flex items-center gap-2">
                          <Badge variant="outline">{faq.category}</Badge>
                          <Badge
                            variant={faq.is_active ? 'default' : 'secondary'}
                          >
                            {faq.is_active ? 'Active' : 'Inactive'}
                          </Badge>
                        </div>
                        <h3 className="mb-2 text-lg font-medium">
                          {faq.question}
                        </h3>
                        <p className="text-muted-foreground text-sm leading-relaxed">
                          {faq.answer}
                        </p>
                      </div>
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
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="content" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Site Content Management</CardTitle>
              <CardDescription>
                Manage website content and text elements
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Page</TableHead>
                      <TableHead>Section</TableHead>
                      <TableHead>Content Key</TableHead>
                      <TableHead>Content</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead className="w-[70px]">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {content.map((item) => (
                      <TableRow key={item.id}>
                        <TableCell>
                          <Badge variant="outline">{item.page}</Badge>
                        </TableCell>
                        <TableCell>
                          <Badge variant="secondary">{item.section}</Badge>
                        </TableCell>
                        <TableCell>
                          <code className="bg-muted rounded px-2 py-1 text-sm">
                            {item.content_key}
                          </code>
                        </TableCell>
                        <TableCell>
                          <p className="max-w-md truncate text-sm">
                            {item.content_value}
                          </p>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline">{item.content_type}</Badge>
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

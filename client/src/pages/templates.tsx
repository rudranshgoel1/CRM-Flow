import { Layout } from "@/components/layout";
import { PageHeader } from "@/components/page-header";
import { useTemplates, useCreateTemplate } from "@/hooks/use-templates";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { 
  Tabs, 
  TabsContent, 
  TabsList, 
  TabsTrigger 
} from "@/components/ui/tabs";
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardFooter, 
  CardHeader, 
  CardTitle 
} from "@/components/ui/card";
import { 
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger 
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertTemplateSchema, type InsertTemplate } from "@shared/schema";
import { Plus, Image as ImageIcon, Video, FileText, CheckCircle2, Clock } from "lucide-react";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";

export default function Templates() {
  const { data: templates, isLoading } = useTemplates();
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  return (
    <Layout>
      <div className="p-8 max-w-7xl mx-auto">
        <PageHeader 
          title="Message Templates" 
          description="Create and manage WhatsApp approved message templates."
          actions={
            <CreateTemplateDialog open={isDialogOpen} onOpenChange={setIsDialogOpen} />
          }
        />

        <Tabs defaultValue="all" className="space-y-6">
          <TabsList className="bg-slate-100 p-1 rounded-xl">
            <TabsTrigger value="all" className="rounded-lg">All Templates</TabsTrigger>
            <TabsTrigger value="approved" className="rounded-lg">Approved</TabsTrigger>
            <TabsTrigger value="pending" className="rounded-lg">Pending</TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {isLoading ? (
                <div>Loading...</div>
              ) : (
                templates?.map((template) => (
                  <TemplateCard key={template.id} template={template} />
                ))
              )}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </Layout>
  );
}

function TemplateCard({ template }: { template: any }) {
  return (
    <Card className="hover:shadow-lg transition-shadow border-slate-200">
      <CardHeader className="pb-3">
        <div className="flex justify-between items-start">
          <Badge variant="outline" className="mb-2 uppercase text-[10px] tracking-wider">
            {template.category}
          </Badge>
          <StatusBadge status={template.status} />
        </div>
        <CardTitle className="text-lg">{template.name}</CardTitle>
        <CardDescription>Language: {template.language}</CardDescription>
      </CardHeader>
      <CardContent className="pb-4">
        <div className="bg-slate-50 p-3 rounded-lg text-sm text-slate-600 line-clamp-3">
          {/* This would be the template body content in real app */}
          Hello {"{{1}}"}, welcome to our service. We are excited to have you on board!
        </div>
      </CardContent>
      <CardFooter className="pt-0 flex gap-4 text-xs text-slate-500 border-t border-slate-100 mt-4 py-3">
        <div className="flex items-center gap-1">
          <div className="w-2 h-2 rounded-full bg-green-500" />
          Msg: {template.statsMessages || 0}
        </div>
        <div className="flex items-center gap-1">
          <div className="w-2 h-2 rounded-full bg-blue-500" />
          Click: {template.statsLinks || 0}
        </div>
      </CardFooter>
    </Card>
  );
}

function CreateTemplateDialog({ open, onOpenChange }: { open: boolean, onOpenChange: (open: boolean) => void }) {
  const { mutate, isPending } = useCreateTemplate();
  const form = useForm<InsertTemplate>({
    resolver: zodResolver(insertTemplateSchema),
    defaultValues: {
      name: "",
      category: "Marketing",
      language: "en_US",
      type: "Text",
      status: "Pending"
    }
  });

  const onSubmit = (data: InsertTemplate) => {
    mutate(data, {
      onSuccess: () => {
        onOpenChange(false);
        form.reset();
      }
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogTrigger asChild>
        <Button className="shadow-lg shadow-primary/20 hover:shadow-primary/30">
          <Plus className="w-4 h-4 mr-2" />
          Create Template
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[900px] h-[600px] flex flex-col p-0 overflow-hidden">
        <div className="flex h-full">
          {/* Left: Form */}
          <div className="w-1/2 p-6 border-r border-slate-100 overflow-y-auto">
            <DialogHeader className="mb-6">
              <DialogTitle>New Template</DialogTitle>
            </DialogHeader>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Template Name</FormLabel>
                      <FormControl>
                        <Input placeholder="welcome_message_v1" {...field} />
                      </FormControl>
                      <FormDescription>Use lowercase and underscores only.</FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="category"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Category</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="Marketing">Marketing</SelectItem>
                            <SelectItem value="Utility">Utility</SelectItem>
                            <SelectItem value="Authentication">Authentication</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="language"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Language</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="en_US">English (US)</SelectItem>
                            <SelectItem value="es_ES">Spanish</SelectItem>
                            <SelectItem value="pt_BR">Portuguese</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="type"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Header Type</FormLabel>
                      <div className="flex gap-2">
                        {['Text', 'Image', 'Video'].map((type) => (
                          <div
                            key={type}
                            className={`flex-1 border rounded-lg p-3 cursor-pointer text-center text-sm font-medium transition-colors ${
                              field.value === type 
                                ? 'border-primary bg-primary/5 text-primary' 
                                : 'border-slate-200 hover:bg-slate-50'
                            }`}
                            onClick={() => field.onChange(type)}
                          >
                            {type}
                          </div>
                        ))}
                      </div>
                    </FormItem>
                  )}
                />

                <div className="pt-4">
                  <Button type="submit" className="w-full" disabled={isPending}>
                    {isPending ? "Creating..." : "Submit for Review"}
                  </Button>
                </div>
              </form>
            </Form>
          </div>

          {/* Right: Preview */}
          <div className="w-1/2 bg-[url('https://user-images.githubusercontent.com/15075759/28719144-86dc0f70-73b1-11e7-911d-60d70fcded21.png')] bg-fixed p-8 flex items-center justify-center">
            <div className="w-[320px] bg-white rounded-lg shadow-xl overflow-hidden">
              <div className="bg-[#075e54] h-12 flex items-center px-4">
                <div className="w-8 h-8 rounded-full bg-white/20 mr-3" />
                <div className="h-2 w-20 bg-white/20 rounded" />
              </div>
              <div className="p-4 bg-[#e5ddd5] min-h-[300px]">
                <div className="bg-white p-3 rounded-lg shadow-sm rounded-tl-none max-w-[85%]">
                  <div className="h-4 w-3/4 bg-slate-100 rounded mb-2" />
                  <div className="h-3 w-full bg-slate-50 rounded mb-1" />
                  <div className="h-3 w-5/6 bg-slate-50 rounded" />
                  <div className="mt-2 text-[10px] text-slate-400 text-right">12:05 PM</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function StatusBadge({ status }: { status: string }) {
  const isApproved = status === 'Approved';
  const isPending = status === 'Pending';
  
  return (
    <div className={`flex items-center gap-1 text-xs font-medium ${
      isApproved ? 'text-green-600' : isPending ? 'text-yellow-600' : 'text-red-600'
    }`}>
      {isApproved ? <CheckCircle2 className="w-3 h-3" /> : <Clock className="w-3 h-3" />}
      {status}
    </div>
  );
}

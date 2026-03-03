"use client";

import { useRouter } from "next/navigation";
import { createProject } from "@/app/Services/projects";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const schema = z.object({
  title: z.string().min(3),
  type: z.string().min(3),
  description: z.string().min(10),
  longDescription: z.string().min(10).optional(),
  category: z.enum(["primary", "secondary", "white"]),
  techStack: z.string().optional(),
  liveUrl: z.string().optional(),
  githubUrl: z.string().optional(),
  image: z.any().optional(),
  featured: z.boolean().optional(),
});

type FormValues = z.infer<typeof schema>;

export default function NewProjectPage() {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      category: "primary",
      featured: false,
    },
  });

  const onSubmit = async (data: FormValues) => {
    try {
      const form = new FormData();
      form.append("title", data.title);
      form.append("type", data.type);
      form.append("description", data.description);
      if (data.longDescription)
        form.append("longDescription", data.longDescription);
      form.append("category", data.category);
      if (data.techStack) form.append("techStack", data.techStack);
      if (data.liveUrl) form.append("liveUrl", data.liveUrl);
      if (data.githubUrl) form.append("githubUrl", data.githubUrl);
      if (data.featured !== undefined)
        form.append("featured", String(data.featured));

      // File should always be appended last for better parsing compatibility
      if (data.image?.[0]) {
        form.append("image", data.image[0]);
      }

      await createProject(form);
      toast.success("Project created successfully");
      router.push("/admin/projects");
    } catch (error) {
      toast.error("Failed to create project");
      console.error(error);
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-4">
      <h2 className="text-2xl font-bold mb-6 text-primary">Add New Project</h2>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-4 bg-card p-6 rounded-lg shadow-sm border"
      >
        <div className="space-y-1">
          <label className="text-sm font-medium">Project Title</label>
          <Input {...register("title")} placeholder="e.g. Portfolio Website" />
          {errors.title && (
            <p className="text-destructive text-sm">
              Title must be at least 3 characters
            </p>
          )}
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium">Project Type</label>
          <Input
            {...register("type")}
            placeholder="e.g. Freelance · E-commerce"
          />
          {errors.type && (
            <p className="text-destructive text-sm text-[10px]">Required</p>
          )}
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium">Category Accent</label>
          <select
            {...register("category")}
            className="w-full bg-background border border-input rounded px-3 py-2 text-sm outline-none focus:ring-1 focus:ring-primary"
          >
            <option value="primary">Primary (Magenta)</option>
            <option value="secondary">Secondary (Cyan)</option>
            <option value="white">White/Slate</option>
          </select>
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium">Brief Description</label>
          <Textarea
            {...register("description")}
            placeholder="Describe your project briefly..."
            className="min-h-[80px]"
          />
          {errors.description && (
            <p className="text-destructive text-sm text-[10px]">Min 10 chars</p>
          )}
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium">
            Long Description (for details)
          </label>
          <Textarea
            {...register("longDescription")}
            placeholder="Add more details about the project..."
            className="min-h-[120px]"
          />
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium">
            Tech Stack (comma separated)
          </label>
          <Input
            {...register("techStack")}
            placeholder="React, Next.js, Tailwind CSS"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-sm font-medium">Live URL</label>
            <Input {...register("liveUrl")} placeholder="https://..." />
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium">GitHub URL</label>
            <Input
              {...register("githubUrl")}
              placeholder="https://github.com/..."
            />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium">Project Image</label>
          <input
            type="file"
            {...register("image")}
            className="w-full text-sm text-muted-foreground file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-primary file:text-primary-foreground hover:file:bg-primary/90"
          />
        </div>

        <div className="flex items-center space-x-2">
          <input
            type="checkbox"
            id="featured"
            {...register("featured")}
            className="h-4 w-4 rounded border-gray-300"
          />
          <label
            htmlFor="featured"
            className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
          >
            Feature this project on homepage
          </label>
        </div>

        <div className="flex gap-3 pt-4">
          <Button type="button" variant="outline" onClick={() => router.back()}>
            Cancel
          </Button>
          <Button type="submit" className="flex-1">
            Create Project
          </Button>
        </div>
      </form>
    </div>
  );
}

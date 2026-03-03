"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { getProject, updateProject } from "@/app/Services/projects";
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
  category: z.enum(["primary", "secondary", "white"]).default("primary"),
  techStack: z.string().optional(),
  liveUrl: z.string().optional(),
  githubUrl: z.string().optional(),
  image: z.any().optional(),
  featured: z.boolean().optional(),
});

type FormValues = z.infer<typeof schema>;

export default function EditProjectPage() {
  const router = useRouter();
  const params = useParams();
  const id = params?.id as string;
  const [loaded, setLoaded] = useState(false);
  const [currentImage, setCurrentImage] = useState<string>("");

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
  });

  useEffect(() => {
    if (id) {
      getProject(id)
        .then((res) => {
          const data = res.data;
          setValue("title", data.title || "");
          setValue("type", data.type || "");
          setValue("description", data.description || "");
          setValue("longDescription", data.longDescription || "");
          setValue("category", data.category || "primary");
          setValue(
            "techStack",
            Array.isArray(data.techStack)
              ? data.techStack.join(", ")
              : data.techStack || "",
          );
          setValue("liveUrl", data.liveUrl || "");
          setValue("githubUrl", data.githubUrl || "");
          setValue("featured", data.featured || false);
          setCurrentImage(data.image || "");
          setLoaded(true);
        })
        .catch((err) => {
          toast.error("Failed to load project");
          console.error(err);
        });
    }
  }, [id, setValue]);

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

      if (data.image?.[0]) {
        form.append("image", data.image[0]);
      }

      await updateProject(id, form);
      toast.success("Project updated successfully");
      router.push("/admin/projects");
    } catch (error) {
      toast.error("Failed to update project");
      console.error(error);
    }
  };

  if (!loaded)
    return (
      <div className="flex justify-center p-12">Loading project data...</div>
    );

  return (
    <div className="max-w-2xl mx-auto p-4">
      <h2 className="text-2xl font-bold mb-6 text-primary">Edit Project</h2>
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
          {currentImage && (
            <div className="mb-2">
              <p className="text-xs text-muted-foreground mb-1">
                Current Image:
              </p>
              <img
                src={`${process.env.NEXT_PUBLIC_API_URL}${currentImage}`}
                alt="Current project"
                className="h-20 w-32 object-cover rounded border"
              />
            </div>
          )}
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
            Update Project
          </Button>
        </div>
      </form>
    </div>
  );
}

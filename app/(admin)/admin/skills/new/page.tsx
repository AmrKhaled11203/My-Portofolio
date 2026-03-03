"use client";

import { useRouter } from "next/navigation";
import { createSkill } from "@/app/Services/skills";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const schema = z.object({
  name: z.string().min(2),
  level: z.number().min(1).max(100),
  category: z.string().min(2),
  icon: z.any().optional(),
});

type FormValues = z.infer<typeof schema>;

export default function NewSkillPage() {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: FormValues) => {
    try {
      const form = new FormData();
      form.append("name", data.name);
      form.append("level", String(data.level));
      form.append("category", data.category);
      if (data.icon?.[0]) form.append("icon", data.icon[0]);

      await createSkill(form);
      toast.success("Skill created");
      router.push("/admin/skills");
    } catch (error: any) {
      console.error("Create Skill Error:", error);
      toast.error(error.response?.data?.message || "Failed to create skill");
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-4">
      <h2 className="text-2xl font-bold mb-6 text-primary">
        Add New Expertise
      </h2>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-4 bg-card p-6 rounded-xl border shadow-sm"
      >
        <div className="space-y-1">
          <label className="text-sm font-medium">Skill Name</label>
          <Input {...register("name")} placeholder="e.g. React.js" />
          {errors.name && (
            <p className="text-destructive text-sm font-medium">
              Name is required
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-sm font-medium">
              Efficiency Level (1-100)
            </label>
            <Input
              type="number"
              {...register("level", { valueAsNumber: true })}
              placeholder="85"
            />
            {errors.level && (
              <p className="text-destructive text-sm font-medium">
                Level between 1-100
              </p>
            )}
          </div>

          <div className="space-y-1">
            <label className="text-sm font-medium">Category</label>
            <Input {...register("category")} placeholder="e.g. Frontend" />
            {errors.category && (
              <p className="text-destructive text-sm font-medium">
                Category required
              </p>
            )}
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium">Icon (SVG or PNG)</label>
          <input
            type="file"
            {...register("icon")}
            className="w-full text-sm text-muted-foreground file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-primary file:text-primary-foreground hover:file:bg-primary/90"
          />
        </div>

        <div className="flex gap-3 pt-4">
          <Button type="button" variant="outline" onClick={() => router.back()}>
            Cancel
          </Button>
          <Button type="submit" className="flex-1">
            Create Skill
          </Button>
        </div>
      </form>
    </div>
  );
}

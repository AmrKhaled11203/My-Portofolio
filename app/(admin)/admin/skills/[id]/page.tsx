"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { getSkill, updateSkill } from "@/app/Services/skills";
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

export default function EditSkillPage() {
  const router = useRouter();
  const params = useParams();
  const id = params?.id as string;
  const [loaded, setLoaded] = useState(false);
  const [currentIcon, setCurrentIcon] = useState("");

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
      getSkill(id)
        .then((res) => {
          const data = res.data;
          setValue("name", data.name || "");
          setValue("level", data.level || 0);
          setValue("category", data.category || "");
          setCurrentIcon(data.icon || "");
          setLoaded(true);
        })
        .catch((err) => {
          toast.error("Failed to load skill");
          console.error(err);
        });
    }
  }, [id, setValue]);

  const onSubmit = async (data: FormValues) => {
    try {
      const form = new FormData();
      form.append("name", data.name);
      form.append("level", String(data.level));
      form.append("category", data.category);
      if (data.icon?.[0]) form.append("icon", data.icon[0]);

      await updateSkill(id, form);
      toast.success("Skill updated successfully");
      router.push("/admin/skills");
    } catch (error) {
      toast.error("Failed to update skill");
    }
  };

  if (!loaded)
    return (
      <div className="p-12 text-center text-muted-foreground">
        Loading expertise data...
      </div>
    );

  return (
    <div className="max-w-2xl mx-auto p-4">
      <h2 className="text-2xl font-bold mb-6 text-primary">Edit Expertise</h2>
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
          <label className="text-sm font-medium">Skill Icon</label>
          {currentIcon && (
            <div className="mb-2 flex items-center gap-3 bg-secondary/20 p-2 rounded-lg border">
              <img
                src={`${process.env.NEXT_PUBLIC_API_URL}${currentIcon}`}
                alt="Current icon"
                className="h-10 w-10 object-contain p-1"
              />
              <span className="text-xs text-muted-foreground italic">
                Current icon
              </span>
            </div>
          )}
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
            Update Expertise
          </Button>
        </div>
      </form>
    </div>
  );
}

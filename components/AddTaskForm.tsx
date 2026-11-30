"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { addTodo } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

const taskSchema = z.object({
  title: z.string().trim().min(1, "Please type a task.").max(80, "Keep it under 80 letters."),
  dueDate: z.string().min(1, "Please pick a due date."),
});

export type TaskFormValues = z.infer<typeof taskSchema>;

export default function AddTaskForm() {
  const queryClient = useQueryClient();
  const addTask = useMutation({
    mutationFn: (values: TaskFormValues) => addTodo(values.title, values.dueDate),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["tasks"] }),
  });
  const [open, setOpen] = useState(false);
  const [saveError, setSaveError] = useState("");
  const form = useForm<TaskFormValues>({
    resolver: zodResolver(taskSchema),
    defaultValues: { title: "", dueDate: "" },
  });
  const { errors, isSubmitting } = form.formState;

  async function onSubmit(values: TaskFormValues) {
    setSaveError("");
    try {
      await addTask.mutateAsync(values);
      form.reset();
      setOpen(false);
    } catch {
      setSaveError("Could not save the task. Please try again.");
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={<Button />}>Add task</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add a task</DialogTitle>
        </DialogHeader>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-1">
            <Label htmlFor="title">Task</Label>
            <Input id="title" {...form.register("title")} />
            {errors.title && <p className="text-sm text-red-600">{errors.title.message}</p>}
          </div>
          <div className="space-y-1">
            <Label htmlFor="dueDate">Due date</Label>
            <Input id="dueDate" type="date" {...form.register("dueDate")} />
            {errors.dueDate && <p className="text-sm text-red-600">{errors.dueDate.message}</p>}
          </div>
          {saveError && <p className="text-sm text-red-600">{saveError}</p>}
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Saving..." : "Save"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}

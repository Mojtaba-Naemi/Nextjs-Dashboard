"use client";

import React, { useState } from "react";
import { Form, FormControl, FormField, FormItem, FormMessage } from "./ui/form";
import { Button } from "./ui/button";
import { LoaderCircle } from "lucide-react";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { formatDate, TaskDatePicker } from "./date-picker";
import { useForm } from "react-hook-form";
import z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import axios from "axios";
import { format } from "date-fns";

interface IProps {
  id: string;
  projectName: string;
  status: string;
  priority: string;
  timeSpend: string;
  estimation: string;
  date: Date;
}
export interface TaskProps {
  task: IProps;
}

const formSchema = z.object({
  projectName: z.string().nonempty(),
  status: z.string().nonempty(),
  date: z.string().nonempty(),
  priority: z.string().nonempty(),
  timeSpend: z.string().nonempty(),
  estimation: z.string().nonempty(),
});

export const TaskForm = (props: TaskProps) => {
  const [isLoading, setIsLoading] = useState(false);
  const [value, setValue] = useState(formatDate(new Date("2025-06-01")));
  const router = useRouter();

  const form = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      projectName: props.task?.projectName,
      status: props.task?.status,
      date: format(props.task?.date as Date, "MM/dd/yyyy"),
      priority: props.task?.priority,
      timeSpend: props.task?.timeSpend,
      estimation: props.task?.estimation,
    },
  });

  const onSubmit = async (data: z.infer<typeof formSchema>) => {
    try {
      setIsLoading(true);
      await axios.patch(
        `http://localhost:3000/api/tasks/${(props.task as IProps).id}`,
        {
          ...data,
        }
      );
    } catch (error) {
      throw new Error(`Something went wrong with editing data ${error}`);
    } finally {
      setIsLoading(false);
      router.back();
    }
  };

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="flex flex-col gap-6 w-[600px] items-center justify-center m-auto mt-8 shadow-2xl p-4 rounded-2xl"
      >
        <h3>Editing the Task data</h3>
        <FormField
          control={form.control}
          name="projectName"
          render={({ field }) => (
            <FormItem className="w-full">
              <Label>Project Name</Label>
              <FormControl>
                <Input placeholder="Project name" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="status"
          render={({ field }) => (
            <FormItem className="w-full">
              <Label>Status</Label>
              <FormControl>
                <Input placeholder="status" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="date"
          render={({ field }) => (
            <FormItem className="w-full">
              <FormControl>
                <TaskDatePicker
                  value={value}
                  setValue={setValue}
                  onChange={(e) => {
                    console.log({ e });
                    field.onChange(e);
                    setValue(e);
                  }}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="priority"
          render={({ field }) => (
            <FormItem className="w-full">
              <Label>Priority</Label>
              <FormControl>
                <Input placeholder="priority" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="timeSpend"
          render={({ field }) => (
            <FormItem className="w-full">
              <Label>Time Spend</Label>
              <FormControl>
                <Input placeholder="Time spend" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="estimation"
          render={({ field }) => (
            <FormItem className="w-full">
              <Label>Estimation</Label>
              <FormControl>
                <Input placeholder="Estimation" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" className="cursor-pointer self-end">
          {isLoading ? <LoaderCircle className="animate-spin" /> : "Submit"}
        </Button>
      </form>
    </Form>
  );
};

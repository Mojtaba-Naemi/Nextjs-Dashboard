"use client";

import { Button } from "@/components/ui/button";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  Form,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { updateProject } from "@/lib/http-api";
import { zodResolver } from "@hookform/resolvers/zod";
import { LoaderCircle } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import z from "zod";
import { useRouter } from "next/navigation";

const formSchema = z.object({
  title: z.string().nonempty(),
  count: z.string().nonempty(),
  content: z.string().nonempty(),
});

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const ProjectForm = ({ project }: { project: any }) => {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: project.title,
      count: project.count,
      content: project.content,
    },
  });

  const onSubmit = async (data: z.infer<typeof formSchema>) => {
    try {
      setIsLoading(true);
      await updateProject(project.id, data);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
      router.back();
    }
  };

  return (
    <Form {...form}>
      <div className="space-y-12 grid grid-cols-1">
        <div className="border-b border-gray-900/10 pb-12 flex justify-center items-center w-full">
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="w-[500px] flex flex-col"
          >
            <div className="mt-10 grid gap-x-6 gap-y-8">
              <FormField
                control={form.control}
                name="title"
                render={({ field }) => {
                  return (
                    <FormItem className="mb-6">
                      <FormLabel className="block text-sm/6 font-medium text-gray-900">
                        Title
                      </FormLabel>
                      <FormControl>
                        <Input placeholder="title" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  );
                }}
              />
            </div>
            <FormField
              control={form.control}
              name="count"
              render={({ field }) => {
                return (
                  <FormItem className="mb-6">
                    <FormLabel>Count</FormLabel>
                    <FormControl>
                      <Input placeholder="count" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                );
              }}
            />
            <FormField
              control={form.control}
              name="content"
              render={({ field }) => {
                return (
                  <FormItem className="mb-6">
                    <FormLabel>Content</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Content"
                        {...field}
                        style={{ height: 100 }}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                );
              }}
            />
            <Button type="submit" className="w-[150px] self-end">
              {isLoading ? <LoaderCircle className="animate-spin" /> : "Submit"}
            </Button>
          </form>
        </div>
      </div>
    </Form>
  );
};

export default ProjectForm;

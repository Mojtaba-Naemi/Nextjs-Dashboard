"use client";

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { LoaderCircle, PlusCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import z from "zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { createTask } from "@/lib/http-api";
import { Form, FormControl, FormField, FormItem, FormMessage } from "./ui/form";
import { formatDate, TaskDatePicker } from "./date-picker";

const formSchema = z.object({
  projectName: z.string().nonempty(),
  status: z.string().nonempty(),
  date: z.string(),
  priority: z.string().nonempty(),
  timeSpend: z.string().nonempty(),
  estimation: z.string().nonempty(),
});
const CreateTask = () => {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState(formatDate(new Date("2025-06-01")));
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
  });

  const onSubmit = async (data: z.infer<typeof formSchema>) => {
    try {
      setIsLoading(true);
      await createTask(data);
    } catch (error) {
      throw new Error(`something went wrong ${error}`);
    } finally {
      router.refresh();
      setIsLoading(false);
      setOpen(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="bg-blue-500 hover:bg-blue-900 cursor-pointer">
          <PlusCircle /> Add Task
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[450px]">
        <DialogHeader>
          <DialogTitle>Add A Task</DialogTitle>
        </DialogHeader>
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="flex flex-col gap-6"
          >
            <FormField
              control={form.control}
              name="projectName"
              render={({ field }) => (
                <FormItem>
                  <Label>Project Name</Label>
                  <FormControl>
                    <Input
                      placeholder="Project name"
                      defaultValue=""
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="status"
              render={({ field }) => (
                <FormItem>
                  <Label>Status</Label>
                  <FormControl>
                    <Input placeholder="status" defaultValue="" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="date"
              render={({ field }) => (
                <FormItem>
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
                <FormItem>
                  <Label>Priority</Label>
                  <FormControl>
                    <Input placeholder="priority" defaultValue="" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="timeSpend"
              render={({ field }) => (
                <FormItem>
                  <Label>Time Spend</Label>
                  <FormControl>
                    <Input
                      placeholder="Time spend"
                      {...field}
                      defaultValue=""
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="estimation"
              render={({ field }) => (
                <FormItem>
                  <Label>Estimation</Label>
                  <FormControl>
                    <Input
                      placeholder="Estimation"
                      {...field}
                      defaultValue=""
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <DialogFooter>
              <DialogClose asChild>
                <Button variant="outline" className="cursor-pointer">
                  Cancel
                </Button>
              </DialogClose>
              <Button type="submit" className="cursor-pointer">
                {isLoading ? (
                  <LoaderCircle className="animate-spin" />
                ) : (
                  "Submit"
                )}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
};

export default CreateTask;

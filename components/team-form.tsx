"use client";

import React from "react";
import { DialogFooter } from "@/components/ui/dialog";
import { LoaderCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import z from "zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { createTeam, editTeam } from "@/lib/http-api";
import { Form, FormControl, FormField, FormItem, FormMessage } from "./ui/form";
import { generateUploadDropzone } from "@uploadthing/react";
import type { OurFileRouter } from "@/app/api/uploadthing/core";
import { toast } from "sonner";
import { Team } from "@prisma/client";
import { useDialog } from "@/app/hooks/useDialog";

interface IProps {
  team: Team;
  method: "POST" | "PATCH";
}

const UploadDropzone = generateUploadDropzone<OurFileRouter>();

const formSchema = z.object({
  name: z.string().nonempty(),
  email: z.string().nonempty(),
  officeTime: z.string().nonempty(),
  productive: z.string(),
  realEarning: z.string().nonempty(),
  //imageUrl: z.string().nonempty(),
});

function TeamForm(props: IProps) {
  const router = useRouter();
  const dialogAction = useDialog();
  const [isLoading, setIsLoading] = useState(false);
  const [image, setImage] = useState(props?.team?.imageUrl || "");
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: props?.team?.name,
      email: props?.team?.email,
      officeTime: props?.team?.officeTime,
      productive: props?.team?.productive,
      realEarning: props?.team?.realEarning,
    },
  });

  const onSubmit = async (data: z.infer<typeof formSchema>) => {
    try {
      setIsLoading(true);
      if (props.method === "POST") {
        await createTeam({ ...data, imageUrl: image });
      } else {
        await editTeam(props.team.id, { ...data, imageUrl: image });
      }
    } catch (error) {
      throw new Error(`something went wrong ${error}`);
    } finally {
      router.refresh();
      setTimeout(() => {
        router.back();
        setIsLoading(false);
        dialogAction.setOpen(false);
      }, 500);
    }
  };

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="flex flex-col gap-6"
      >
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <Label>Name</Label>
              <FormControl>
                <Input placeholder="Enter name" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <Label>Email</Label>
              <FormControl>
                <Input placeholder="Enter email" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="officeTime"
          render={({ field }) => (
            <FormItem>
              <Label>Office Time</Label>
              <FormControl>
                <Input placeholder="Enter office Time" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="productive"
          render={({ field }) => (
            <FormItem>
              <Label>Productive</Label>
              <FormControl>
                <Input placeholder="Enter productive" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="realEarning"
          render={({ field }) => (
            <FormItem>
              <Label>Real Earning</Label>
              <FormControl>
                <Input placeholder="Enter real earning" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <UploadDropzone
          endpoint="imageUploader"
          onClientUploadComplete={(res) => {
            setImage(res[0]?.url);
            toast.success("Image has been uploaded successfully");
          }}
          onUploadError={(error: Error) => {
            alert(`ERROR! ${error.message}`);
          }}
        />

        <DialogFooter>
          <Button type="submit" className="cursor-pointer">
            {isLoading ? (
              <LoaderCircle className="animate-spin mb-4" />
            ) : (
              "Submit"
            )}
          </Button>
        </DialogFooter>
      </form>
    </Form>
  );
}

export default TeamForm;

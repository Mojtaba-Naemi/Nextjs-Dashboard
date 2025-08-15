"use client";
import { Trash } from "lucide-react";
import { Button } from "./ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";
import { deleteTeam } from "@/lib/http-api";
import { useRouter } from "next/navigation";

export const DeleteModal = ({ id }: { id: string }) => {
  const router = useRouter();

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Trash className="text-red-500 text-sm hover:text-red-800" />
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px] min-h-40">
        <DialogHeader>
          <DialogTitle>Delete Task</DialogTitle>
          <DialogDescription>
            Are you sure you want to delete this task?
          </DialogDescription>
        </DialogHeader>
        <DialogFooter className="mt-6">
          <DialogClose asChild>
            <Button variant="outline">Cancel</Button>
          </DialogClose>
          <Button
            type="submit"
            onClick={async () => {
              await deleteTeam(id);
              router.refresh();
            }}
          >
            Save changes
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

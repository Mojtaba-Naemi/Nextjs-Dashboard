"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { PlusCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

import { Team } from "@prisma/client";
import TeamForm from "./team-form";
import { useDialog } from "@/app/hooks/useDialog";

interface IProps {
  team: Team;
}

const CreateTeam = (props: IProps) => {
  const dialogAction = useDialog();

  return (
    <Dialog open={dialogAction.open} onOpenChange={dialogAction.setOpen}>
      <DialogTrigger asChild>
        <Button className="bg-blue-500 hover:bg-blue-900 cursor-pointer">
          <PlusCircle /> Add Team
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[450px] h-[700px] overflow-scroll">
        <DialogHeader>
          <DialogTitle>Add A Team</DialogTitle>
        </DialogHeader>
        <TeamForm {...props} method="POST" />
      </DialogContent>
    </Dialog>
  );
};

export default CreateTeam;

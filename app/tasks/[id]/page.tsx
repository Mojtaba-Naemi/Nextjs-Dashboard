import { TaskForm } from "@/components/task-form";
import { prismadb } from "@/lib/db";
import React from "react";

interface TaskProps {
  params: {
    id: string;
  };
}

interface IProps {
  id: string;
  projectName: string;
  status: string;
  priority: string;
  timeSpend: string;
  estimation: string;
  date: Date;
}

const EditTask = async (props: TaskProps) => {
  const { params } = props;

  const task = (await prismadb.task.findUnique({
    where: { id: params.id },
  })) as IProps;

  return <TaskForm task={task} />;
};

export default EditTask;

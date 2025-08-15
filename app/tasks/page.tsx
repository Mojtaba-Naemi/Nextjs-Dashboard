import CreateTask from "@/components/create-task";
import { DataTable } from "@/components/data-table";
import { prismadb } from "@/lib/db";
export const TasksPage = async () => {
  const tasks = await prismadb.task.findMany();

  return (
    <div className="flex flex-col w-full p-6">
      <div className="flex justify-between w-full">
        <h3 className="font-bold text-2xl">Tasks</h3>
        <CreateTask />
      </div>
      <DataTable tasks={tasks} />
    </div>
  );
};

export default TasksPage;

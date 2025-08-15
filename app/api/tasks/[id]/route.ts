import { prismadb } from "@/lib/db";
import { formatISO } from "date-fns";
import { NextResponse } from "next/server";

export async function PATCH(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const body = await req.json();
  const { id } = await context.params;

  try {
    const res = await prismadb.task.update({
      where: { id },
      data: { ...body, date: formatISO(body.date) },
    });
    return NextResponse.json(res);
  } catch (error) {
    throw new Error(`Something went wrong with updatng task ${error}`);
  }
}

// Delete Task
export async function DELETE(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const deleteTask = await prismadb.task.delete({
    where: { id },
  });

  return NextResponse.json(deleteTask);
}

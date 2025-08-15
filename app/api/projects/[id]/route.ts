import { NextResponse } from "next/server";
import { prismadb } from "@/lib/db";

type ContextProps = {
  id: string;
};

interface IProps {
  params: Promise<ContextProps>;
}

export async function GET(req: Request, context: IProps) {
  const { id } = await context.params;
  const findProject = await prismadb.statusCard.findUnique({
    where: { id },
  });
  console.log(findProject);
  return NextResponse.json(findProject);
}

export async function PATCH(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const body = await req.json();
  const { id } = await context.params;
  const updateProject = await prismadb.statusCard.update({
    where: { id },
    ...body,
  });
  return NextResponse.json(updateProject);
}

export async function DELETE(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const deleteProject = await prismadb.statusCard.delete({
    where: { id },
  });

  return NextResponse.json(deleteProject);
}

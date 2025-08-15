import { prismadb } from "@/lib/db";
import { NextResponse } from "next/server";

type ContextProps = {
  id: string;
};

interface IProps {
  params: Promise<ContextProps>;
}

export async function GET(req: Request, context: IProps) {
  const { id } = await context.params;
  const res = await prismadb.team.findUnique({
    where: { id },
  });
  return NextResponse.json(res);
}

export async function PATCH(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const body = await req.json();
  const { id } = await context.params;

  try {
    const res = await prismadb.team.update({
      where: { id: id },
      data: body,
    });
    return NextResponse.json(res);
  } catch (error) {
    throw new Error(`Somethig went wrong ${error}`);
  }
}

export async function DELETE(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const deleteTeam = await prismadb.team.delete({
    where: { id },
  });

  return NextResponse.json(deleteTeam);
}

import { prismadb } from "@/lib/db";
import { formatISO } from "date-fns";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const body = await req.json();

  const res = await prismadb.task.create({
    data: { ...body, date: formatISO(body.date) },
  });

  return NextResponse.json(res);
}

export async function GET() {
  const tasks = await prismadb.task.findMany();
  return NextResponse.json(tasks);
}

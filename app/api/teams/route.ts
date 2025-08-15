import { prismadb } from "@/lib/db";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const body = await req.json();

  const res = await prismadb.team.create({
    data: { ...body },
  });
  return NextResponse.json(res);
}

export async function GET() {
  const data = await prismadb.team.findMany();
  return NextResponse.json(data);
}

import { prismadb } from "@/lib/db";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const data = await req.json();
  try {
    const res = await prismadb.statusCard.create({
      data: {
        ...data,
      },
    });

    return NextResponse.json(res);
  } catch (error) {
    console.error(error);
  }
}

export async function GET() {
  const projects = await prismadb.statusCard.findMany();
  return NextResponse.json(projects);
}

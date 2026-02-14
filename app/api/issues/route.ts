import { NextRequest, NextResponse } from "next/server";
// import { title } from "node:process";
import { z } from "zod";
import prisma from "@/prisma/client";

const createIssueSchemaValidation = z.object({
  title: z.string().min(1).max(255),
  description: z.string().min(1),
});

export async function POST(req: NextRequest) {
  const body = await req.json();
  const validatedIssue = createIssueSchemaValidation.safeParse(body);

  if (!validatedIssue.success)
    return NextResponse.json(validatedIssue.error.errors, { status: 400 });

  const newIssue = await prisma.issue.create({
    data: { title: body.title, description: body.description },
  });
  return NextResponse.json(newIssue, { status: 201 });
}

import { NextRequest, NextResponse } from "next/server";
// import { title } from "node:process";
import prisma from "@/prisma/client";
import { createIssueSchemaValidation } from "../../validationSchemas";
// import { title } from "node:process";

export async function POST(req: NextRequest) {
  const body = await req.json();
  const validatedIssue = createIssueSchemaValidation.safeParse(body);

  if (!validatedIssue.success)
    return NextResponse.json(validatedIssue.error.format(), { status: 400 });

  const newIssue = await prisma.issue.create({
    data: { title: body.title, description: body.description },
  });
  return NextResponse.json(newIssue, { status: 201 });
}

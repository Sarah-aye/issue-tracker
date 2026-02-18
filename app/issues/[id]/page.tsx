import React from "react";
import prisma from "@/prisma/client";
import { notFound } from "next/navigation";

interface props {
  params: Promise<{ id: string }>;
}

const IssueDetailPage = async ({ params }: props) => {
  // params in Next16 returns a promise and must be awaited separately. watch out for coming versions.
  const { id } = await params;

  const issueId = parseInt(id);

  if (isNaN(issueId)) notFound();

  const issue = await prisma.issue.findUnique({
    where: {
      id: issueId,
    },
  });

  if (!issue) notFound();
  return (
    <div>
      <p>{issue.id}</p>
      <p>{issue.title}</p>
      <p>{issue.description}</p>
      <p>{issue.createdAt.toDateString()}</p>
    </div>
  );
};

export default IssueDetailPage;

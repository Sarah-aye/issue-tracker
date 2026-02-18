import React from "react";
import prisma from "@/prisma/client";
import { notFound } from "next/navigation";
import { Card, Heading, Text, Flex } from "@radix-ui/themes";
import StatusIssueBadge from "@/app/components/statusIssueBadge";
import ReactMarkdown from "react-markdown";
import { Suspense } from "react";
import delay from "delay";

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
  await delay(2000);
  return (
    <div>
      <Heading>{issue.title}</Heading>
      <Flex className="space-x-3" my="2">
        <StatusIssueBadge status={issue.status} />
        <Text>{issue.createdAt.toDateString()}</Text>
      </Flex>

      {/* without the suspense wrapper, ReactMarkdown generates a async error */}
      <Card className="prose" mt="4">
        <Suspense>
          <ReactMarkdown>{issue.description}</ReactMarkdown>
        </Suspense>
      </Card>
    </div>
  );
};

export default IssueDetailPage;

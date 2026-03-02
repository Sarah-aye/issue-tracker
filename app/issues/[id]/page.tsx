import StatusIssueBadge from "@/app/components/statusIssueBadge";
import prisma from "@/prisma/client";
import { Box, Button, Card, Flex, Grid, Heading, Text } from "@radix-ui/themes";
import delay from "delay";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import ReactMarkdown from "react-markdown";
import { Pencil2Icon } from "@radix-ui/react-icons";
import Link from "next/link";
import EditIssueButton from "./EditIssueButton";
import IssueDetails from "./IssueDetails";
import DeleteIssueButton from "./deleteIssueButton";
import { getServerSession } from "next-auth";
import authOptions from "@/app/auth/authOptions";
import AsigneeSelect from "./AsigneeSelect";
import { Props } from "recharts/types/shape/Dot";
import { title } from "node:process";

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
  // await delay(2000);

  const session = await getServerSession(authOptions);
  return (
    <Grid columns={{ initial: "1", sm: "5" }} gap="5">
      {/* without the suspense wrapper, ReactMarkdown generates a async error */}
      <Suspense>
        <Box className="md:col-span-4">
          <IssueDetails issue={issue} />
        </Box>
        {session && (
          <Box>
            <Flex direction="column" gap="5">
              <AsigneeSelect issue={issue} />
              <EditIssueButton issueId={issue.id} />
              <DeleteIssueButton issueId={issue.id} />
            </Flex>
          </Box>
        )}
      </Suspense>
    </Grid>
  );
};

export async function generateMetadata({ params }: props) {
  const { id } = await params;

  const issue = await prisma.issue.findUnique({
    where: {
      id: parseInt(id),
    },
  });

  return {
    title: issue?.title,
    description: "description for" + issue!.id,
  };
}

export default IssueDetailPage;

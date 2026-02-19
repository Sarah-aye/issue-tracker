import StatusIssueBadge from "@/app/components/statusIssueBadge";
import prisma from "@/prisma/client";
import { Box, Button, Card, Flex, Grid, Heading, Text } from "@radix-ui/themes";
import delay from "delay";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import ReactMarkdown from "react-markdown";
import { Pencil2Icon } from "@radix-ui/react-icons";
import Link from "next/link";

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
    <Grid columns={{ initial: "1", md: "2" }} gap="5">
      <Suspense>
        <Box>
          <Heading>{issue.title}</Heading>
          <Flex className="space-x-3" my="2">
            <StatusIssueBadge status={issue.status} />
            <Text>{issue.createdAt.toDateString()}</Text>
          </Flex>

          {/* without the suspense wrapper, ReactMarkdown generates a async error */}
          <Card className="prose" mt="4">
            <ReactMarkdown>{issue.description}</ReactMarkdown>
          </Card>
        </Box>
        <Box>
          <Button>
            <Pencil2Icon />
            <Link href={`/issues/${issue.id}/edit`}>Edit Issue</Link>
          </Button>
        </Box>
      </Suspense>
    </Grid>
  );
};

export default IssueDetailPage;

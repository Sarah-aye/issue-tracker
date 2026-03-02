import authOptions from "@/app/auth/authOptions";
import prisma from "@/prisma/client";
import { Box, Flex, Grid } from "@radix-ui/themes";
import { getServerSession } from "next-auth";
import { notFound } from "next/navigation";
import { cache, Suspense } from "react";
import AsigneeSelect from "./AsigneeSelect";
import EditIssueButton from "./EditIssueButton";
import IssueDetails from "./IssueDetails";
import DeleteIssueButton from "./deleteIssueButton";

interface props {
  params: Promise<{ id: string }>;
}

const FetchIssue = cache((IssueId: number) =>
  prisma.issue.findUnique({ where: { id: IssueId } }),
);

const IssueDetailPage = async ({ params }: props) => {
  // params in Next16 returns a promise and must be awaited separately. watch out for coming versions.
  const { id } = await params;

  const issueId = parseInt(id);

  if (isNaN(issueId)) notFound();

  const issue = await FetchIssue(issueId);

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

  const issue = await FetchIssue(parseInt(id));

  return {
    title: issue?.title,
    description: "description for" + issue!.id,
  };
}

export default IssueDetailPage;

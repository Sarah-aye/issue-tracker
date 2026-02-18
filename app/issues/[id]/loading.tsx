import StatusIssueBadge from "@/app/components/statusIssueBadge";
import { Box, Flex, Card } from "@radix-ui/themes";
import { Suspense } from "react";

import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

// to import all missing dependencies = ctrl+.
const IssueDetailLoadingPage = () => {
  return (
    <Box className="max-w-xl">
      <Skeleton />
      <Flex className="space-x-3" my="2">
        <Skeleton width="5rem" />
        <Skeleton width="8rem" />
      </Flex>

      {/* without the suspense wrapper, ReactMarkdown generates a async error */}
      <Card className="prose" mt="4">
        <Suspense>
          <Skeleton count={3} />
        </Suspense>
      </Card>
    </Box>
  );
};

export default IssueDetailLoadingPage;

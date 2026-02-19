import { Skeleton } from "@/app/components";
import { Box } from "@radix-ui/themes";

// need a fix. this file is not being rendered

const NewIssueLoadingPage = () => {
  return (
    <Box className="max-w-xl">
      loading...
      <Skeleton />
      <Skeleton height="20rem" />
    </Box>
  );
};

export default NewIssueLoadingPage;

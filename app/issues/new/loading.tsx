import { Box } from "@radix-ui/themes";
import React from "react";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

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

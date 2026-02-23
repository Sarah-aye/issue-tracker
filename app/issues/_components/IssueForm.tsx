"use client";

import { Button, Spinner, TextField } from "@radix-ui/themes";
// import SimpleMDE from "react-simplemde-editor";
import ErrorMessage from "@/app/components/errorMessage";
import { createIssueSchemaValidation } from "@/app/validationSchemas";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import "easymde/dist/easymde.min.css";
import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { z } from "zod";
import { Issue } from "@prisma/client";

type IssueFormData = z.infer<typeof createIssueSchemaValidation>;

// unless the input is done dynamically and ssr is disabled, the bug is persistent
//   useForm hook cannot be used with SImplemde tag because it does not support the spread operator, hence another hook is imported, the controller hook with it's attributes. and finally handlesubmit is also another function from the same hook
const IssueForm = ({ issue }: { issue?: Issue }) => {
  const SimpleMDE = dynamic(() => import("react-simplemde-editor"), {
    ssr: false,
  });
  const router = useRouter();
  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<IssueFormData>({
    resolver: zodResolver(createIssueSchemaValidation),
  });
  const [error, setError] = useState("");
  const [isSbumitting, setIsSubmitting] = useState(false);

  const onSubmit = handleSubmit(async (data) => {
    try {
      setIsSubmitting(true);
      if (issue) await axios.patch(`/api/issues/${issue.id}`, data);
      else await axios.post("/api/issues", data);

      router.push("/issues");
      router.refresh();
    } catch (error) {
      setIsSubmitting(false);
      // console.error(error);
      setError("Something unexpected happened");
    }
  });

  return (
    <div className="max-w-xl">
      {/* {error && (
        <Callout.Root color="red" className="mb-3">
          <Callout.Text>{error}</Callout.Text>
        </Callout.Root>
      )} */}
      <form className=" space-y-3 " onSubmit={onSubmit}>
        <TextField.Root
          defaultValue={issue?.title}
          placeholder="Title"
          {...register("title")}
        />

        <ErrorMessage>{errors.title?.message}</ErrorMessage>

        <Controller
          defaultValue={issue?.description}
          name="description"
          control={control}
          render={({ field }) => (
            <SimpleMDE placeholder="Description" {...field} />
          )}
        />
        <ErrorMessage>{errors.description?.message}</ErrorMessage>

        <Button type="submit" disabled={isSbumitting}>
          {issue ? "Update Issue" : "Create New Issue"}{" "}
          {isSbumitting && <Spinner />}
        </Button>
      </form>
    </div>
  );
};

export default IssueForm;

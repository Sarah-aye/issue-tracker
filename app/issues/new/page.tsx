"use client";

import { Button, TextField, Callout, Text, Spinner } from "@radix-ui/themes";
// import SimpleMDE from "react-simplemde-editor";
import "easymde/dist/easymde.min.css";
import dynamic from "next/dynamic";
import { useForm, Controller } from "react-hook-form";
import axios from "axios";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { createIssueSchemaValidation } from "@/app/validationSchemas";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import ErrorMessage from "@/app/api/components/errors/errorMessage";

type IssueForm = z.infer<typeof createIssueSchemaValidation>;

// unless the input is done dynamically and ssr is disabled, the bug is persistent
//   useForm hook cannot be used with SImplemde tag because it does not support the spread operator, hence another hook is imported, the controller hook with it's attributes. and finally handlesubmit is also another function from the same hook
const NewIssuePage = () => {
  const SimpleMDE = dynamic(() => import("react-simplemde-editor"), {
    ssr: false,
  });
  const router = useRouter();
  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<IssueForm>({
    resolver: zodResolver(createIssueSchemaValidation),
  });
  const [error, setError] = useState("");
  const [isSbumitting, setIsSubmitting] = useState(false);

  return (
    <div className="max-w-xl">
      {/* {error && (
        <Callout.Root color="red" className="mb-3">
          <Callout.Text>{error}</Callout.Text>
        </Callout.Root>
      )} */}
      <form
        className=" space-y-3 "
        onSubmit={handleSubmit(async (data) => {
          try {
            setIsSubmitting(true);
            await axios.post("/api/issues", data);
            router.push("/issues");
          } catch (error) {
            setIsSubmitting(false);
            // console.error(error);
            setError("Something unexpected happened");
          }
        })}
      >
        <TextField.Root placeholder="Title" {...register("title")} />

        <ErrorMessage>{errors.title?.message}</ErrorMessage>

        <Controller
          name="description"
          control={control}
          render={({ field }) => (
            <SimpleMDE placeholder="Description" {...field} />
          )}
        />
        <ErrorMessage>{errors.description?.message}</ErrorMessage>

        <Button type="submit" disabled={isSbumitting}>
          Create New Issue
          {isSbumitting && <Spinner />}
        </Button>
      </form>
    </div>
  );
};

export default NewIssuePage;

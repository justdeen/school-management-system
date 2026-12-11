
"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import InputField from "../InputField";

const AssignmentForm = ({
  type,
  data,
}: {
  type: "create" | "update";
  data?: any;
}) => {
  const assignmentSchema = z.object({
    id: z.coerce.number().optional(),

    title: z.string().min(1, {
      message: "Assignment title is required!",
    }),

    startDate: z.coerce.date({
      message: "Start date is required!",
    }),

    dueDate: z.coerce.date({
      message: "Due date is required!",
    }),

    lessonId: z.coerce.number({
      message: "Lesson is required!",
    }),
  });

  type Inputs = z.infer<typeof assignmentSchema>;

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Inputs>({
    resolver: zodResolver(assignmentSchema),
    defaultValues: {
      title: data?.title || "",
      startDate: data?.startDate
        ? new Date(data.startDate)
        : undefined,
      dueDate: data?.dueDate
        ? new Date(data.dueDate)
        : undefined,
      lessonId: data?.lessonId || undefined,
    },
  });

  const onSubmit = handleSubmit((formData) => {
    console.log(formData);
  });

  return (
    <form className="flex flex-col gap-8" onSubmit={onSubmit}>
      <h1 className="text-xl font-semibold">
        {type === "create" ? "Create a new assignment" : "Update assignment"}
      </h1>

      {/* Assignment Information */}
      <span className="text-xs text-gray-400 font-medium">
        Assignment Information
      </span>

      <div className="flex justify-between flex-wrap gap-4">
        <InputField
          label="Assignment Title"
          name="title"
          register={register}
          error={errors.title}
        />

        <InputField
          label="Start Date"
          name="startDate"
          type="datetime-local"
          register={register}
          error={errors.startDate}
        />

        <InputField
          label="Due Date"
          name="dueDate"
          type="datetime-local"
          register={register}
          error={errors.dueDate}
        />

        <InputField
          label="Lesson ID"
          name="lessonId"
          type="number"
          register={register}
          error={errors.lessonId}
        />
      </div>

      <button
        type="submit"
        className="bg-blue-400 text-white p-2 rounded-md"
      >
        {type === "create" ? "Create" : "Update"}
      </button>
    </form>
  );
};

export default AssignmentForm;

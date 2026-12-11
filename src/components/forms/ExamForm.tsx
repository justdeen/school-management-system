
"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import InputField from "../InputField";

const ExamForm = ({
  type,
  data,
}: {
  type: "create" | "update";
  data?: any;
}) => {
  const examSchema = z.object({
    id: z.coerce.number().optional(),

    title: z.string().min(1, {
      message: "Title name is required!",
    }),

    startTime: z.coerce.date({
      message: "Start time is required!",
    }),

    endTime: z.coerce.date({
      message: "End time is required!",
    }),

    lessonId: z.coerce.number({
      message: "Lesson is required!",
    }),
  });

  type Inputs = z.infer<typeof examSchema>;

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Inputs>({
    resolver: zodResolver(examSchema),
    defaultValues: {
      title: data?.subject || "",
      startTime: data?.startTime
        ? new Date(data.startTime)
        : undefined,
      endTime: data?.endTime
        ? new Date(data.endTime)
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
        {type === "create" ? "Create a new exam" : "Update exam"}
      </h1>

      {/* Exam Information */}
      <span className="text-xs text-gray-400 font-medium">
        Exam Information
      </span>

      <div className="flex justify-between flex-wrap gap-4">
        <InputField
          label="Exam Title"
          name="title"
          register={register}
          error={errors.title}
        />

        <InputField
          label="Start Time"
          name="startTime"
          type="datetime-local"
          register={register}
          error={errors.startTime}
        />

        <InputField
          label="End Time"
          name="endTime"
          type="datetime-local"
          register={register}
          error={errors.endTime}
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

export default ExamForm;

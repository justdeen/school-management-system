"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import InputField from "../InputField";

const ResultForm = ({
  type,
  data,
}: {
  type: "create" | "update";
  data?: any;
}) => {
  // Zod schema
  const resultSchema = z.object({
    score: z.coerce.number().min(0, {
      message: "Score cannot be negative!",
    }),

    examId: z.coerce.number().optional().or(z.literal("")),

    assignmentId: z.coerce.number().optional().or(z.literal("")),

    studentId: z.string().min(1, {
      message: "Student is required!",
    }),
  });

  type Inputs = z.infer<typeof resultSchema>;

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Inputs>({
    resolver: zodResolver(resultSchema),
    defaultValues: {
      score: data?.score ?? 0,
      examId: data?.examId ?? "",
      assignmentId: data?.assignmentId ?? "",
      studentId: data?.studentId ?? "",
    },
  });

  const onSubmit = handleSubmit((formData) => {
    console.log(formData);
  });

  return (
    <form className="flex flex-col gap-8" onSubmit={onSubmit}>
      <h1 className="text-xl font-semibold">
        {type === "create" ? "Create a new result" : "Update result"}
      </h1>

      <span className="text-xs text-gray-400 font-medium">
        Result Information
      </span>

      <div className="flex justify-between flex-wrap gap-4">
        <InputField
          label="Score"
          name="score"
          type="number"
          register={register}
          error={errors.score}
        />

        <InputField
          label="Exam ID (Optional)"
          name="examId"
          type="number"
          register={register}
          error={errors.examId}
        />

        <InputField
          label="Assignment ID (Optional)"
          name="assignmentId"
          type="number"
          register={register}
          error={errors.assignmentId}
        />

        <InputField
          label="Student ID"
          name="studentId"
          register={register}
          error={errors.studentId}
        />
      </div>

      <button
        type="submit"
        className="bg-blue-500 text-white p-2 rounded-md"
      >
        {type === "create" ? "Create Result" : "Update Result"}
      </button>
    </form>
  );
};

export default ResultForm;
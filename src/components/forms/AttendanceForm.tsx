"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import InputField from "../InputField";

const AttendanceForm = ({
  type,
  data,
}: {
  type: "create" | "update";
  data?: any;
}) => {
  // Zod schema
  const attendanceSchema = z.object({
    date: z.string().min(1, {
      message: "Attendance date is required!",
    }),

    present: z.boolean(),

    studentId: z.string().min(1, {
      message: "Student is required!",
    }),

    lessonId: z.coerce.number().min(1, {
      message: "Lesson is required!",
    }),
  });

  type Inputs = z.input<typeof attendanceSchema>;

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Inputs>({
    resolver: zodResolver(attendanceSchema),
    defaultValues: {
      date: data?.date ? new Date(data.date).toISOString().slice(0, 10) : "",
      present: data?.present ?? true,
      studentId: data?.student ?? "",
      lessonId: data?.lessonId ?? undefined,
    },
  });

  const onSubmit = handleSubmit((formData) => {
    console.log({ ...formData, date: new Date(formData.date) });
  });

  return (
    <form className="flex flex-col gap-8" onSubmit={onSubmit}>
      <h1 className="text-xl font-semibold">
        {type === "create" ? "Record Attendance" : "Update Attendance"}
      </h1>

      <span className="text-xs text-gray-400 font-medium">
        Attendance Information
      </span>

      <div className="flex justify-between flex-wrap gap-4">
        <InputField
          label="Attendance Date"
          name="date"
          type="date"
          register={register}
          error={errors.date}
        />

        <InputField
          label="Student ID"
          name="studentId"
          register={register}
          error={errors.studentId}
        />

        <InputField
          label="Lesson ID"
          name="lessonId"
          type="number"
          register={register}
          error={errors.lessonId}
        />

        <div className="flex flex-col gap-2 w-full md:w-1/4">
          <label className="text-xs text-gray-500">
            Attendance Status
          </label>

          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              {...register("present")}
              className="w-4 h-4"
            />
            Present
          </label>

          {errors.present && (
            <span className="text-xs text-red-400">
              {errors.present.message}
            </span>
          )}
        </div>
      </div>

      <button
        type="submit"
        className="bg-blue-500 text-white p-2 rounded-md"
      >
        {type === "create" ? "Record Attendance" : "Update Attendance"}
      </button>
    </form>
  );
};

export default AttendanceForm;

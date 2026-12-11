
"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import InputField from "../InputField";

const LessonForm = ({
  type,
  data,
}: {
  type: "create" | "update";
  data?: any;
}) => {
  const lessonSchema = z.object({
    name: z.string().min(1, { message: "Lesson name is required!" }),

    day: z.enum(
      [
        "MONDAY",
        "TUESDAY",
        "WEDNESDAY",
        "THURSDAY",
        "FRIDAY",
      ],
      { message: "Day is required!" }
    ),

    startTime: z.coerce.date({
      message: "Start time is required!",
    }),

    endTime: z.coerce.date({
      message: "End time is required!",
    }),

    subjectId: z.coerce
      .number()
      .min(1, { message: "Subject is required!" }),

    classId: z.coerce
      .number()
      .min(1, { message: "Class is required!" }),

    teacherId: z.string().min(1, {
      message: "Teacher is required!",
    }),
  });

  type Inputs = z.infer<typeof lessonSchema>;

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Inputs>({
    resolver: zodResolver(lessonSchema),
    defaultValues: {
      name: data?.subject || "",
      day: data?.day || "MONDAY",
      startTime: data?.startTime
        ? new Date(data.startTime)
        : undefined,
      endTime: data?.endTime
        ? new Date(data.endTime)
        : undefined,
      subjectId: data?.subjectId || undefined,
      classId: data?.classId || undefined,
      teacherId: data?.teacherId || "",
    },
  });

  const onSubmit = handleSubmit((formData) => {
    console.log(formData);
  });

  return (
    <form className="flex flex-col gap-8" onSubmit={onSubmit}>
      <h1 className="text-xl font-semibold">
        {type === "create" ? "Create a new lesson" : "Update lesson"}
      </h1>

      {/* Lesson Information */}
      <span className="text-xs text-gray-400 font-medium">
        Lesson Information
      </span>

      <div className="flex justify-between flex-wrap gap-4">
        <InputField
          label="Lesson Name"
          name="name"
          register={register}
          error={errors.name}
        />

        {/* Day */}
        <div className="flex flex-col gap-2 w-full md:w-1/4">
          <label className="text-xs text-gray-500">
            Day
          </label>

          <select
            className="ring-[1.5px] ring-gray-300 p-2 rounded-md text-sm w-full"
            {...register("day")}
          >
            <option value="MONDAY">Monday</option>
            <option value="TUESDAY">Tuesday</option>
            <option value="WEDNESDAY">Wednesday</option>
            <option value="THURSDAY">Thursday</option>
            <option value="FRIDAY">Friday</option>
          </select>

          {errors.day?.message && (
            <p className="text-xs text-red-400">
              {errors.day.message}
            </p>
          )}
        </div>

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

        {/* Relationships */}
        <InputField
          label="Subject ID"
          name="subjectId"
          type="number"
          register={register}
          error={errors.subjectId}
        />

        <InputField
          label="Class ID"
          name="classId"
          type="number"
          register={register}
          error={errors.classId}
        />

        <InputField
          label="Teacher ID"
          name="teacherId"
          register={register}
          error={errors.teacherId}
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

export default LessonForm;

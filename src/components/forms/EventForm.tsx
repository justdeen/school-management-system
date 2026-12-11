"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import InputField from "../InputField";

const EventForm = ({
  type,
  data,
}: {
  type: "create" | "update";
  data?: any;
}) => {
  // Zod schema
  const eventSchema = z
    .object({
      title: z.string().min(1, {
        message: "Event title is required!",
      }),

      description: z.string().min(1, {
        message: "Event description is required!",
      }),

      startTime: z.coerce.date({
        message: "Start time is required!",
      }),

      endTime: z.coerce.date({
        message: "End time is required!",
      }),

      classId: z.coerce.number().optional().or(z.literal("")),
    })
    .refine((data) => data.endTime > data.startTime, {
      message: "End time must be after start time!",
      path: ["endTime"],
    });

  type Inputs = z.infer<typeof eventSchema>;

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Inputs>({
    resolver: zodResolver(eventSchema),
    defaultValues: {
      title: data?.title || "",
      description: data?.description || "",
      startTime: data?.startTime
        ? new Date(data.startTime)
        : undefined,
      endTime: data?.endTime
        ? new Date(data.endTime)
        : undefined,
      classId: data?.classId ?? "",
    },
  });

  const onSubmit = handleSubmit((formData) => {
    console.log(formData);
  });

  return (
    <form className="flex flex-col gap-8" onSubmit={onSubmit}>
      <h1 className="text-xl font-semibold">
        {type === "create" ? "Create a new event" : "Update event"}
      </h1>

      <span className="text-xs text-gray-400 font-medium">
        Event Information
      </span>

      <div className="flex justify-between flex-wrap gap-4">
        <InputField
          label="Event Title"
          name="title"
          register={register}
          error={errors.title}
        />

        <InputField
          label="Description"
          name="description"
          register={register}
          error={errors.description}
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
          label="Class ID (Optional)"
          name="classId"
          type="number"
          register={register}
          error={errors.classId}
        />
      </div>

      <button
        type="submit"
        className="bg-blue-500 text-white p-2 rounded-md"
      >
        {type === "create" ? "Create Event" : "Update Event"}
      </button>
    </form>
  );
};

export default EventForm;
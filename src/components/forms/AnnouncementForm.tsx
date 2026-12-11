"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import InputField from "../InputField";

const AnnouncementForm = ({
  type,
  data,
}: {
  type: "create" | "update";
  data?: any;
}) => {
  // Zod schema
  const announcementSchema = z.object({
    title: z.string().min(1, {
      message: "Announcement title is required!",
    }),

    description: z.string().min(1, {
      message: "Announcement description is required!",
    }),

    date: z.coerce.date({
      message: "Announcement date is required!",
    }),

    classId: z.coerce.number().optional().or(z.literal("")),
  });

  type Inputs = z.infer<typeof announcementSchema>;

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Inputs>({
    resolver: zodResolver(announcementSchema),
    defaultValues: {
      title: data?.title || "",
      description: data?.description || "",
      date: data?.date ? new Date(data.date) : undefined,
      classId: data?.classId ?? "",
    },
  });

  const onSubmit = handleSubmit((formData) => {
    console.log(formData);
  });

  return (
    <form className="flex flex-col gap-8" onSubmit={onSubmit}>
      <h1 className="text-xl font-semibold">
        {type === "create"
          ? "Create a new announcement"
          : "Update announcement"}
      </h1>

      <span className="text-xs text-gray-400 font-medium">
        Announcement Information
      </span>

      <div className="flex justify-between flex-wrap gap-4">
        <InputField
          label="Announcement Title"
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
          label="Announcement Date"
          name="date"
          type="datetime-local"
          register={register}
          error={errors.date}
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
        {type === "create" ? "Create Announcement" : "Update Announcement"}
      </button>
    </form>
  );
};

export default AnnouncementForm;
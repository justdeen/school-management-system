
"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import InputField from "../InputField";

const ClassForm = ({
  type,
  data,
}: {
  type: "create" | "update";
  data?: any;
}) => {
  const classSchema = z.object({
    id: z.coerce.number().optional(),
    name: z.string().min(1, { message: "Class name is required!" }),
    capacity: z.coerce
      .number()
      .min(1, { message: "Capacity name is required!" }),
    gradeId: z.coerce
      .number()
      .min(1, { message: "Grade name is required!" }),
    supervisorId: z.coerce.string().optional(),
  });

  type Inputs = z.infer<typeof classSchema>;

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Inputs>({
    resolver: zodResolver(classSchema),
    defaultValues: {
      name: data?.name || "",
      capacity: data?.capacity || 1,
      gradeId: data?.gradeId || undefined,
      supervisorId: data?.supervisorId || "",
    },
  });

  const onSubmit = handleSubmit((formData) => {
    console.log(formData);
  });

  return (
    <form className="flex flex-col gap-8" onSubmit={onSubmit}>
      <h1 className="text-xl font-semibold">
        {type === "create" ? "Create a new class" : "Update class"}
      </h1>

      {/* Class Information */}
      <span className="text-xs text-gray-400 font-medium">
        Class Information
      </span>

      <div className="flex justify-between flex-wrap gap-4">
        <InputField
          label="Class Name"
          name="name"
          register={register}
          error={errors.name}
        />

        <InputField
          label="Capacity"
          name="capacity"
          type="number"
          register={register}
          error={errors.capacity}
        />

        <InputField
          label="Grade ID"
          name="gradeId"
          type="number"
          register={register}
          error={errors.gradeId}
        />

        <InputField
          label="Supervisor ID (Optional)"
          name="supervisorId"
          register={register}
          error={errors.supervisorId}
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

export default ClassForm;

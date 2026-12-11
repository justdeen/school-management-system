
"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import InputField from "../InputField";

const SubjectForm = ({
  type,
  data,
}: {
  type: "create" | "update";
  data?: any;
}) => {
  const subjectSchema = z.object({
    id: z.coerce.number().optional(),
    name: z.string().min(1, { message: "Subject name is required!" }),
    teachers: z.array(z.string()).optional(),
  });

  type Inputs = z.infer<typeof subjectSchema>;

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Inputs>({
    resolver: zodResolver(subjectSchema),
    defaultValues: {
      name: data?.name || "",
      teachers: data?.teachers?.map((teacher: any) =>
        typeof teacher === "string" ? teacher : teacher.id
      ) || [],
    },
  });

  const onSubmit = handleSubmit((formData) => {
    console.log(formData);
  });

  return (
    <form className="flex flex-col gap-8" onSubmit={onSubmit}>
      <h1 className="text-xl font-semibold">
        {type === "create" ? "Create a new subject" : "Update subject"}
      </h1>

      {/* Subject Information */}
      <span className="text-xs text-gray-400 font-medium">
        Subject Information
      </span>

      <div className="flex w-full flex-col items-center gap-4">
        <InputField
          label="Subject Name"
          name="name"
          register={register}
          error={errors.name}
          fullWidth
        />

        {/* Teachers */}
          <InputField
            label="Teacher IDs (comma separated)"
            name="teachers"
            register={register}
            error={errors.teachers}
            fullWidth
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

export default SubjectForm;

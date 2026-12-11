type InputFieldProps = {
  label: string;
  type?: string;
  register: any;
  name: string;
  defaultValue?: string;
  error?: any;
  inputProps?: React.InputHTMLAttributes<HTMLInputElement>;
  fullWidth?: boolean;
};

const InputField = ({
  label,
  type = "text",
  register,
  name,
  defaultValue,
  error,
  inputProps,
  fullWidth = false,
}: InputFieldProps) => {
  const errorMessage = Array.isArray(error)
    ? error[0]?.message
    : error?.message;

  return (
    <div className={`flex flex-col gap-2 w-full ${fullWidth ? "" : "md:w-1/4"}`}>
      <label className="text-xs text-gray-500">{label}</label>
      <input
        type={type}
        {...register(name)}
        className="ring-[1.5px] ring-gray-300 p-2 rounded-md text-sm w-full"
        {...inputProps}
        defaultValue={defaultValue}
      />
      {errorMessage && (
        <p className="text-xs text-red-400">{errorMessage.toString()}</p>
      )}
    </div>
  );
};

export default InputField;

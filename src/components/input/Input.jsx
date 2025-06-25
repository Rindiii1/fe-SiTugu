import { Visibility, VisibilityOff } from "@mui/icons-material";
import { useState } from "react";

const StyleFieldInput =
  "w-full py-2.5 text-base placeholder:text-[0.9rem] focus:outline-none";

const FieldInput = ({ children, variant, isError = false }) => {
  return (
    <div
      className={`${variant} flex flex-row items-center rounded-lg w-full bg-white outline outline-1 outline-[#D0D5DD] ${isError
        ? "focus-within:outline-[#ff0c0c] focus-within:shadow-[0_0_0_7px_rgba(255,0,0,0.15)]"
        : "focus-within:outline-[#0087FF] focus-within:shadow-[0_0_0_7px_rgba(74,157,236,0.15)]"
        } transition-all`}
    >
      {children}
    </div>
  );
};

const PasswordInput = ({
  name = "password",
  value,
  onChange,
  onBlur,
  errorMsg = "",
  placeholder = "********",
  text = "Kata Sandi",
}) => {
  const [visible, setVisible] = useState(false);
  const toggleVisibility = () => setVisible((prev) => !prev);

  return (
    <div className="form-control flex flex-col gap-1 w-full">
      <label className="font-bold text-[0.9rem] w-fit" htmlFor={name}>
        {text}
      </label>
      <FieldInput isError={errorMsg !== ""}>
        <input
          id={name}
          name={name}
          type={visible ? "text" : "password"}
          value={value ?? ''}
          onChange={onChange}
          onBlur={onBlur}
          autoComplete={name}
          className={`${StyleFieldInput} pl-5`}
          placeholder={placeholder}
        />
        <span
          onClick={toggleVisibility}
          className="cursor-pointer hover:bg-[#f5f5f5] rounded-full duration-100 p-3"
        >
          {visible ? <Visibility /> : <VisibilityOff />}
        </span>
      </FieldInput>

      <small className="text-red-500 text-[0.8rem] ml-3">{errorMsg}</small>
    </div>
  );
};

const DescriptionInput = ({
  name = "deskripsi",
  value,
  onChange,
  onBlur,
  errorMsg = "",
  placeholder = "",
  text = "Deskripsi",
  autofocus = false,
  disabled = false,
  readonly = false,
}) => {
  return (
    <div className="form-control flex flex-col gap-1 w-full">
      <label className="font-bold text-[0.9rem] w-fit" htmlFor={name}>
        {text}
      </label>
      <FieldInput isError={errorMsg !== ""}>
        <textarea
          id={name}
          name={name}
          value={value ?? ''}
          onChange={onChange}
          onBlur={onBlur}
          autoFocus={autofocus}
          autoComplete={name}
          placeholder={placeholder}
          readOnly={readonly}
          disabled={disabled}
          className={`${readonly || disabled ? "bg-gray-200" : "bg-white"} ${StyleFieldInput} px-5 py-3 resize-none h-28`}
        />
      </FieldInput>
      <small className="text-red-500 text-[0.8rem] ml-3">
        {errorMsg}
      </small>
    </div>
  );
};


const MainInput = ({
  name = "Input",
  value,
  onChange,
  onBlur,
  errorMsg = "",
  placeholder = "",
  text = "Input",
  autofocus = false,
  disabled = false,
  readonly = false,
}) => {
  return (
    <div className="form-control flex flex-col gap-1 w-full">
      <label className="font-bold text-[0.9rem] w-fit" htmlFor={name}>
        {text}
      </label>
      <FieldInput isError={errorMsg !== ""}>
        <input
          id={name}
          name={name}
          value={value ?? ''}
          onChange={onChange}
          onBlur={onBlur}
          autoFocus={autofocus}
          type="text"
          autoComplete={name}
          className={`${readonly || disabled ? "bg-gray-200" : "bg-white"} ${StyleFieldInput} px-5`}
          placeholder={placeholder}
          readOnly={readonly}
          disabled={disabled}
        />
      </FieldInput>
      <small className="text-red-500 text-[0.8rem] ml-3">
        {errorMsg}
      </small>
    </div>
  );
};

const MainInputDate = ({
  name = "tanggal",
  value,
  onChange,
  onBlur,
  errorMsg = "",
  placeholder = "",
  text = "Tanggal",
  autofocus = false,
  disabled = false,
  readonly = false,
}) => {
  return (
    <div className="form-control flex flex-col gap-1 w-full">
      <label className="font-bold text-[0.9rem] w-fit" htmlFor={name}>
        {text}
      </label>
      <FieldInput isError={errorMsg !== ""}>
        <input
          id={name}
          name={name}
          type="date"
          value={value ?? ''}
          onChange={onChange}
          onBlur={onBlur}
          autoFocus={autofocus}
          autoComplete={name}
          className={`${readonly || disabled ? "bg-gray-200" : "bg-white"} ${StyleFieldInput} px-5`}
          placeholder={placeholder}
          readOnly={readonly}
          disabled={disabled}
        />
      </FieldInput>
      <small className="text-red-500 text-[0.8rem] ml-3">
        {errorMsg}
      </small>
    </div>
  );
};



const MainSelect = ({
  name = "Select",
  value,
  onChange,
  onBlur,
  errorMsg = "",
  placeholder = "Pilih opsi",
  text = "Select",
  options = [],
  disabled = false,
  readonly = false,
}) => {
  const isUnselected = value === "";

  return (
    <div className="form-control flex flex-col gap-1 w-full">
      <label className="font-bold text-[0.9rem] w-fit" htmlFor={name}>
        {text}
      </label>
      <FieldInput isError={errorMsg !== ""}>
        <select
          id={name}
          name={name}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          disabled={disabled || readonly}
          className={`${readonly || disabled ? "bg-gray-200" : "bg-white"
            } ${StyleFieldInput} px-5 ${isUnselected ? "text-gray-400" : "text-gray-700"
            }`}
        >
          <option value="">{placeholder}</option>
          {options.map((option) => (
            <option key={option.value} value={option.value} className="text-gray-700">
              {option.label}
            </option>
          ))}
        </select>
      </FieldInput>
      <small className="text-red-500 text-[0.8rem] ml-3">{errorMsg}</small>
    </div>
  );
};

const NumberInput = ({
  name = "nilai",
  value,
  onChange,
  onBlur,
  errorMsg = "",
  placeholder = "Masukkan nilai 1 - 100",
  text = "Nilai",
  autofocus = false,
  disabled = false,
  readonly = false,
}) => {
  const handleChange = (e) => {
    const newValue = e.target.value;
    // Hanya izinkan angka atau kosong
    if (/^\d{0,3}$/.test(newValue)) {
      onChange(e);
    }
  };

  return (
    <div className="form-control flex flex-col gap-1 w-full">
      <label className="font-bold text-[0.9rem] w-fit" htmlFor={name}>
        {text}
      </label>
      <FieldInput isError={errorMsg !== ""}>
        <input
          id={name}
          name={name}
          value={value ?? ""}
          onChange={handleChange}
          onBlur={onBlur}
          autoFocus={autofocus}
          type="text"
          autoComplete="off"
          inputMode="numeric"
          pattern="[0-9]*"
          className={`${
            readonly || disabled ? "bg-gray-200" : "bg-white"
          } ${StyleFieldInput} px-5`}
          placeholder={placeholder}
          readOnly={readonly}
          disabled={disabled}
        />
      </FieldInput>
      <small className="text-red-500 text-[0.8rem] ml-3">
        {errorMsg}
      </small>
    </div>
  );
};


export { MainInput, MainSelect, PasswordInput, MainInputDate, DescriptionInput, NumberInput };

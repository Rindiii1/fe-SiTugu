import { Visibility, VisibilityOff } from "@mui/icons-material";
import { useState } from "react";

// Mengubah StyleFieldInput agar lebih mudah dikustomisasi
const StyleFieldInput =
  "w-full py-2.5 text-base placeholder:text-sm focus:outline-none";

const FieldInput = ({ children, isError = false }) => {
  return (
    <div
      className={`flex flex-row items-center rounded-lg w-full bg-white outline outline-1 outline-[#D0D5DD] ${
        isError
          ? "focus-within:outline-[#ff0c0c] focus-within:shadow-[0_0_0_7px_rgba(255,0,0,0.15)]"
          : "focus-within:outline-[#0087FF] focus-within:shadow-[0_0_0_7px_rgba(74,157,236,0.15)]"
      } transition-all`}
    >
      {children}
    </div>
  );
};

// NON-CONTROLLER
const SearchableSelect = ({ usersData, selectedAnggota, setSelectedAnggota }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [hasTyped, setHasTyped] = useState(false);

  const filteredUsers = usersData
    .filter((u) => u.role === "user")
    .filter(
      (u) =>
        u.nama.toLowerCase().includes(searchTerm.toLowerCase()) ||
        String(u.id).includes(searchTerm)
    )
    .sort((a, b) => a.nama.localeCompare(b.nama));

  const handleSelect = (user) => {
    setSelectedAnggota(user);
    setSearchTerm("");
    setHasTyped(false);
    setIsOpen(false);
  };

  return (
    <div className="relative w-full"> {/* Pastikan kontainer utama memiliki lebar penuh */}
      <input
        type="text"
        className="w-full border border-gray-300 rounded-md px-4 py-2 text-sm focus:ring-2 focus:ring-blue-400 focus:outline-none"
        value={
          hasTyped
            ? searchTerm
            : selectedAnggota
            ? `[${String(selectedAnggota.id).slice(-4)}] - ${selectedAnggota.nama}`
            : ""
        }
        onFocus={() => setIsOpen(true)}
        onChange={(e) => {
          setSearchTerm(e.target.value);
          setHasTyped(true);
          setIsOpen(true);
        }}
        placeholder="Cari anggota..."
      />

      {isOpen && (
        <ul className="absolute z-20 w-full max-h-60 overflow-y-auto bg-white border border-gray-300 rounded-md mt-1 shadow-lg">
          {filteredUsers.length > 0 ? (
            filteredUsers.map((u) => (
              <li
                key={u.id}
                className="px-4 py-2 hover:bg-blue-100 cursor-pointer transition-colors duration-150 ease-in-out"
                onClick={() => handleSelect(u)}
                title={`ID: ${u.id}`}
              >
                [{String(u.id).slice(-4)}] - {u.nama}
              </li>
            ))
          ) : (
            <li className="px-4 py-2 text-gray-500 italic">Tidak ditemukan</li>
          )}
        </ul>
      )}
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
      <label className="font-bold text-sm w-fit" htmlFor={name}>
        {text}
      </label>
      <FieldInput isError={errorMsg !== ""}>
        <input
          id={name}
          name={name}
          type={visible ? "text" : "password"}
          value={value ?? ""}
          onChange={onChange}
          onBlur={onBlur}
          autoComplete={name}
          className={`${StyleFieldInput} pl-5`}
          placeholder={placeholder}
        />
        <span
          onClick={toggleVisibility}
          className="cursor-pointer hover:bg-gray-100 rounded-full duration-100 p-3"
        >
          {visible ? <Visibility /> : <VisibilityOff />}
        </span>
      </FieldInput>
      <small className="text-red-500 text-xs mt-1 ml-3">{errorMsg}</small>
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
      <label className="font-bold text-sm w-fit" htmlFor={name}>
        {text}
      </label>
      <FieldInput isError={errorMsg !== ""}>
        <textarea
          id={name}
          name={name}
          value={value ?? ""}
          onChange={onChange}
          onBlur={onBlur}
          autoFocus={autofocus}
          autoComplete={name}
          placeholder={placeholder}
          readOnly={readonly}
          disabled={disabled}
          className={`${
            readonly || disabled ? "bg-gray-200" : "bg-white"
          } ${StyleFieldInput} px-5 py-3 resize-none h-28`}
        />
      </FieldInput>
      <small className="text-red-500 text-xs mt-1 ml-3">{errorMsg}</small>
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
      <label className="font-bold text-sm w-fit" htmlFor={name}>
        {text}
      </label>
      <FieldInput isError={errorMsg !== ""}>
        <input
          id={name}
          name={name}
          value={value ?? ""}
          onChange={onChange}
          onBlur={onBlur}
          autoFocus={autofocus}
          type="text"
          autoComplete={name}
          className={`${
            readonly || disabled ? "bg-gray-200" : "bg-white"
          } ${StyleFieldInput} px-5`}
          placeholder={placeholder}
          readOnly={readonly}
          disabled={disabled}
        />
      </FieldInput>
      <small className="text-red-500 text-xs mt-1 ml-3">{errorMsg}</small>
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
      <label className="font-bold text-sm w-fit" htmlFor={name}>
        {text}
      </label>
      <FieldInput isError={errorMsg !== ""}>
        <input
          id={name}
          name={name}
          type="date"
          value={value ?? ""}
          onChange={onChange}
          onBlur={onBlur}
          autoFocus={autofocus}
          autoComplete={name}
          className={`${
            readonly || disabled ? "bg-gray-200" : "bg-white"
          } ${StyleFieldInput} px-5`}
          placeholder={placeholder}
          readOnly={readonly}
          disabled={disabled}
        />
      </FieldInput>
      <small className="text-red-500 text-xs mt-1 ml-3">{errorMsg}</small>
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
  text = "Pilih survei", // Perbaikan: Teks label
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
          // Tambahkan kelas Tailwind CSS yang memastikan responsivitas
          className={`
            w-full py-2.5 px-5 text-base rounded-lg
            focus:outline-none focus:ring-2 focus:ring-blue-500
            transition-colors duration-200 ease-in-out
            ${readonly || disabled ? "bg-gray-200" : "bg-white"}
            ${isUnselected ? "text-gray-400" : "text-gray-700"}
            ${errorMsg ? "border-red-500" : "border-gray-300"}
          `}
        >
          <option value="" disabled>
            {placeholder}
          </option>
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
    if (/^\d{0,3}$/.test(newValue)) {
      onChange(e);
    }
  };

  return (
    <div className="form-control flex flex-col gap-1 w-full">
      <label className="font-bold text-sm w-fit" htmlFor={name}>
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
      <small className="text-red-500 text-xs mt-1 ml-3">{errorMsg}</small>
    </div>
  );
};

export {
  MainInput,
  MainSelect,
  PasswordInput,
  MainInputDate,
  DescriptionInput,
  NumberInput,
  SearchableSelect,
};
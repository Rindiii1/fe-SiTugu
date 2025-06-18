import { useState, useRef, useEffect } from "react";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";

export const DropDown = ({
  label = "Filter",
  items = [],
  onSelect = () => { },
}) => {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative inline-block text-left" ref={dropdownRef}>
      <button
        className="inline-flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 active:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-800 text-base rounded-md border border-gray-300 shadow-sm transition duration-150"
        onClick={() => setOpen((prev) => !prev)}
      >
        {label}
        <KeyboardArrowDownIcon fontSize="small" />
      </button>

      {open && (
        <div className="absolute right-10 z-[900] mt-2 w-44 origin-top-right rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 animate-fade-in-up">
          <div className="py-1">
            {items.map((item, idx) => (
              <button
                key={idx}
                onClick={() => {
                  onSelect(item);
                  setOpen(false);
                }}
                className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition"
              >
                {item
                  .replace(/_/g, ' ')
                  .replace(/([A-Z])/g, ' $1')
                  .replace(/\s+/g, ' ')
                  .trim()
                  .replace(/^./, str => str.toUpperCase())}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

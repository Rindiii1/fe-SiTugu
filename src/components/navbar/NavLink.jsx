import { Link } from "react-router";

export const NavLink = ({
  children,
  text,
  variant,
  hrefTo,
  isActive = false,
  isDanger = false,
}) => {
  return (
    <Link
      to={hrefTo}
      className={`
        ${variant}
        ${isDanger ? "hover:bg-[rgba(184,51,51,0.5)]" : ""}
        ${isActive ? "bg-[#2F363E] border-primary hover:bg-[#4c555f]" : "border-transparent"}
        hover:bg-[#2F363E]
        duration-75
        rounded-md
        px-1.5
        py-2
        border-l-2
        flex
        flex-row
        gap-3
        text-white
        text-base`}
    >
      {children}
      <p>{text}</p>
    </Link>
  );
};

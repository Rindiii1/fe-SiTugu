export const LastActivityBox = ({ title, desc, date, color, icon }) => {
  return (
    <div className="px-5 py-4 flex flex-row gap-4 duration-100 hover:bg-[#ececec]">
      <div
        className="w-fit h-fit rounded-full p-2.5"
        style={{ backgroundColor: `${color}26` }} // 26 = 15% opacity in hex
      >
        {icon}
      </div>
      <div>
        <h3 className="text-sm font-semibold capitalize">
          {title}
        </h3>
        <h4 className="text-sm">{desc}</h4>
        <small className="font-light text-xs">{date}</small>
      </div>
    </div>
  );
};

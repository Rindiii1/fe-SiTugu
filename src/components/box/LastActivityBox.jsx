import { DescriptionOutlined, PeopleOutline, Person2Outlined, SummarizeOutlined,  } from "@mui/icons-material";

export const LastActivityBox = ({ title, desc, date, color = '#333', type }) => {
  const iconMap = {
    profil: <Person2Outlined sx={{ color: color }} />,
    survei: <DescriptionOutlined sx={{ color: color }} />,
    anggota: <PeopleOutline sx={{ color: color }} />,
    data: <SummarizeOutlined sx={{ color: color }} />,
  };

  const icon = iconMap[type] || null;

  return (
    <div className="px-5 py-4 flex flex-row gap-4 duration-100 hover:bg-[#ececec]">
      <div
        className="w-fit h-fit rounded-full p-2.5"
        style={{ backgroundColor: `${color}26` }} // 15% opacity background
      >
        {icon}
      </div>
      <div>
        <h3 className="text-sm font-semibold capitalize">{title}</h3>
        <h4 className="text-sm">{desc}</h4>
        <small className="font-light text-xs">{date}</small>
      </div>
    </div>
  );
};
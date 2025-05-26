import { Helmet } from "react-helmet-async";
import { Navbar } from "../components/navbar/Navbar";

const AppLayout = ({ children, title = "App", page = "Home" }) => {
  return (
    <div className="flex flex-row">
      <Helmet>
        <title>{title} | Performa 360</title>
      </Helmet>
      <Navbar />
      <main>{children}</main>
    </div>
  );
};

export default AppLayout;

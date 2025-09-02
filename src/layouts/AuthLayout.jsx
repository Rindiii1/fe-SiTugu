import { Helmet } from "react-helmet-async";

const AuthLayout = ({ children, title = "Auth" }) => {
  return (
    <>
      <Helmet>
        <title>{title} | SiTuguMuda </title>
      </Helmet>
      <div className="flex justify-center items-center min-h-screen flex-col">{children}</div>
    </>
  );
};

export default AuthLayout;

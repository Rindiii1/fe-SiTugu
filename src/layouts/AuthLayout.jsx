import { Helmet } from "react-helmet-async";

const AuthLayout = ({ children, title = "Auth" }) => {
  return (
    <>
      <Helmet>
        <title>{title} | Performa 360</title>
      </Helmet>
      <div className="flex justify-center items-center min-h-screen flex-col">{children}</div>
    </>
  );
};

export default AuthLayout;

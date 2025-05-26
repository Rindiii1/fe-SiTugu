import { useForm } from "react-hook-form";
import { MainInput, PasswordInput } from "../../components/input/Input";
import AuthLayout from "../../layouts/AuthLayout";
import { useContext } from "react";
import { AuthContext } from "../../context/AuthContext";
import { getToken, isTokenExpired, saveToken } from "../../utils/TokenJWT";
import { useNavigate } from "react-router";
import { CONFIG } from "../../config/main.config";

const LoginPage = () => {
  const { register, handleSubmit } = useForm();
  
  const { setIsLoggedIn, setUser } = useContext(AuthContext);

  const navigate = useNavigate();

  const onFormSubmit = async (dataForm) => {
    try {
      const response = await fetch("https://performa360-backend.vercel.app/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email: dataForm.email, password: dataForm.password }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Login gagal");
      }

      const dataLogin = await response.json(); // user: nama, email, role

      setUser({
        name: dataLogin.user.nama,
        email: dataLogin.user.email,
      })
      localStorage.setItem(CONFIG.DATA_USER, JSON.stringify({
        name: dataLogin.user.nama,
        email: dataLogin.user.email,
      }));

      setIsLoggedIn(true);
      localStorage.setItem(CONFIG.TOKEN_KEY, dataLogin.token);
      navigate("/");

      return dataLogin;
    } catch (error) {
      console.error("Terjadi kesalahan saat login:", error.message);
      throw error;
    }
  };

  return (
    <AuthLayout>
      <div className="flex flex-col shadow-sm w-[95%] sm:max-w-[80%] md:max-w-[60%] lg:max-w-[50%] items-center bg-[#fff] px-10 py-10 my-[3rem] rounded-[16px]">
        <div className="w-full">
          <h2 className="text-xl">Welcome to</h2>
          <h1 className="text-3xl font-[800] text-primary">Performa 360</h1>
        </div>

        <form
          className="w-full flex flex-col gap-4"
          onSubmit={handleSubmit(onFormSubmit)}
        >
          <MainInput
            name="email"
            text="Masukkan Email"
            placeholder="email@example.com"
            hook_form={register('email')}

          />
          <PasswordInput hook_form={register('password')} name="password" text="Masukkan Kata Sandi" />
          <button type="submit">Login</button>
        </form>
      </div>
    </AuthLayout>
  );
};

export default LoginPage;

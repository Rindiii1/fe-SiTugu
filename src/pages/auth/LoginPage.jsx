import { MainInput, PasswordInput } from "../../components/input/Input";
import AuthLayout from "../../layouts/AuthLayout";

const LoginPage = () => {
  return (
    <AuthLayout>
      <div className="flex flex-col shadow-sm w-[95%] sm:max-w-[80%] md:max-w-[60%] lg:max-w-[50%] items-center bg-[#fff] px-10 py-10 my-[3rem] rounded-[16px]">
        <div className="w-full">
          <h2 className="text-xl">Welcome to</h2>
          <h1 className="text-3xl font-[800] text-primary">Performa 360</h1>
        </div>

        <form className="w-full flex flex-col gap-4" action="">
          <MainInput name="email" text="Masukkan Email" placeholder="example@ex.com" />
          <PasswordInput name="password" text="Masukkan Kata Sandi" />
        </form>
      </div>
    </AuthLayout>
  );
};

export default LoginPage;

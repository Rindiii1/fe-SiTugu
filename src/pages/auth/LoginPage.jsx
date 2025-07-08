import { Controller, useForm } from "react-hook-form";
import { MainInput, PasswordInput } from "../../components/input/Input";
import AuthLayout from "../../layouts/AuthLayout";
import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../context/AuthContext";
import { getToken, isTokenExpired, saveToken } from "../../utils/TokenJWT";
import { Link, useNavigate } from "react-router";
import { CONFIG } from "../../config/main.config";
import { LoginUser } from "../../api/auth/AuthUser";
import { Button } from "../../components/buttons/Button";
import CheckBox from "../../components/checkbox/CheckBox";
import Swal from "sweetalert2";
import { toast } from "react-toastify";
import { jwtDecode } from "jwt-decode";

const LoginPage = () => {
  const {
    handleSubmit,
    control,
    formState: { errors },
    setValue
  } = useForm();

  const { setIsLoggedIn, setUser } = useContext(AuthContext);
  const [isLoading, setIsLoading] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const rememberedUserString = localStorage.getItem(CONFIG.REMEMBER_ME);

    if (!rememberedUserString || rememberedUserString === "[]") return;

    try {
      const rememberedUser = JSON.parse(rememberedUserString);

      const rememberedEmail = rememberedUser?.email || "";
      const rememberedPassword = rememberedUser?.password || "";

      if (rememberedEmail || rememberedPassword) {
        setValue("email", rememberedEmail);
        setValue("password", rememberedPassword);
        setRememberMe(true);
      }
    } catch (error) {
      console.warn("Gagal memuat data remember me:", error);
      localStorage.removeItem(CONFIG.REMEMBER_ME);
    }
  }, [setValue]);

  const onFormSubmit = async (dataForm) => {
    setIsLoading(true);

    const slowNetworkToastTimeout = setTimeout(() => {
      toast.warning('Koneksi lambat atau server tidak merespon. Mohon tunggu atau coba lagi nanti.', {
        autoClose: 10000,
        position: 'bottom-right',
      });
      console.error("Slow Network");
    }, 30000);

    try {
      const dataLogin = await LoginUser({
        email: dataForm.email,
        password: dataForm.password,
      });

      const decodedToken = jwtDecode(dataLogin.accessToken);
      const userId = decodedToken.id;

      setUser({
        id: userId || "",
        name: dataLogin.user.nama,
        email: dataLogin.user.email,
        role: dataLogin.user.role,
      });

      localStorage.setItem(CONFIG.DATA_USER, JSON.stringify({
        id: userId || "",
        name: dataLogin.user.nama,
        email: dataLogin.user.email,
        role: dataLogin.user.role,
      }));

      setIsLoggedIn(true);
      localStorage.setItem(CONFIG.TOKEN_KEY, dataLogin.accessToken);
      localStorage.setItem(CONFIG.REFRESH_TOKEN_KEY, dataLogin.refreshToken);

      await Swal.fire({
        icon: 'success',
        title: 'Berhasil Masuk',
        text: `Selamat datang, ${dataLogin.user.nama}!`,
        timer: 800,
        showConfirmButton: false,
      });

      // Check if password is same to default
      if (String(dataForm.password) === String(userId)) {
        localStorage.setItem(CONFIG.NOTIF_PASSWORD, "true");
        toast.info(
          "Ganti password default Anda.\nPassword default terlalu panjang. Ubah di tab Profil.",
          {
            type: "info",
            isLoading: false,
            autoClose: 8000,
            position: "bottom-right",
            draggable: true,
            closeOnClick: true,
          }
        );
      } else {
        localStorage.removeItem(CONFIG.NOTIF_PASSWORD);
      }


      if (rememberMe) {
        localStorage.setItem(CONFIG.REMEMBER_ME, JSON.stringify({ email: dataForm.email, password: dataForm.password }))
      } else {
        localStorage.removeItem(CONFIG.REMEMBER_ME);
      }

      if (dataLogin.user.role === 'admin') {
        navigate('/admin');
      } else if (dataLogin.user.role === 'user') {
        navigate('/dashboard');
      } else {
        navigate('/');
      }

      return dataLogin;
    } catch (error) {
      console.error("Terjadi kesalahan saat login:", error.message);

      let errorMessage = 'Terjadi kesalahan saat proses login.';

      if (error.message.toLowerCase().includes('email') || error.message.toLowerCase().includes('password')) {
        errorMessage = 'Email atau password yang dimasukkan salah. Silakan coba kembali.';
      }

      Swal.fire({
        icon: 'error',
        title: 'Login Gagal',
        timer: 1500,
        text: errorMessage,
      });

      throw error;
    } finally {
      clearTimeout(slowNetworkToastTimeout);
      setIsLoading(false);
    }
  };


  return (
    <AuthLayout title="Masuk">
      <div className="flex flex-col md:flex-row w-full h-full md:h-screen gap-6">
        <aside className="flex-1 p-6 md:px-12 py-10 lg:py-8 md:py-12 justify-center flex hide-scrollbar overflow-y-auto flex-col gap-6">
          <Link to={"/"}>
            <img className="w-64" src="/logos/bps_logo/logo bps kota semarang hitam.png" alt="BPS Kota Semarang Logo" />
          </Link>
          <div className="flex flex-col gap-1">
            <h1 className="text-4xl font-black">Selamat Datang Kembali</h1>
            <h4>Masuk aplikasi <b>Performa 360</b> dengan akun anda yang sudah terdaftar pada BPS.</h4>
          </div>
          <form
            className="w-full md:w-10/12 flex flex-col gap-4"
            onSubmit={handleSubmit(onFormSubmit)}
            method="POST"
          >
            <Controller
              name="email"
              control={control}
              rules={{
                required: 'Email wajib diisi',
                pattern: {
                  value: /^[^@]+@.+$/,
                  message: 'Format email tidak valid',
                },
              }}
              render={({ field }) => (
                <MainInput
                  {...field}
                  text="Masukkan Email"
                  placeholder="email@example.com"
                  errorMsg={errors.email?.message || ''}
                />
              )}
            />

            <Controller
              name="password"
              control={control}
              rules={{
                required: 'Kata sandi wajib diisi',
              }}
              render={({ field }) => (
                <PasswordInput
                  {...field}
                  text="Masukkan Kata Sandi"
                  placeholder="********"
                  errorMsg={errors.password?.message || ''}
                />
              )}
            />
            <div className="flex flex-row">
              <div className="flex-1 flex flex-row gap-2">
                <CheckBox checked={rememberMe} onchange={() => setRememberMe(!rememberMe)} />
                <p>Ingat saya</p>
              </div>
              {/* <Link className="
              text-blue-600
              hover:text-blue-800
                hover:underline
              active:text-blue-800
                focus:outline
                focus:outline-2
              focus:outline-blue-500
              "
                to={"/forgot"}
              >
                Lupa kata sandi?
              </Link> */}
            </div>
            <div className="flex">
              <Button isLoading={isLoading} variant={"px-5 py-2"} name={"submit"} type="submit" text="Masuk" />
            </div>
          </form>
        </aside>
        <aside className="p-6 hidden md:block md:h-screen md:w-4/12 lg:w-1/2">
          <img className="object-cover object-center w-full h-full rounded-lg" src="/img/bps/aulabps.jpeg" alt="Aula BPS Kota Semarang" />
        </aside>
      </div>
    </AuthLayout>
  );
};

export default LoginPage;

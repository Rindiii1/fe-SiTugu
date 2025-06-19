import { Controller, useForm } from "react-hook-form";
import { MainInput, PasswordInput } from "../components/input/Input";
import AppLayout from "../layouts/admin/AdminLayout"
import { Button } from "../components/buttons/Button";
import { useContext, useEffect } from "react";
import { CONFIG } from "../config/main.config";
import Swal from "sweetalert2";
import { GetAllUsers, UpdateUser } from "../api/users/Users";
import { AddActivity } from "../utils/Activity";
import { AuthContext } from "../context/AuthContext";

const BoxContainer = ({ children, title = "", subtitle = "" }) => {
    return (
        <div className="bg-white rounded-lg p-10 flex flex-col gap-5">
            <div className="flex flex-col">
                <h1 className="font-bold text-xl">{title}</h1>
                <h4 className="text-sm font-normal">{subtitle}</h4>
            </div>
            {children}
        </div>
    )
}

const ProfilePage = () => {

    const { setUser } = useContext(AuthContext);

    const formProfile = useForm({
        mode: "onSubmit"
    });

    const formPassword = useForm({
        mode: "onSubmit"
    });

    const { reset } = formProfile;

    useEffect(() => {
        const initUserData = async () => {
            const userDataString = localStorage.getItem(CONFIG.DATA_USER);

            if (!userDataString) return;

            try {
                const userData = JSON.parse(userDataString);

                // Cek apakah sudah ada ID
                if (!userData.id || userData.id === "") {
                    try {
                        const allUsers = await GetAllUsers(); // pastikan ini return array of users
                        const matchedUser = allUsers.find(
                            (u) => u.email === userData.email
                        );

                        if (matchedUser) {
                            userData.id = matchedUser.id;

                            localStorage.setItem(CONFIG.DATA_USER, JSON.stringify(userData));
                        }
                    } catch (fetchError) {
                        console.error("Gagal fetch all users", fetchError);
                    }
                }

                reset({
                    id: userData.id || "",
                    email: userData.email || "",
                    name: userData.name || "",
                });

            } catch (parseError) {
                console.error("Failed to parse user data from localStorage", parseError);
            }
        };

        initUserData();
    }, [reset]);

    const handleSubmitProfile = async (data) => {
        try {
            const { id, ...payload } = data;
            await UpdateUser(id, payload);

            const currentUserString = localStorage.getItem(CONFIG.DATA_USER);
            if (currentUserString) {
                try {
                    const currentUser = JSON.parse(currentUserString);

                    const updatedUser = {
                        ...currentUser,
                        name: payload.name || currentUser.name,
                        email: payload.email || currentUser.email,
                    };

                    setUser(updatedUser);

                    localStorage.setItem(CONFIG.DATA_USER, JSON.stringify(updatedUser));
                } catch (err) {
                    console.error("Gagal update DATA_USER di localStorage:", err);
                }
            }

            Swal.fire({
                title: 'Sukses!',
                text: 'Profil berhasil diperbarui.',
                icon: 'success',
                confirmButtonText: 'OK'
            });

            AddActivity({
                title: "Memperbarui profil",
                desc: `Berhasil memperbarui pengguna`,
                type: "profil",
            });

        } catch (error) {
            console.error("Error saat mengirim data profil:", error);
            Swal.fire({
                title: 'Gagal!',
                text: 'Terjadi kesalahan saat memperbarui profil.',
                icon: 'error',
                confirmButtonText: 'Coba Lagi'
            });

            AddActivity({
                title: "Gagal memperbarui profil",
                desc: `Gagal memperbarui profil saya`,
                type: "profil",
            });
        }
    };


    const handleSubmitPassword = async (data) => {
        try {
            // Simulasi sukses
            Swal.fire({
                title: 'Sukses!',
                text: 'Password berhasil diubah.',
                icon: 'success',
                confirmButtonText: 'OK'
            });
        } catch (error) {
            console.error("Error saat mengganti password:", error);
            Swal.fire({
                title: 'Gagal!',
                text: 'Terjadi kesalahan saat mengganti password.',
                icon: 'error',
                confirmButtonText: 'Coba Lagi'
            });
        }
    };

    return (
        <AppLayout page="Profil Saya">
            <div className="grid grid-cols-1 pb-6 sm:pb-0 md:grid-cols-1 lg:grid-cols-2 gap-4 items-start">
                {/* Informasi Akun */}
                <BoxContainer title="Informasi Akun" subtitle="Update informasi profil Anda">
                    <form onSubmit={formProfile.handleSubmit(handleSubmitProfile)} className="flex flex-col items-start gap-4">
                        <Controller
                            name="email"
                            control={formProfile.control}
                            rules={{
                                required: 'Email wajib diisi',
                                pattern: {
                                    value: /^[^@]+@.+$/,
                                    message: 'Format email tidak valid',
                                },
                            }}
                            render={({ field, fieldState: { error } }) => (
                                <MainInput
                                    {...field}
                                    disabled
                                    readOnly
                                    text="Masukkan Email"
                                    placeholder="email@example.com"
                                    errorMsg={error?.message || ''}
                                />
                            )}
                        />

                        <Controller
                            name="name"
                            control={formProfile.control}
                            rules={{
                                required: 'Nama wajib diisi',
                                maxLength: {
                                    value: 50,
                                    message: 'Nama maksimal 50 karakter',
                                },
                            }}
                            render={({ field, fieldState: { error } }) => (
                                <MainInput
                                    {...field}
                                    text="Masukkan Nama"
                                    placeholder="Nama Lengkap"
                                    errorMsg={error?.message || ''}
                                />
                            )}
                        />
                        <Button text="Simpan Perubahan" type="submit" />
                    </form>
                </BoxContainer>

                {/* Ganti Password */}
                <BoxContainer title="Ganti Password" subtitle="Update password Anda">
                    <form onSubmit={formPassword.handleSubmit(handleSubmitPassword)} className="flex flex-col items-start gap-4">
                        <Controller
                            name="oldPassword"
                            control={formPassword.control}
                            rules={{
                                required: 'Password lama wajib diisi',
                            }}
                            render={({ field, fieldState: { error } }) => (
                                <PasswordInput
                                    name="oldPassword"
                                    value={field.value}
                                    onChange={field.onChange}
                                    onBlur={field.onBlur}
                                    text="Password Lama"
                                    placeholder="••••••••"
                                    errorMsg={error?.message || ''}
                                />
                            )}
                        />

                        <Controller
                            name="newPassword"
                            control={formPassword.control}
                            rules={{
                                required: 'Password baru wajib diisi',
                                minLength: {
                                    value: 6,
                                    message: 'Password minimal 6 karakter',
                                },
                            }}
                            render={({ field, fieldState: { error } }) => (
                                <PasswordInput
                                    name="newPassword"
                                    value={field.value}
                                    onChange={field.onChange}
                                    onBlur={field.onBlur}
                                    text="Password Baru"
                                    placeholder="••••••••"
                                    errorMsg={error?.message || ''}
                                />
                            )}
                        />

                        <Controller
                            name="confirmPassword"
                            control={formPassword.control}
                            rules={{
                                required: 'Konfirmasi password wajib diisi',
                                validate: (value) =>
                                    value === formPassword.getValues('newPassword') || 'Konfirmasi password tidak cocok',
                            }}
                            render={({ field, fieldState: { error } }) => (
                                <PasswordInput
                                    name="confirmPassword"
                                    value={field.value}
                                    onChange={field.onChange}
                                    onBlur={field.onBlur}
                                    text="Konfirmasi Password"
                                    placeholder="••••••••"
                                    errorMsg={error?.message || ''}
                                />
                            )}
                        />
                        <Button text="Ganti Password" type="submit" />
                    </form>
                </BoxContainer>
            </div>
        </AppLayout>
    );
};

export default ProfilePage;
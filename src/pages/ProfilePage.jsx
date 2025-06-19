import { Controller, useForm } from "react-hook-form";
import { MainInput } from "../components/input/Input";
import AppLayout from "../layouts/admin/AdminLayout"
import { Button } from "../components/buttons/Button";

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
    const formProfile = useForm();

    const handleSubmitProfile = (data) => {
        console.log(data)
    }

    return (
        <AppLayout page="Profil Saya">
            <div className="grid grid-cols-2 gap-4 items-start">
                <BoxContainer title="Informasi Akun" subtitle="Update informasi profil Anda">
                    <form onSubmit={formProfile.handleSubmit()} className="flex flex-col items-start gap-4">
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
                <BoxContainer title="Ganti Password" subtitle="Update password Anda">

                </BoxContainer>
            </div>
        </AppLayout>
    )
}

export default ProfilePage;
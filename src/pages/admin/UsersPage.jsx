import AppLayout from "../../layouts/admin/AdminLayout";
import { PersonAddOutlined } from "@mui/icons-material";
import { Button } from "../../components/buttons/Button";
import Table from "../../components/table/Table";
import { MoreButton } from "../../components/buttons/MoreButton";
import { Link } from "react-router";
import Swal from "sweetalert2";
import { AddActivity } from "../../utils/Activity";
import { useEffect, useState } from "react";
import { FormModal } from "../../components/form/FormModal";
import { MainInput, MainSelect, PasswordInput } from "../../components/input/Input";
import { Controller, useForm } from "react-hook-form";
import { DateFormat } from "../../utils/DateFormat";
import { AddUser, DeleteUser, GetAllUsers, UpdateUser } from "../../api/users/Users";
import { CONFIG } from "../../config/main.config";
import { DropDown } from "../../components/dropdown/DropDown";

const UsersPage = () => {
    const formAdd = useForm({
        mode: "onSubmit",
    });

    const [showAddForm, setShowAddForm] = useState(false);
    const [showEditForm, setShowEditForm] = useState(false);
    const [dataEdit, setDataEdit] = useState([]);
    const [usersList, setUsersList] = useState([]);
    const [loading, setLoading] = useState(true);


    const formEdit = useForm({
        mode: "onSubmit",
        defaultValues: dataEdit
    });

    const columnsTable = [
        { header: 'ID', accessor: 'id' },
        { header: 'Nama', accessor: 'nama' },
        { header: 'Email', accessor: 'email' },
        { header: 'Role', accessor: 'role' },
        { header: 'Aksi', accessor: 'aksi' },
    ];

    const handleEditBtn = (item) => {
        formEdit.reset(item)
        setShowEditForm(true);
        setDataEdit(item)
    }

    const handleDeleteBtn = async (item) => {
        try {
            const resultConfirm = await Swal.fire({
                title: 'Apakah Anda yakin?',
                text: `Pengguna ${item?.nama || ""} akan dihapus!`,
                icon: 'warning',
                showCancelButton: true,
                confirmButtonColor: '#d33',
                cancelButtonColor: '#3085d6',
                confirmButtonText: 'Ya, hapus!',
                cancelButtonText: 'Batal',
            });

            if (resultConfirm.isConfirmed) {
                await DeleteUser(item.id);

                AddActivity({
                    title: 'Menghapus pengguna',
                    desc: `Berhasil menghapus pengguna ${item?.nama || ""}`,
                    type: "anggota",
                });

                await fetchUsersList();

                await Swal.fire({
                    title: 'Terhapus!',
                    timer: 800,
                    text: `Data ${item?.nama || ""} berhasil dihapus.`,
                    icon: 'success',
                });


            }
        } catch (error) {
            await Swal.fire({
                title: 'Gagal!',
                timer: 1500,
                text: error.message || 'Terjadi kesalahan saat menghapus.',
                icon: 'error',
            });
        }
    };

    const handleSubmitEdit = async (dataFormEdit) => {
        try {
            setLoading(true);
            const { id, confirmPassword, newPassword, ...rest } = dataFormEdit;
            const payload = {
                ...rest,
            };

            if (newPassword && newPassword.trim() !== "") {
                payload.password = newPassword;
            }

            await UpdateUser(id, payload);


            AddActivity({
                title: "Memperbarui pengguna",
                desc: `Berhasil memperbarui pengguna ${dataFormEdit.nama || ""}`,
                type: "anggota",
            });

            await fetchUsersList();

            formEdit.reset();
            setShowEditForm(false);

            await Swal.fire({
                icon: "success",
                title: "Berhasil",
                timer: 800,
                text: `Pengguna ${dataFormEdit.nama} berhasil diperbarui`,
            });
        } catch (error) {
            console.error("Update error:", error.message);
            await Swal.fire({
                icon: "error",
                timer: 1500,
                title: "Gagal",
                text: error.message || "Terjadi kesalahan saat memperbarui pengguna",
            });
            AddActivity({
                title: "Memperbarui pengguna",
                desc: `Gagal memperbarui pengguna ${dataFormEdit.nama || ""}`,
                type: "anggota",
            });
        } finally {
            setLoading(false);
        }
    };

    const handleSubmitAdd = async (dataFormAdd) => {
        try {
            setLoading(true);
            const { confirmPassword, ...payload } = dataFormAdd;
            payload.userId = payload.password;

            await AddUser(payload);

            AddActivity({
                title: "Menambahkan pengguna",
                desc: `Berhasil menambahkan pengguna ${dataFormAdd.nama || ""}`,
                type: "anggota",
            });

            await fetchUsersList();

            formAdd.reset();
            setShowAddForm(false);

            await Swal.fire({
                icon: "success",
                title: "Berhasil",
                timer: 800,
                text: `Pengguna ${dataFormAdd.nama} berhasil ditambahkan.`,
            });

        } catch (error) {
            console.error("Add user error:", error.message);

            await Swal.fire({
                icon: "error",
                title: "Gagal",
                timer: 1500,
                text: error.message || "Terjadi kesalahan saat menambahkan pengguna",
            });

            AddActivity({
                title: "Menambahkan pengguna",
                desc: `Gagal menambahkan pengguna ${dataFormAdd.nama || ""}`,
                type: "anggota",
            });
        } finally {
            setLoading(false);
        }
    };




    useEffect(() => {
        formEdit.reset(dataEdit);
    }, [dataEdit]);

    let currentUser = null;
    try {
        const userData = JSON.parse(localStorage.getItem(CONFIG.DATA_USER));
        if (userData && typeof userData === 'object' && userData.email) {
            currentUser = userData;
        }
    } catch (error) {
        currentUser = null;
    }

    const dataTable = usersList.map((item) => ({
        ...item,
        tanggal: DateFormat(item.tanggal),
        aksi: (
            currentUser && item.email === currentUser.email ? (
                <MoreButton
                    items={[
                        <Link className="px-4 py-2 hover:bg-gray-100 w-full flex justify-start"
                            to={"/admin/profil"}>Profil Saya</Link>
                    ]}
                />
            ) : (
                <MoreButton
                    items={[
                        <button
                            title="Edit Profil Pengguna"
                            key="edit"
                            className="px-4 py-2 hover:bg-gray-100 w-full flex justify-start"
                            onClick={() => handleEditBtn(item)}
                        >
                            Edit
                        </button>,
                        <button
                            title="Hapus Pengguna"
                            key="hapus"
                            className="px-4 py-2 hover:bg-red-300 w-full flex justify-start"
                            onClick={() => handleDeleteBtn(item)}
                        >
                            Hapus Pengguna
                        </button>,
                    ]}
                />
            )
        ),
    }));

    const fetchUsersList = async () => {
        try {
            const data = await GetAllUsers();
            setUsersList(data);
        } catch (error) {
            console.error("Gagal mengambil User List:", error.message);
            await Swal.fire({
                icon: 'error',
                title: 'Gagal Memuat Data',
                timer: 1500,
                text: 'Terjadi kesalahan saat mengambil data user.',
            });
        } finally {
            setLoading(false);
        }
    };


    useEffect(() => {
        fetchUsersList();
    }, []);


    return (
        <AppLayout page="Semua Pengguna" title="Pengguna">
            <div className="flex flex-col gap-5">
                <Table
                    columns={columnsTable}
                    data={dataTable}
                    rowsPerPage={5}
                    optionsField={
                        <Button text="Tambah Pengguna" onClick={() => setShowAddForm(true)} icon={<PersonAddOutlined />} />
                    }
                />
            </div>
            {showEditForm && (
                <FormModal onClose={() => setShowEditForm(false)} onSubmit={formEdit.handleSubmit(handleSubmitEdit)}>
                    <h1 className="text-xl font-bold">Ubah Pengguna</h1>
                    <Controller
                        name="nama"
                        control={formEdit.control}
                        rules={{ required: "Nama pengguna wajib diisi" }}
                        render={({ field, fieldState: { error } }) => (
                            <MainInput
                                {...field}
                                errorMsg={error?.message}
                                text="Nama Pengguna"
                                placeholder="Masukkan nama pengguna"
                            />
                        )}
                    />
                    <Controller
                        name="email"
                        control={formEdit.control}
                        rules={{ required: "Email wajib diisi" }}
                        render={({ field, fieldState: { error } }) => (
                            <MainInput
                                {...field}
                                errorMsg={error?.message}
                                text="Email"
                                placeholder="Masukkan email pengguna"
                            />
                        )}
                    />

                    <Controller
                        name="role"
                        control={formEdit.control}
                        rules={{ required: "Role wajib dipilih" }}
                        render={({ field, fieldState: { error } }) => (
                            <MainSelect
                                {...field}
                                errorMsg={error?.message}
                                text="Role"
                                placeholder="Pilih role pengguna"
                                options={[
                                    { value: "admin", label: "Admin" },
                                    { value: "user", label: "User" },
                                ]}
                            />
                        )}
                    />
                    <Controller
                        name="newPassword"
                        control={formEdit.control}
                        rules={{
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
                        control={formEdit.control}
                        rules={{
                            validate: (value) =>
                                value === formEdit.getValues('newPassword') || 'Konfirmasi password tidak cocok',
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
                    <Button type="submit" isLoading={loading} text="Simpan Perubahan" />
                </FormModal>
            )}
            {showAddForm && (
                <FormModal onClose={() => setShowAddForm(false)} onSubmit={formAdd.handleSubmit(handleSubmitAdd)}>
                    <h1 className="text-xl font-bold">Tambah Pengguna</h1>
                    <Controller
                        name="nama"
                        control={formAdd.control}
                        rules={{ required: "Nama pengguna wajib diisi" }}
                        render={({ field, fieldState: { error } }) => (
                            <MainInput
                                {...field}
                                errorMsg={error?.message}
                                text="Nama Pengguna"
                                placeholder="Masukkan nama pengguna"
                            />
                        )}
                    />
                    <Controller
                        name="email"
                        control={formAdd.control}
                        rules={{ required: "Email wajib diisi" }}
                        render={({ field, fieldState: { error } }) => (
                            <MainInput
                                {...field}
                                errorMsg={error?.message}
                                text="Email"
                                placeholder="Masukkan email pengguna"
                            />
                        )}
                    />

                    <Controller
                        name="role"
                        control={formAdd.control}
                        rules={{ required: "Role wajib dipilih" }}
                        render={({ field, fieldState: { error } }) => (
                            <MainSelect
                                {...field}
                                errorMsg={error?.message}
                                text="Role"
                                placeholder="Pilih role pengguna"
                                options={[
                                    { value: "admin", label: "Admin" },
                                    { value: "user", label: "User" },
                                ]}
                            />
                        )}
                    />
                    <Controller
                        name="password"
                        control={formAdd.control}
                        rules={{
                            required: "Password wajib diisi",
                            minLength: {
                                value: 6,
                                message: 'Password minimal 6 karakter',
                            },
                        }}
                        render={({ field, fieldState: { error } }) => (
                            <PasswordInput
                                name="password"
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
                        control={formAdd.control}
                        rules={{
                            required: "Konfirmasi password wajib diisi",
                            validate: (value) =>
                                value === formAdd.getValues('password') || 'Konfirmasi password tidak cocok',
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
                    <Button type="submit" isLoading={loading} text="Simpan" />
                </FormModal>
            )}
        </AppLayout>
    )
}

export default UsersPage;
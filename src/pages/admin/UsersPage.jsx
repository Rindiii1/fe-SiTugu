import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Controller, useForm } from "react-hook-form";
import Swal from "sweetalert2";
import { PersonAddOutlined, FileUploadOutlined } from "@mui/icons-material";

// Layout & Components
import AppLayout from "../../layouts/admin/AdminLayout";
import Table from "../../components/table/Table";
import { Button } from "../../components/buttons/Button";
import { MoreButton } from "../../components/buttons/MoreButton";
import { FormModal } from "../../components/form/FormModal";
import { MainInput, MainSelect, PasswordInput } from "../../components/input/Input";

// API & Utils
import { AddUser, DeleteUser, GetAllUsers, UpdateUser, UploadAnggotaSurveyExcel } from "../../api/users/Users";
import { AddActivity } from "../../utils/Activity";
import { DateFormat } from "../../utils/DateFormat";
import { CONFIG } from "../../config/main.config";

// Helper untuk mendapatkan data user dari localStorage dengan aman
const getCurrentUser = () => {
    try {
        const userData = JSON.parse(localStorage.getItem(CONFIG.DATA_USER));
        if (userData && typeof userData === 'object' && userData.email) {
            return userData;
        }
        return null;
    } catch (error) {
        console.error("Gagal memuat data pengguna dari localStorage:", error.message);
        return null;
    }
};

const UsersPage = () => {
    // State Management Terpusat
    const [usersList, setUsersList] = useState([]);
    const [loading, setLoading] = useState(true);
    const [modalState, setModalState] = useState({ add: false, edit: false, upload: false });
    const [selectedUser, setSelectedUser] = useState(null);
    const [uploadFile, setUploadFile] = useState(null);

    // React Hook Form Instances
    const formAdd = useForm({ mode: "onSubmit" });
    const formEdit = useForm({ mode: "onSubmit" });

    // --- Efek Samping & Pemuatan Data ---

    useEffect(() => {
        fetchUsersList();
    }, []);

    useEffect(() => {
        if (selectedUser) {
            formEdit.reset(selectedUser);
        }
    }, [selectedUser, formEdit]);

    // --- Fungsi Pengambilan Data ---

    const fetchUsersList = async () => {
        try {
            setLoading(true);
            const data = await GetAllUsers();
            setUsersList(Array.isArray(data) ? data : []);
        } catch (error) {
            Swal.fire({
                icon: 'error',
                title: 'Gagal Memuat Data',
                text: error.message || 'Terjadi kesalahan saat mengambil data pengguna.',
            });
        } finally {
            setLoading(false);
        }
    };

    // --- Handlers untuk Aksi CRUD & Upload ---

    const handleAddUser = async (data) => {
        try {
            setLoading(true);
            await AddUser(data);
            await fetchUsersList();
            AddActivity({
                title: "Menambahkan pengguna",
                desc: `Berhasil menambahkan pengguna ${data.nama || ""}`,
                type: "anggota",
            });
            setModalState({ ...modalState, add: false });
            formAdd.reset();
            Swal.fire({ icon: "success", title: "Berhasil", text: `Pengguna ${data.nama} berhasil ditambahkan.` });
        } catch (error) {
            Swal.fire({ icon: "error", title: "Gagal", text: error.message });
        } finally {
            setLoading(false);
        }
    };
    
    const handleUpdateUser = async (data) => {
        try {
            setLoading(true);
            const { id, newPassword, ...rest } = data;
            const payload = { ...rest };
            if (newPassword?.trim()) {
                payload.password = newPassword;
            }

            await UpdateUser(id, payload);
            await fetchUsersList();
            AddActivity({
                title: "Memperbarui pengguna",
                desc: `Berhasil memperbarui pengguna ${data.nama || ""}`,
                type: "anggota",
            });
            setModalState({ ...modalState, edit: false });
            Swal.fire({ icon: "success", title: "Berhasil", text: `Pengguna ${data.nama} berhasil diperbarui.` });
        } catch (error) {
            Swal.fire({ icon: "error", title: "Gagal", text: error.message });
        } finally {
            setLoading(false);
        }
    };
    
    const handleDeleteUser = async (user) => {
        const result = await Swal.fire({
            title: 'Apakah Anda yakin?',
            text: `Pengguna ${user.nama} akan dihapus!`,
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#d33',
            cancelButtonColor: '#3085d6',
            confirmButtonText: 'Ya, hapus!',
            cancelButtonText: 'Batal',
        });

        if (result.isConfirmed) {
            try {
                setLoading(true);
                await DeleteUser(user.id);
                await fetchUsersList();
                AddActivity({
                    title: 'Menghapus pengguna',
                    desc: `Berhasil menghapus pengguna ${user.nama}`,
                    type: "anggota",
                });
                Swal.fire({ title: 'Terhapus!', text: `Pengguna ${user.nama} berhasil dihapus.`, icon: 'success' });
            } catch (error) {
                Swal.fire({ title: 'Gagal!', text: error.message, icon: 'error' });
            } finally {
                setLoading(false);
            }
        }
    };

    const handleFileUploadChange = (event) => {
        const file = event.target.files[0];
        if (file) {
            const validTypes = ['application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', 'application/vnd.ms-excel'];
            if (!validTypes.includes(file.type)) {
                Swal.fire({
                    icon: 'error',
                    title: 'Format File Salah',
                    text: 'Silakan pilih file Excel (.xlsx atau .xls)',
                });
                event.target.value = '';
                return;
            }
            setUploadFile(file);
        }
    };
    
    const handleUploadExcel = async () => {
        if (!uploadFile) {
            return Swal.fire({ icon: 'warning', title: 'File Belum Dipilih', text: 'Silakan pilih file Excel terlebih dahulu.' });
        }
        
        try {
            setLoading(true);
            const formData = new FormData();
            formData.append("file", uploadFile);

            // Panggil API upload dan tunggu respons JSON
            const result = await UploadAnggotaSurveyExcel(1, formData);

            const { totalSuccess, totalFailed, failures } = result;

            // Buat pesan untuk SweetAlert
            let swalIcon = "success";
            let swalHtml = `<p>Proses upload selesai.</p>`;

            if (totalFailed > 0) {
                swalIcon = "warning";
                swalHtml += `<p>${totalFailed} data gagal diimpor.</p>`;
                if (failures && failures.length > 0) {
                    swalHtml += `<p class="mt-4">Silakan unduh laporan kegagalan untuk detailnya.</p>`;
                    // Tambahkan tombol untuk mengunduh laporan
                    swalHtml += `<button id="download-failure-btn" class="mt-2 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-red-500">
                                    <span class="mr-2">Unduh Laporan Gagal</span>
                                    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 inline-block" viewBox="0 0 20 20" fill="currentColor">
                                        <path d="M10 2a8 8 0 100 16A8 8 0 0010 2zM9 7h2v5.586l1.293-1.293a1 1 0 011.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 011.414-1.414L9 12.586V7z" />
                                    </svg>
                                </button>`;
                }
            } else {
                swalHtml += `<p>Semua data berhasil diimpor.</p>`;
            }

            await Swal.fire({
                icon: swalIcon,
                title: "Hasil Upload",
                html: swalHtml,
                showConfirmButton: totalFailed > 0,
                confirmButtonText: "Selesai",
                didRender: () => {
                    if (totalFailed > 0) {
                        document.getElementById('download-failure-btn').addEventListener('click', async () => {
                            try {
                                const response = await fetch(`${CONFIG.BASE_URL}/anggota-survey/download-failures`, {
                                    method: "POST",
                                    headers: {
                                        "Authorization": `Bearer ${localStorage.getItem(CONFIG.TOKEN_KEY)}`,
                                        "Content-Type": "application/json",
                                    },
                                    body: JSON.stringify({ failures }),
                                });

                                const blob = await response.blob();
                                const url = window.URL.createObjectURL(blob);
                                const a = document.createElement('a');
                                a.style.display = 'none';
                                a.href = url;
                                a.download = 'laporan_kegagalan.xlsx';
                                document.body.appendChild(a);
                                a.click();
                                window.URL.revokeObjectURL(url);
                                a.remove();

                                Swal.close();
                            } catch (err) {
                                Swal.fire("Gagal Mengunduh", "Terjadi kesalahan saat mengunduh laporan kegagalan.", "error");
                                console.error(err);
                            }
                        });
                    }
                }
            });

            // Fetch data terbaru setelah proses
            await fetchUsersList();

            // Tambahkan aktivitas log
            AddActivity({
                title: "Upload dokumen anggota",
                desc: `Upload ${uploadFile.name}: ${totalSuccess} sukses, ${totalFailed} gagal.`,
                type: "anggota",
            });
            
            setModalState({ ...modalState, upload: false });
            setUploadFile(null);

        } catch (error) {
            Swal.fire({ icon: "error", title: "Upload Gagal", text: error.message });
        } finally {
            setLoading(false);
        }
    };
    
    // --- Konfigurasi Tabel & Render ---

    const currentUser = getCurrentUser();

    const columnsTable = [
        { header: 'ID', accessor: 'id' },
        { header: 'Nama', accessor: 'nama' },
        { header: 'Email', accessor: 'email' },
        { header: 'Role', accessor: 'role' },
        { header: 'Aksi', accessor: 'aksi' },
    ];

    return (
        <AppLayout page="Semua Pengguna" title="Pengguna">
            <div className="flex flex-col gap-5">
                <Table
                    columns={columnsTable}
                    data={usersList.map(user => ({
                        ...user,
                        tanggal: DateFormat(user.tanggal),
                        aksi: (
                            (currentUser && user.email === currentUser.email) ? (
                                <Link to="/admin/profil" className="text-blue-600 hover:underline font-semibold">Profil Saya</Link>
                            ) : (
                                <MoreButton
                                    items={[
                                        <button key="edit" className="px-4 py-2 text-left w-full hover:bg-gray-100"
                                            onClick={() => { setSelectedUser(user); setModalState({ ...modalState, edit: true }); }}>
                                            Edit
                                        </button>,
                                        <button key="hapus" className="px-4 py-2 text-left w-full hover:bg-red-100 text-red-600"
                                            onClick={() => handleDeleteUser(user)}>
                                            Hapus
                                        </button>,
                                    ]}
                                />
                            )
                        )
                    }))}
                    loading={loading}
                    rowsPerPage={5}
                    optionsField={
                        <div className="flex gap-2">
                            <Button text="Tambah Pengguna" onClick={() => setModalState({ ...modalState, add: true })} icon={<PersonAddOutlined />} />
                            <Button text="Upload Dokumen" onClick={() => setModalState({ ...modalState, upload: true })} icon={<FileUploadOutlined />} variant="secondary" />
                        </div>
                    }
                />
            </div>

            {/* --- Modals --- */}
            
            {modalState.add && (
                <FormModal onClose={() => setModalState({ ...modalState, add: false })} onSubmit={formAdd.handleSubmit(handleAddUser)}>
                    <h1 className="text-xl font-bold">Tambah Pengguna Baru</h1>
                    <Controller name="nama" control={formAdd.control} rules={{ required: "Nama pengguna wajib diisi" }}
                        render={({ field, fieldState: { error } }) => ( <MainInput {...field} errorMsg={error?.message} text="Nama Pengguna" placeholder="Masukkan nama pengguna" /> )}/>
                    <Controller name="email" control={formAdd.control} rules={{ required: "Email wajib diisi" }}
                        render={({ field, fieldState: { error } }) => ( <MainInput {...field} errorMsg={error?.message} text="Email" placeholder="Masukkan email pengguna" /> )}/>
                    <Controller name="role" control={formAdd.control} rules={{ required: "Role wajib dipilih" }}
                        render={({ field, fieldState: { error } }) => (
                            <MainSelect {...field} errorMsg={error?.message} text="Role" placeholder="Pilih role pengguna"
                                options={[{ value: "admin", label: "Admin" }, { value: "user", label: "User" }]}/>
                        )}/>
                    <Controller name="password" control={formAdd.control} rules={{ required: "Password wajib diisi", minLength: { value: 6, message: 'Password minimal 6 karakter' } }}
                        render={({ field, fieldState: { error } }) => ( <PasswordInput {...field} text="Password" placeholder="••••••••" errorMsg={error?.message} /> )}/>
                    <Controller name="confirmPassword" control={formAdd.control} rules={{ required: "Konfirmasi password wajib diisi", validate: (value) => value === formAdd.getValues('password') || 'Konfirmasi password tidak cocok' }}
                        render={({ field, fieldState: { error } }) => ( <PasswordInput {...field} text="Konfirmasi Password" placeholder="••••••••" errorMsg={error?.message} /> )}/>
                    <Button type="submit" isLoading={loading} text="Simpan" />
                </FormModal>
            )}

            {modalState.edit && (
                <FormModal onClose={() => setModalState({ ...modalState, edit: false })} onSubmit={formEdit.handleSubmit(handleUpdateUser)}>
                    <h1 className="text-xl font-bold">Ubah Data Pengguna</h1>
                    <Controller name="nama" control={formEdit.control} rules={{ required: "Nama pengguna wajib diisi" }}
                        render={({ field, fieldState: { error } }) => ( <MainInput {...field} errorMsg={error?.message} text="Nama Pengguna" placeholder="Masukkan nama pengguna" /> )}/>
                    <Controller name="email" control={formEdit.control} rules={{ required: "Email wajib diisi" }}
                        render={({ field, fieldState: { error } }) => ( <MainInput {...field} errorMsg={error?.message} text="Email" placeholder="Masukkan email pengguna" /> )}/>
                    <Controller name="role" control={formEdit.control} rules={{ required: "Role wajib dipilih" }}
                        render={({ field, fieldState: { error } }) => (
                            <MainSelect {...field} errorMsg={error?.message} text="Role" placeholder="Pilih role pengguna"
                                options={[{ value: "admin", label: "Admin" }, { value: "user", label: "User" }]}/>
                        )}/>
                    <Controller name="newPassword" control={formEdit.control} rules={{ minLength: { value: 6, message: 'Password minimal 6 karakter' } }}
                        render={({ field, fieldState: { error } }) => ( <PasswordInput {...field} text="Password Baru (Opsional)" placeholder="••••••••" errorMsg={error?.message} /> )}/>
                    <Controller name="confirmPassword" control={formEdit.control} rules={{ validate: (value) => value === formEdit.getValues('newPassword') || 'Konfirmasi password tidak cocok' }}
                        render={({ field, fieldState: { error } }) => ( <PasswordInput {...field} text="Konfirmasi Password" placeholder="••••••••" errorMsg={error?.message} /> )}/>
                    <Button type="submit" isLoading={loading} text="Simpan Perubahan" />
                </FormModal>
            )}

            {modalState.upload && (
                <FormModal onClose={() => { setModalState({ ...modalState, upload: false }); setUploadFile(null); }}>
                    <div className="space-y-4">
                        <h1 className="text-xl font-bold">Upload Dokumen Pengguna</h1>
                        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                            <h3 className="font-semibold text-blue-800 mb-2">Keterangan Format Excel:</h3>
                            <ul className="text-sm text-blue-700 list-disc list-inside space-y-1">
                                <li>Format file yang didukung: .xlsx atau .xls</li>
                                <li>Kolom yang diperlukan: <strong>id</strong>, <strong>nama</strong>, <strong>email</strong>, dan <strong>role</strong></li>
                                <li>Kolom <strong>id</strong> diisi dengan NIK (akan menjadi password awal).</li>
                                <li>Pastikan email dan NIK unik untuk setiap pengguna baru.</li>
                            </ul>
                        </div>
                        <div className="space-y-2">
                            <label className="block text-sm font-medium text-gray-700">Pilih File Excel</label>
                            <input type="file" accept=".xlsx,.xls" onChange={handleFileUploadChange}
                                className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-medium file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100" />
                            {uploadFile && ( <p className="text-sm text-green-600 mt-2">File dipilih: {uploadFile.name}</p> )}
                        </div>
                        <div className="flex gap-2 pt-4 border-t mt-4">
                            <Button type="button" onClick={handleUploadExcel} isLoading={loading} text="Upload & Proses" disabled={!uploadFile} />
                            <Button type="button" onClick={() => { setModalState({ ...modalState, upload: false }); setUploadFile(null); }} text="Batal" variant="secondary" />
                        </div>
                    </div>
                </FormModal>
            )}
        </AppLayout>
    );
};

export default UsersPage;
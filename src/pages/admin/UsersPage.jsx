import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Controller, useForm } from "react-hook-form";
import Swal from "sweetalert2";
import * as xlsx from 'xlsx'; 
import { PersonAddOutlined, FileUploadOutlined, FileDownloadOutlined } from "@mui/icons-material";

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
import { CONFIG } from "../../config/main.config";

const getCurrentUser = () => {
    try {
        const userData = JSON.parse(localStorage.getItem(CONFIG.DATA_USER));
        return (userData && typeof userData === 'object' && userData.email) ? userData : null;
    } catch (error) {
        console.error("Gagal memuat data pengguna dari localStorage:", error.message);
        return null;
    }
};

const UsersPage = () => {
    const [usersList, setUsersList] = useState([]);
    const [loading, setLoading] = useState(true);
    const [modalState, setModalState] = useState({ add: false, edit: false, upload: false });
    const [selectedUser, setSelectedUser] = useState(null);
    const [uploadFile, setUploadFile] = useState(null);

    const formAdd = useForm({ mode: "onSubmit" });
    const formEdit = useForm({ mode: "onSubmit" });

    useEffect(() => {
        fetchUsersList();
    }, []);

    useEffect(() => {
        if (selectedUser) formEdit.reset(selectedUser);
    }, [selectedUser, formEdit]);

    const fetchUsersList = async () => {
        try {
            setLoading(true);
            const data = await GetAllUsers();
            setUsersList(Array.isArray(data) ? data : []);
        } catch (error) {
            Swal.fire('Gagal Memuat Data', error.message || 'Terjadi kesalahan.', 'error');
        } finally {
            setLoading(false);
        }
    };

    const handleAddUser = async (data) => {
        try {
            setLoading(true);
            await AddUser(data);
            await fetchUsersList();
            AddActivity({ title: "Menambahkan pengguna", desc: `Berhasil menambahkan pengguna ${data.nama || ""}` });
            setModalState({ ...modalState, add: false });
            formAdd.reset();
            Swal.fire('Berhasil', `Pengguna ${data.nama} berhasil ditambahkan.`, 'success');
        } catch (error) {
            Swal.fire('Gagal', error.message, 'error');
        } finally {
            setLoading(false);
        }
    };
    
    const handleUpdateUser = async (data) => {
        try {
            setLoading(true);
            const { id, newPassword, ...rest } = data;
            const payload = { ...rest };
            if (newPassword?.trim()) payload.password = newPassword;

            await UpdateUser(id, payload);
            await fetchUsersList();
            AddActivity({ title: "Memperbarui pengguna", desc: `Berhasil memperbarui pengguna ${data.nama || ""}` });
            setModalState({ ...modalState, edit: false });
            Swal.fire('Berhasil', `Pengguna ${data.nama} berhasil diperbarui.`, 'success');
        } catch (error) {
            Swal.fire('Gagal', error.message, 'error');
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
            cancelButtonText: 'Batal',
            confirmButtonText: 'Ya, hapus!',
        });

        if (result.isConfirmed) {
            try {
                setLoading(true);
                await DeleteUser(user.id);
                await fetchUsersList();
                AddActivity({ title: 'Menghapus pengguna', desc: `Berhasil menghapus pengguna ${user.nama}` });
                Swal.fire('Terhapus!', `Pengguna ${user.nama} berhasil dihapus.`, 'success');
            } catch (error) {
                Swal.fire('Gagal!', error.message, 'error');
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
                Swal.fire('Format File Salah', 'Silakan pilih file Excel (.xlsx atau .xls)', 'error');
                event.target.value = '';
                return;
            }
            setUploadFile(file);
        }
    };
    
    // --- PERBAIKAN UTAMA ADA DI FUNGSI INI ---
    const handleUploadExcel = async () => {
        if (!uploadFile) {
            return Swal.fire('File Belum Dipilih', 'Silakan pilih file Excel terlebih dahulu.', 'warning');
        }
        
        try {
            setLoading(true);
            const formData = new FormData();
            formData.append("fileExcel", uploadFile);

            const result = await UploadAnggotaSurveyExcel(formData);
            const { totalSuccess, totalFailed, failures } = result.data;
            
            // Langkah 1: TUTUP MODAL UPLOAD TERLEBIH DAHULU
            setModalState({ ...modalState, upload: false });
            setUploadFile(null);
            
            // Langkah 2 (Opsional): Refresh data di background
            await fetchUsersList();
            AddActivity({ title: "Upload dokumen pengguna", desc: `Upload ${uploadFile.name}: ${totalSuccess} sukses, ${totalFailed} gagal.` });

            // Langkah 3: BARU TAMPILKAN POP-UP HASIL (SWEETALERT)
            let swalIcon = totalFailed > 0 ? "warning" : "success";
            let swalHtml = `<div class="text-center">
                                <p>Proses upload selesai.</p>
                                <p class="text-green-600 font-semibold">${totalSuccess} data berhasil diimpor.</p>
                                <p class="text-red-600 font-semibold">${totalFailed} data gagal diimpor.</p>
                            </div>`;
            
            if (totalFailed > 0) {
                swalHtml += `<p class="mt-4 text-sm text-gray-600">Silakan unduh laporan kegagalan untuk detailnya.</p>`;
            }

            await Swal.fire({
                icon: swalIcon,
                title: "Hasil Upload",
                html: swalHtml,
                showConfirmButton: totalFailed === 0, // Hanya tampilkan tombol OK jika semua sukses
                confirmButtonText: 'Tutup',
                showCancelButton: totalFailed > 0, // Tampilkan tombol untuk download
                cancelButtonText: 'Unduh Laporan Gagal',
                cancelButtonColor: '#3B82F6', // Warna biru untuk tombol unduh
            }).then((popupResult) => {
                // Jika tombol 'Unduh Laporan Gagal' diklik
                if (popupResult.dismiss === Swal.DismissReason.cancel && totalFailed > 0) {
                    // Logika untuk download laporan
                    const downloadFailures = async () => {
                        try {
                            const response = await fetch(`${CONFIG.BASE_URL}/users/download-failures`, {
                                method: "POST",
                                headers: {
                                    "Authorization": `Bearer ${localStorage.getItem(CONFIG.TOKEN_KEY)}`,
                                    "Content-Type": "application/json",
                                },
                                body: JSON.stringify({ failures }),
                            });

                            if (!response.ok) throw new Error('Gagal mengunduh file.');

                            const blob = await response.blob();
                            const url = window.URL.createObjectURL(blob);
                            const a = document.createElement('a');
                            a.href = url;
                            a.download = `laporan_kegagalan_${Date.now()}.xlsx`;
                            document.body.appendChild(a);
                            a.click();
                            a.remove();
                            window.URL.revokeObjectURL(url);
                        } catch (err) {
                            Swal.fire("Gagal Mengunduh", err.message, "error");
                        }
                    };
                    downloadFailures();
                }
            });

        } catch (error) {
            // Jika terjadi error, tutup juga modalnya sebelum menampilkan pesan error
            setModalState({ ...modalState, upload: false });
            Swal.fire("Upload Gagal", error.message, "error");
        } finally {
            setLoading(false);
        }
    };

    const handleExportExcel = () => {
        if (usersList.length === 0) {
            return Swal.fire('Tidak Ada Data', 'Tidak ada data pengguna untuk diekspor.', 'warning');
        }
        const dataToExport = usersList.map(({ id, nama, email, role }) => ({ 'ID Pengguna': id, Nama: nama, Email: email, Role: role }));
        const worksheet = xlsx.utils.json_to_sheet(dataToExport);
        const workbook = xlsx.utils.book_new();
        xlsx.utils.book_append_sheet(workbook, worksheet, 'Daftar Pengguna');
        worksheet['!cols'] = [{ wch: 25 }, { wch: 30 }, { wch: 30 }, { wch: 15 }];
        xlsx.writeFile(workbook, `Daftar_Pengguna_${Date.now()}.xlsx`);
    };
    
    const columnsTable = [{ header: 'ID', accessor: 'id' }, { header: 'Nama', accessor: 'nama' }, { header: 'Email', accessor: 'email' }, { header: 'Role', accessor: 'role' }, { header: 'Aksi', accessor: 'aksi' }];
    const currentUser = getCurrentUser();

    return (
        <AppLayout page="Semua Pengguna" title="Pengguna">
            <div className="flex flex-col gap-5">
                <Table
                    columns={columnsTable}
                    data={usersList.map(user => ({
                        ...user,
                        aksi: (currentUser && user.email === currentUser.email) ? (
                            <Link to="/admin/profil" className="text-blue-600 hover:underline font-semibold">Profil Saya</Link>
                        ) : (
                            <MoreButton items={[
                                <button key="edit" className="px-4 py-2 text-left w-full hover:bg-gray-100" onClick={() => { setSelectedUser(user); setModalState({ ...modalState, edit: true }); }}>Edit</button>,
                                <button key="hapus" className="px-4 py-2 text-left w-full hover:bg-red-100 text-red-600" onClick={() => handleDeleteUser(user)}>Hapus</button>,
                            ]} />
                        )
                    }))}
                    loading={loading}
                    rowsPerPage={5}
                    optionsField={
                        <div className="flex gap-2">
                            <Button text="Tambah Pengguna" onClick={() => setModalState({ ...modalState, add: true })} icon={<PersonAddOutlined />} />
                            <Button text="Upload Dokumen" onClick={() => setModalState({ ...modalState, upload: true })} icon={<FileUploadOutlined />} variant="secondary" />
                            <Button text="Export Excel" onClick={handleExportExcel} icon={<FileDownloadOutlined />} variant="success" />
                        </div>
                    }
                />
            </div>

            {/* Modal Tambah Pengguna */}
            {modalState.add && (
                <FormModal onClose={() => setModalState({ ...modalState, add: false })} onSubmit={formAdd.handleSubmit(handleAddUser)}>
                    <h1 className="text-xl font-bold">Tambah Pengguna Baru</h1>
                    <Controller name="nama" control={formAdd.control} rules={{ required: "Nama wajib diisi" }} render={({ field, fieldState }) => ( <MainInput {...field} errorMsg={fieldState.error?.message} text="Nama Pengguna" /> )}/>
                    <Controller name="email" control={formAdd.control} rules={{ required: "Email wajib diisi" }} render={({ field, fieldState }) => ( <MainInput {...field} errorMsg={fieldState.error?.message} text="Email" /> )}/>
                    <Controller name="role" control={formAdd.control} rules={{ required: "Role wajib dipilih" }} render={({ field, fieldState }) => ( <MainSelect {...field} errorMsg={fieldState.error?.message} text="Role" options={[{ value: "admin", label: "Admin" }, { value: "user", label: "User" }]}/> )}/>
                    <Controller name="password" control={formAdd.control} rules={{ required: "Password wajib diisi", minLength: { value: 6, message: 'Minimal 6 karakter' } }} render={({ field, fieldState }) => ( <PasswordInput {...field} text="Password" errorMsg={fieldState.error?.message} /> )}/>
                    <Controller name="confirmPassword" control={formAdd.control} rules={{ required: "Konfirmasi wajib diisi", validate: value => value === formAdd.getValues('password') || 'Password tidak cocok' }} render={({ field, fieldState }) => ( <PasswordInput {...field} text="Konfirmasi Password" errorMsg={fieldState.error?.message} /> )}/>
                    <Button type="submit" isLoading={loading} text="Simpan" />
                </FormModal>
            )}

            {/* Modal Edit Pengguna */}
            {modalState.edit && (
                <FormModal onClose={() => setModalState({ ...modalState, edit: false })} onSubmit={formEdit.handleSubmit(handleUpdateUser)}>
                    <h1 className="text-xl font-bold">Ubah Data Pengguna</h1>
                    <Controller name="nama" control={formEdit.control} rules={{ required: "Nama wajib diisi" }} render={({ field, fieldState }) => ( <MainInput {...field} errorMsg={fieldState.error?.message} text="Nama Pengguna" /> )}/>
                    <Controller name="email" control={formEdit.control} rules={{ required: "Email wajib diisi" }} render={({ field, fieldState }) => ( <MainInput {...field} errorMsg={fieldState.error?.message} text="Email" /> )}/>
                    <Controller name="role" control={formEdit.control} rules={{ required: "Role wajib dipilih" }} render={({ field, fieldState }) => ( <MainSelect {...field} errorMsg={fieldState.error?.message} text="Role" options={[{ value: "admin", label: "Admin" }, { value: "user", label: "User" }]}/> )}/>
                    <Controller name="newPassword" control={formEdit.control} rules={{ minLength: { value: 6, message: 'Minimal 6 karakter' } }} render={({ field, fieldState }) => ( <PasswordInput {...field} text="Password Baru (Opsional)" errorMsg={fieldState.error?.message} /> )}/>
                    <Controller name="confirmPassword" control={formEdit.control} rules={{ validate: value => value === formEdit.getValues('newPassword') || 'Password tidak cocok' }} render={({ field, fieldState }) => ( <PasswordInput {...field} text="Konfirmasi Password" errorMsg={fieldState.error?.message} /> )}/>
                    <Button type="submit" isLoading={loading} text="Simpan Perubahan" />
                </FormModal>
            )}

            {/* Modal Upload Dokumen */}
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
                            <input type="file" accept=".xlsx,.xls" onChange={handleFileUploadChange} className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-medium file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100" />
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
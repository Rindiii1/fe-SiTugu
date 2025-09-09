import React, { useRef, useEffect } from 'react';
import CloseOutlinedIcon from '@mui/icons-material/CloseOutlined';

export const FormModal = ({ children, onClose, onSubmit }) => {
    const modalRef = useRef();

    useEffect(() => {
        const handleClickOutside = (event) => {
            const isClickInsideModal = modalRef.current && modalRef.current.contains(event.target);
            const isSwalElement = event.target.closest('.swal2-container');
            const isToastElement = event.target.closest('.Toastify__toast-container');

            if (!isClickInsideModal && !isSwalElement && !isToastElement) {
                onClose?.();
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [onClose]);

    return (
        <div className="fixed inset-0 z-[998] flex items-center justify-center bg-black bg-opacity-70 p-4">
            <div
                ref={modalRef}
                // Baris ini membatasi tinggi modal dan mengaturnya menjadi flex container
                className="relative w-full max-w-2xl rounded-lg bg-white p-6 shadow-xl flex flex-col max-h-[90vh]"
            >
                {/* Tombol X */}
                <button
                    onClick={onClose}
                    className="absolute top-3 right-3 rounded-full p-1 text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-800"
                >
                    <CloseOutlinedIcon />
                </button>

                {/* Baris ini membuat konten di dalam form bisa di-scroll jika panjang */}
                <form 
                    onSubmit={onSubmit} 
                    className="flex flex-col items-start gap-4 overflow-y-auto pr-2"
                >
                    {children}
                </form>
            </div>
        </div>
    );
};
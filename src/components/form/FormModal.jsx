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
        <div className="overflow-y-auto py-16 fixed top-0 left-0 w-screen h-screen z-[998] bg-black bg-opacity-70 flex justify-center items-start">
            <div
                ref={modalRef}
                className="relative bg-white rounded-md p-6 max-w-2xl w-11/12 sm:w-4/5 md:w-2/3 lg:w-full shadow-lg"
            >
                {/* Tombol X */}
                <button
                    onClick={onClose}
                    className="absolute top-2 right-2 text-gray-600 hover:text-gray-900"
                >
                    <CloseOutlinedIcon />
                </button>

                {/* Konten Form */}
                <form onSubmit={onSubmit} className="flex flex-col items-start gap-4">
                    {children}
                </form>
            </div>
        </div>
    );
};

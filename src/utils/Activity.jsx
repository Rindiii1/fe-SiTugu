import { CONFIG } from "../config/main.config"

// Type: [profil, survei, anggota, data]

export const AddActivity = ({ title, desc, type = "data" }) => {
    const maxItems = 10;

    const getFormattedDate = () => {
        const now = new Date();
        const formatted = now.toLocaleString('id-ID', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
        });
        return formatted;
    };

    const newItem = {
        title,
        desc,
        date: getFormattedDate(),
        type,
    };


    try {
        if (!CONFIG?.LAST_ACT) {
            console.error("❌ CONFIG.LAST_ACT tidak terdefinisi!");
            return;
        }

        const rawExisting = localStorage.getItem(CONFIG.LAST_ACT);

        const existing = JSON.parse(rawExisting) || [];

        const updated = [newItem, ...existing].slice(0, maxItems);

        localStorage.setItem(CONFIG.LAST_ACT, JSON.stringify(updated));
    } catch (error) {
        console.error("❌ Gagal menyimpan aktivitas:", error.message);
        console.error(error);
    }
};


export const GetAllActivity = () => {
    try {
        return JSON.parse(localStorage.getItem(CONFIG.LAST_ACT)) || [];
    } catch {
        return [];
    }
};

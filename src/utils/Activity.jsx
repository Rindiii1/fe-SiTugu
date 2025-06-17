import { CONFIG } from "../config/main.config"

export const AddActivity = ({ title, desc, type = "data" }) => {
    const maxItems = 6;

    const getFormattedDate = () => {
        const now = new Date();
        return now.toLocaleString('id-ID', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
        });
    };

    const newItem = {
        title,
        desc,
        date: getFormattedDate(),
        type,
    };

    try {
        const existing = JSON.parse(localStorage.getItem(CONFIG.LST_ACT)) || [];

        const updated = [newItem, ...existing].slice(0, maxItems);

        localStorage.setItem(CONFIG.LAST_ACT, JSON.stringify(updated));
    } catch (error) {
        console.error('Gagal menyimpan aktivitas:', error);
    }
};


export const GetAllActivity = () => {
    try {
        return JSON.parse(localStorage.getItem(CONFIG.LST_ACT)) || [];
    } catch {
        return [];
    }
};

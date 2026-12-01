import { addEntry } from '../utils/leaderboardRules';

const STORAGE_KEY = 'palabras-encadenadas-leaderboard';

export const getLeaderboard = () => {
    try {
        const stored = JSON.parse(localStorage.getItem(STORAGE_KEY));
        return Array.isArray(stored) ? stored : [];
    } catch {
        // si el storage no está disponible arranca vacío
        return [];
    }
};

export const addScore = (entry) => {
    const entries = addEntry(getLeaderboard(), entry);

    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
    } catch {
        // si no se puede guardar, el juego sigue funcionando igual
    }

    return entries;
};
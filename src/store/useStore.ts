import { create } from "zustand";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Repair } from "../types/Repair";

interface User {
    username: string;
}

interface AppState {
    user: User | null;
    login: (username: string) => void;
    logout: () => void;

    darkMode: boolean;
    toggleDarkMode: () => void;

    sessionOnly: boolean;
    toggleSessionOnly: () => void;

    repairs: Repair[];
    setRepairs: (repairs: Repair[]) => void;
    addRepair: (repair: Repair) => void;
    deleteRepair: (id: number) => void;

    loadFromStorage: () => Promise<void>;
    saveToStorage: () => Promise<void>;
}

export const useStore = create<AppState>((set, get) => ({
    user: null,
    login: (username) => set({ user: { username } }),
    logout: () => set({ user: null }),

    darkMode: false,
    toggleDarkMode: () => set((s) => ({ darkMode: !s.darkMode })),

    sessionOnly: false,
    toggleSessionOnly: () => set((s) => ({ sessionOnly: !s.sessionOnly })),

    repairs: [] as Repair[],
    setRepairs: (repairs) => set({ repairs }),
    addRepair: (repair) =>
        set((s) => ({ repairs: [repair, ...s.repairs] })),
    deleteRepair: (id) =>
        set((s) => ({ repairs: s.repairs.filter(r => r.id !== id) })),

    loadFromStorage: async () => {
        const data = await AsyncStorage.getItem("app_state");
        if (data) {
            const parsed = JSON.parse(data);
            set(parsed);
        }
    },

    saveToStorage: async () => {
        const { sessionOnly, ...rest } = get();

        if (sessionOnly) return;

        await AsyncStorage.setItem("app_state", JSON.stringify(rest));
    },
}));
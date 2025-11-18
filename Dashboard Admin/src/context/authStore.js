import { create } from 'zustand';

export const useAuthStore = create((set) => ({
    admin: null,
    token: localStorage.getItem('adminToken') || null,
    isLoggedIn: !!localStorage.getItem('adminToken'),

    setAdmin: (admin, token) => {
        localStorage.setItem('adminToken', token);
        set({ admin, token, isLoggedIn: true });
    },

    logout: () => {
        localStorage.removeItem('adminToken');
        set({ admin: null, token: null, isLoggedIn: false });
    },

    setToken: (token) => {
        localStorage.setItem('adminToken', token);
        set({ token, isLoggedIn: !!token });
    },
}));

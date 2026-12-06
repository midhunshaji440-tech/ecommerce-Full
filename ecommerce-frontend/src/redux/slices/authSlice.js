
import { createSlice } from '@reduxjs/toolkit';

const clearSavedSession = () => {
    try {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
    } catch {
        // Storage can be unavailable in private or restricted browser contexts.
    }
};

const readSavedSession = () => {
    try {
        const token = localStorage.getItem('token');
        const rawUser = localStorage.getItem('user');
        const user = rawUser ? JSON.parse(rawUser) : null;

        if (!token || !user || typeof user !== 'object' || Array.isArray(user)) {
            clearSavedSession();
            return { user: null, token: null };
        }

        return { user, token };
    } catch {
        clearSavedSession();
        return { user: null, token: null };
    }
};

const { user: savedUser, token: savedToken } = readSavedSession();

const authSlice = createSlice({
    name: 'auth',

    initialState: {
        user: savedUser,
        token: savedToken,
        isAuthenticated: !!savedToken && !!savedUser,
    },

    reducers: {
        loginSuccess: (state, action) => {
            state.user = action.payload.user;
            state.token = action.payload.token;
            state.isAuthenticated = true;
        },

        logout: (state) => {
            state.user = null;
            state.token = null;
            state.isAuthenticated = false;
        },
    },
});

export const { loginSuccess, logout } = authSlice.actions;

export default authSlice.reducer;

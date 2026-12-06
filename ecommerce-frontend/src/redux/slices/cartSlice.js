
import { createSlice } from '@reduxjs/toolkit';

const cartSlice = createSlice({
    name: 'cart',

    initialState: { items: (() => { try { return JSON.parse(localStorage.getItem('cart') || '[]'); } catch { return []; } })() },

    reducers: {
        addToCart: (state, action) => {
            const product = action.payload;

            const existingItem = state.items.find(
                item => item._id === product._id
            );

            if (existingItem && existingItem.quantity < product.stock) {
                existingItem.quantity += 1;
            } else if (!existingItem && product.stock > 0) {
                state.items.push({
                    ...product,
                    quantity: 1,
                });
            }
        },

        removeFromCart: (state, action) => {
            state.items = state.items.filter(
                item => item._id !== action.payload
            );
        },

        updateQuantity: (state, action) => {
            const { id, quantity } = action.payload;

            const item = state.items.find(
                item => item._id === id
            );

            if (item && quantity > 0 && quantity <= item.stock) {
                item.quantity = quantity;
            }
        },

        clearCart: (state) => {
            state.items = [];
        },
    },
});

export const {
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
} = cartSlice.actions;

export default cartSlice.reducer;


import { createSlice } from '@reduxjs/toolkit'

const initialState = {
    items: [],
}

const cartSlice = createSlice({
    name: 'cart',
    initialState,
    reducers: {
        addToCart: (state, action) => {
            const product = action.payload

            const existingItem = state.items.find(
                item => item.id === product.id
            )

            if (existingItem) {
                if (existingItem.quantity < product.stock_quantity) {
                    existingItem.quantity += 1
                }
            } else {
                if (product.stock_quantity > 0) {
                    state.items.push({
                        ...product,
                        quantity: 1,
                    })
                }
            }
        },

        increaseQuantity: (state, action) => {
            const item = state.items.find(
                item => item.id === action.payload
            )

            if (item && item.quantity < item.stock_quantity) {
                item.quantity += 1
            }
        },

        decreaseQuantity: (state, action) => {
            const item = state.items.find(
                item => item.id === action.payload
            )

            if (item && item.quantity > 1) {
                item.quantity -= 1
            }
        },

        removeFromCart: (state, action) => {
            state.items = state.items.filter(
                item => item.id !== action.payload
            )
        },

        clearCart: (state) => {
            state.items = []
        },
    },
})

export const {
    addToCart,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    clearCart,
} = cartSlice.actions

export default cartSlice.reducer

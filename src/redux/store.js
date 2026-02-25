import {configureStore} from '@reduxjs/toolkit'
import cartReducer from './slice'
import productsReducer from './apiSlice'

const store = configureStore({
    reducer: {
        cart: cartReducer,
<<<<<<< HEAD
        products: productsReducer
=======
        products: productsReducer,
>>>>>>> a20c2f4 (Added item's quantity, Subtotal feature, created home page)
    }
})

export default store
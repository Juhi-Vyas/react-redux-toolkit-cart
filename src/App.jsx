import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Header from './Header'
import Cart from './Cart'
import Products from './Products'
import { useDispatch } from 'react-redux'
import { clearCart } from './redux/slice'
<<<<<<< HEAD
=======
import { BrowserRouter, Route, Routes } from 'react-router'
import CartPage from './CartPage'
import HomePage from './HomePage'
>>>>>>> a20c2f4 (Added item's quantity, Subtotal feature, created home page)

function App() {

  const dispatch = useDispatch();

  return (
    <>
      <Header/>
<<<<<<< HEAD
      {/* <button className='clear-cart' onClick={()=>dispatch(clearCart())}>Clear</button> */}
      <Products/>
=======

      <Routes>
        <Route path='/' element={<HomePage/>}/>
        <Route path="/products" element={<Products/>}/>
        <Route path="/cart" element={<CartPage/>}/>
      </Routes>
      
      </BrowserRouter>
>>>>>>> a20c2f4 (Added item's quantity, Subtotal feature, created home page)
    </>
  )
}

export default App

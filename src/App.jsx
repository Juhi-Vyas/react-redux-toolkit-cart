import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Header from './Header'
import Cart from './Cart'
import Products from './Products'
import { useDispatch } from 'react-redux'
import { clearCart } from './redux/slice'

function App() {

  const dispatch = useDispatch();

  return (
    <>
      <Header/>
      {/* <button className='clear-cart' onClick={()=>dispatch(clearCart())}>Clear</button> */}
      <Products/>
    </>
  )
}

export default App

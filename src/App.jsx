import './App.css'
import Header from './Header'
import Products from './Products'
import CartPage from './CartPage'
import HomePage from './HomePage'
import { BrowserRouter, Route, Routes } from 'react-router'

function App() {

  return (
    <BrowserRouter>
      <Header/>

      <Routes>
        <Route path='/' element={<HomePage/>}/>
        <Route path="/products" element={<Products/>}/>
        <Route path="/cart" element={<CartPage/>}/>
      </Routes>

    </BrowserRouter>
  )
}

export default App
import React, { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar/Navbar'
import Home from './pages/Home/Home'
import Cart from './pages/Cart/Cart'
import PlaceOrder from './pages/PlaceOrder/PlaceOrder'
import Footer from './components/Footer/Footer'
import Login from './components/login/Login'

const App = () => {
  const [showLogin,setShowLogin] = useState(false)
  const [search, setSearch] = useState('')
  return (
    <>
    {showLogin && <Login setShowLogin={setShowLogin}/>}
    <div className='app'>
      <Navbar setShowLogin = {setShowLogin} setSearch={setSearch}/>
      <Routes>
        <Route path='/' element={<Home search={search} setSearch={setSearch}/>}/>
        <Route path='/cart' element={<Cart/>}/>
        <Route path='/placeorder' element={<PlaceOrder/>}/>
      </Routes>
    </div>
     <Footer/>
     </>
  )
}

export default App

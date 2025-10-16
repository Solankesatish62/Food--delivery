import React, { useState } from 'react'
import './Navbar.css'
import { assets } from '../../assets/assets'
import { Link } from 'react-router-dom'

const Navbar = ({setShowLogin, setSearch}) => {
  const [menu, setMenu] = useState("Home")
  const [showSearch, setShowSearch] = useState(false)
  const [mobileMenu, setMobileMenu] = useState(false)
  return (
    <div className='navbar'>
       <img src = {assets.logo} alt = " " className='logo'/>
       <ul className={`navbar-menu ${mobileMenu ? 'active' : ''}`}>
        <Link to= '/' onClick={() => {setMenu("Home"); setMobileMenu(false)}} className={menu==="Home"?"active": " "}>Home</Link>
        <a href='#explore-menu' onClick={() => {setMenu("Menu"); setMobileMenu(false)}} className={menu==="Menu"?"active": " "}>Menu</a>
        <a href='#app-download' onClick={() => {setMenu("Mobile-App"); setMobileMenu(false)}} className={menu==="Mobile-App"?"active": " "}>Mobile-App</a>
        <a href='#footer' onClick={() => {setMenu("Contact Us"); setMobileMenu(false)}} className={menu==="Contact Us"?"active": " "}>Contact Us</a>
       </ul>
         <div className='navbar-right'>
            <img src= {assets.search_icon} alt = " " onClick={() => setShowSearch(!showSearch)}/>
            {showSearch && <input type="text" placeholder="Search dishes..." onChange={(e) => setSearch(e.target.value)} />}
            <div className='navbar-search-icon'>
              <img src= {assets.basket_icon} alt = " "/>
              <div className='dot'></div>
            </div>

            <div className='navbar button'>
              <button onClick={()=>setShowLogin(true)}>sign in</button></div>
            <div onClick={() => setMobileMenu(!mobileMenu)} className='hamburger'>
              <span></span>
              <span></span>
              <span></span>
            </div>

         </div>

    </div>
  )
}

export default Navbar
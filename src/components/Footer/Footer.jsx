import React from 'react'
import './Footer.css'
import { assets } from '../../assets/assets'

const Footer = () => {
  return (
    <div className='footer' id='footer'>
        <div className="footer-content">
            <div className='footer-content-left'>
                <img src={assets.logo} alt=''/>
                <p>A FoodTech company leverages technology and innovation to transform the way food is produced, delivered, and consumed. By combining cutting-edge software, data analytics, and modern supply chain solutions, FoodTech companies aim to enhance efficiency, convenience, and sustainability in the food industry.</p>
                <div className='footer-socials-icons'>
                    <img src={assets.facebook_icon} alt=''/>
                    <img src={assets.twitter_icon} alt=''/>
                    <img src={assets.linkedin_icon} alt=''/>
                </div>
                
            </div>
            <div className='footer-content-center'>
                <h2>COMPANY</h2>
                <ul>
                    <li>Home</li>
                    <li>About Us</li>
                    <li>Delivery</li>
                    <li>Privacy Policy</li>                               
                </ul>
            </div>
            <div className='footer-content-right'>
                <h2>GET IN TOUCH</h2>
                <ul>
                    <li>8767117768</li>
                    <li>solankesatish62@gmail.com</li>
                </ul>
            </div>
        </div>
        <hr/>
        <p className='footer-copyright'>Copyright © 2024 Foodie. All rights reserved.</p>
    </div>
  )
}

export default Footer
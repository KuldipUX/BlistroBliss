import React from 'react'
import './Navbar.css'
import logo from '../assets/japanese-food.png';
import { Link } from 'react-router-dom';
import { IoCallOutline } from "react-icons/io5";
import { CiMail } from "react-icons/ci";
import { NavLink } from "react-router-dom";
function Navbar() {
    return (

        <>
            <div className="nav-container">
                <div className="nav-top">
                    <div className='l'><IoCallOutline className="call-icon" />(414) 857 - 0107</div>
                    <div className='l'><CiMail  className="call-icon"/>yummy@bistrobliss</div>
                </div>
          
                <div className="nav-bottom">
                    <div className='logo_text'>
                    <img src={logo} alt="Logo" className='logo' />
                    <span className="logo-text">Blister_Bliss</span>
                    </div><div className="menu">
                        <Link to="/">Home</Link>
                        <Link to="/about">About</Link>
                        <Link to="/menu">Menu</Link>
                        <Link to="/pages">Pages</Link>
                        <Link to="/contact">Contact</Link>
                    </div>
                    <div className="btn">
                       <Link to="/Book">  <button> Book a Table</button></Link>
                    </div>
                </div>
              
            </div>


        </>
    )
}

export default Navbar
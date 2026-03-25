import React from 'react'
import './Footer.css'
import white_logo from '../assets/white.png'
import twitter from '../assets/1 (6).png'
import facebook from '../assets/2 (9).png'
import insta from '../assets/3 (5).png'
import Github from '../assets/4 (4).png'
function Footer() {
  return (
    <div className='footer'>
        <div className="footer_parent_child">
            <div  className='left_side'>
       <div className='ll'> <img src={white_logo} alt=""/>
        <h4>Bistro-Bliss</h4></div>
        <p>In the new era of technology we look a in the future with certainty and pride to for our company and.</p>
        <div className='icons'>
            <img src={twitter} alt=""/>
             <img src={facebook} alt=""/>
              <img src={insta} alt=""/>
               <img src={Github} alt=""/>
        </div>
        </div>
    
    </div>
    </div>
  )
}

export default Footer
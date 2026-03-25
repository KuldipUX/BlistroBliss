import React from 'react'
import './Home.css'
import Bg from '../../assets/bg.png'
import tea from '../../assets/tea 1.png'
import dish from '../../assets/Vector (3).png'
import drinks from '../../assets/Vector (4).png'
import cake from '../../assets/Group.png'
import cont from '../../assets/image.png'
import Footer from '../../components/Footer'
function Home() {
  return (
    <>
      <div>
        <div className="landing_page">
          <img src={Bg} alt='img' className='Bg' />
          <div className="over_img_text">
            <div className="t1">Best food for
              your taste</div>
            <div className="t2">Discover delectable cuisine and unforgettable moments in our welcoming, culinary haven.
              
            </div>
            <div className="t3">
              <button id='BOOK'>Book A Table</button>
              <button id='EXPLORE'>Explore Menu</button>
            </div>
            
          </div>
        </div>
        <div className="Browse_Menu">
          <div className="Browse_head_menu">Browse Our Menu</div>
          <div className="Cards">
           
            <div className="icon_parent">
              <div className="icon_circle"><img src={tea} alt="tea" className='icon-'/>
              </div>
              <div className='Card_Content_heading'><h2>Breakfast</h2></div>
                  
              </div>
             
            <div className="icon_parent">
              <div className="icon_circle"><img src={dish} alt="dish" className='icon-'/></div>
              <div className='Card_Content_heading'><h2>Breakfast</h2></div>
            </div>
            <div className="icon_parent">
              <div className="icon_circle"><img src={drinks} alt="drinks" className='icon-'/></div>
              <div className='Card_Content_heading'><h2>Breakfast</h2></div>
            </div>
            <div className="icon_parent">
              <div className="icon_circle"><img src={cake} alt="cake" className='icon-'/></div>
              <div className='Card_Content_heading'><h2>Breakfast</h2></div>
            </div>
            
          </div>
        </div>
        <div className='Homepage_continuation'>
          <div className='contt'>
            <img src={cont} alt="" className='cont'/>
            <div className='Visit'><h5>Come and visit us</h5></div>
          </div>
          <div className='health_food'>
            <h2>We provide healthy food for your family.</h2>
            <p>Our story began with a vision to create a unique dining experience that merges fine dining, exceptional service, and a vibrant ambiance. Rooted in city's rich culinary culture, we aim to honor our local roots while infusing a global palate.</p>
          <p>At place, we believe that dining is not just about food, but also about the overall experience. Our staff, renowned for their warmth and dedication, strives to make every visit an unforgettable event.</p>
          <button>More About Us</button>
          </div>
        </div>














      </div>
      <Footer/>

    </>
  )
}

export default Home
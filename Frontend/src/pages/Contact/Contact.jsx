import React, { useState, useContext } from 'react';
import './Contact.css'
 
import { dataContext } from '../../UserContext/UserContext'
import Footer from '../../components/Footer';
import axios from "axios"
function Contact() {
  let {serverUrl} = useContext(dataContext)
  let [Name,setName] = useState(null)
  let [subject,setSubject] = useState(null)
  let [Message,setMessage] = useState(null)
  let [email,setEmail] = useState()

  const handleContactUs = async (e)=>{
  e.preventDefault()
  try {
    let data = await axios.post(serverUrl + "/api/contactus",{
      Name,
      subject,
      Message,
      email
    },{withCredentials:true})
    console.log(data);
  } catch (error) {
    console.log(error.message);
  }
  }
  return (
    <>
    <div className='Contact_Us_page'>
      <div className="Contact">Contact Us</div>
      <p>We consider all the drivers of change gives you the components you need to change to create a truly happens.</p>
    <div className="form-container">
       <form className="contact-form" onSubmit={handleContactUs}>
            <div className="row">
        <div className="form-group-1">
          <label for="name">Name</label>
          <input type="text" id="name" placeholder="Enter your name" value={Name} onChange={(e)=>setName(e.target.value)}/>
        </div>
        
        <div className="form-group-2">
          <label for="email">Email</label>
          <input type="text" id="email" placeholder="Enter your email" value={email} onChange={(e)=>setEmail(e.target.value)}/>
        </div>
            </div>
            <div className="form-group">
        <label for="subject">Subject</label>
        <input type="text" className="subject" placeholder="Write a subject" value={subject} onChange={(e)=>setSubject(e.target.value)}/>
      </div>
      <div className="form-group">
        <label for="message">Message</label>
        <textarea id="message" rows="5" placeholder="Write your message" value={Message} onChange={(e)=>setMessage(e.target.value)} ></textarea>
      </div>
     <div className="form-group">
        <button type="submit" className="send-btn">Send</button>
     </div>
       

       </form>
       
    </div>
    <Footer/>
    </div>
    
    
    </>
  )
}

export default Contact
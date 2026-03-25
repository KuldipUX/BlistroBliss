import React from 'react'
import './Book.css'
import { useState } from 'react'
import { dataContext } from '../../UserContext/UserContext'
import { useContext } from 'react'
import Footer from '../../components/Footer'
 import axios from 'axios'
function Book() {
   let {serverUrl} = useContext(dataContext)
  let [date,setDate] =useState("")
  let [time,setTime] =useState("")
  let [Name,setName] =useState("")
  let [PhoneNo,setPhoneNo] =useState("")
  let [NumberOfPerson,setNumberofPerson] = useState("")

   const handleReservation = async (e)=>{
  e.preventDefault()
  try {
     let personsValue = NumberOfPerson === "more" ? 10 : Number(NumberOfPerson);
    let data = await axios.post(`${serverUrl}/api/bookTable`, {
      date,
      time,
      Name,
      PhoneNo:Number(PhoneNo),
      NumberOfPerson:personsValue
    },{withCredentials:true})
    console.log(data);
  } catch (error) {
    console.log(error.message);
  }
  }

  return (
    <>
      <div className='Reserve_page'>
        <div className="Book_a_table_container">
          <div className="Book_Table_heading">Book A Table</div>
          <p>We consider all the drivers of change gives you the components you need to change to create a truly happens.</p>
        </div>
        <div className="form_Booking">
          <form className='form_content' onSubmit={handleReservation}>
            <div className="grp-1">
              <div className='date'>
                <label htmlFor="date">Date</label>
                <input type='date' name='date' id='date'  value={date} onChange={(e)=>setDate(e.target.value)}/>
              </div>
              <div className='time'>
                <label htmlFor="time">Select Time</label>
                <input type="time" id="time" name="time" className="time-input" value={time} onChange={(e)=>setTime(e.target.value)} />
              </div>

            </div>
            <div className='grp-2'>
              <div className="name_field">
                <label htmlFor='name'>Name</label>
                <input type='text' placeholder='Enter your name' value={Name} onChange={(e)=>setName(e.target.value)}></input>
              </div>
              <div className="phone_number_field">
                <label htmlFor='Phone'>Phone</label>
                <input type='number' placeholder='X-XXXXXX-X' value={PhoneNo} onChange={(e)=>setPhoneNo(e.target.value)}></input>
              </div>
            </div>
            <div className="grp-3">
              <div className="total_person_container">
                
                <label htmlFor="persons">Number of Persons</label>
                <select id="persons" name="persons" value={NumberOfPerson} onChange={(e)=>setNumberofPerson(e.target.value)}>
                  <option value="">Select</option>
                  <option value="1">1 Person</option>
                  <option value="2">2 Persons</option>
                  <option value="3">3 Persons</option>
                  <option value="4">4 Persons</option>
                  <option value="5">5 Persons</option>
                  <option value="6">6 Persons</option>
                  <option value="7">7 Persons</option>
                  <option value="8">8 Persons</option>
                  <option value="9">9 Persons</option>
                  <option value="more">More than 9</option>
                </select>
              </div>
            </div>
            <div className="grp-3">
              <button type="submit" className="send-btn">Book A Table</button>
            </div>
          </form>
        </div>

<Footer/>
      </div>


    </>
  )
}

export default Book
import React, { useState } from 'react'
import { useDispatch } from "react-redux"
import { useNavigate } from "react-router-dom"
import { addDetails } from "../store/DetailsSlice"
import "../App.css"

const Home = () => {
  const [pincode, setPincode] = useState("")
  const dispatch = useDispatch()
  const navigate = useNavigate()

  async function GetData() {
  try {
    const response = await fetch(`https://api.postalpincode.in/pincode/${pincode}`)
    const data = await response.json()

    const postOffices = data[0].PostOffice
    console.log(postOffices);
    

    if (!postOffices) {
      alert("Invalid Pincode")
      return
    }

    dispatch(addDetails(postOffices))
     navigate(`/${pincode}`)

  } catch (error) {
    console.log("Error found", error);
  }
}

  return (
    <>
      <div>
        <h1>Enter Pincode</h1>
        <input
          type="text"
          placeholder='Pincode'
          value={pincode}
          onChange={(e) => setPincode(e.target.value)}
        />
      </div>

      <div>
        <button onClick={GetData}>Lookup</button>
      </div>
    </>
  )
}

export default Home
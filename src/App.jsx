import React, { useEffect, useState } from 'react'
import image1 from "./assets/image1.png"
import image2 from "./assets/image2.png"
import image3 from "./assets/image3.png"
import axios from "axios"
export default function App() {

  const URL = "https://hello-world-2fc07-default-rtdb.asia-southeast1.firebasedatabase.app/updates"

  const places = [
    {
      id: 1,
      name: "Dushanbe",
      country: "Tajikistan",
      cost: "300$",
      image: image1
    },
    {
      id: 2,
      name: "Paris",
      country: "France",
      cost: "500$",
      image: image2
    }, {
      id: 3,
      name: "London",
      country: "UK",
      cost: "700$",
      image: image3
    }
  ]
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [destination, setDestination] = useState("")
  const [bookings, setBookings] = useState([])

  const getBookings = async () => {
    try {
      const res = await axios.get(`${URL}.json`)
      const data = Object.entries(res.data || {}).map((id, value) => ({
        id,
        ...value
      }))
      setBookings(data)
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    getBookings()
  }, [])


  return (

    <div>

    </div>
  )
}

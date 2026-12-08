import React, { useEffect, useState } from 'react'
import image1 from "./assets/image1.png"
import image2 from "./assets/image2.png"
import image3 from "./assets/image3.png"
import image4 from "./assets/image4.png"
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

  const addBooking = async (e) => {
    e.preventDefault()

    if (!name.trim || !email.trim || !destination.trim) {
      alert("Please fill all fields!")
      return
    }

    try {
      await axios.post(`${URL}.json`, {
        name,
        email,
        destination
      })

      setName("")
      setEmail("")
      setDestination("")
      getBookings()

      alert("You've already booked!")
    }
    catch (error) {
      console.log(error);
    }
  }

  const deleteBooking = async (id) => {
    try {
      await axios.delete(`${URL}/${id}.json`)
      getBookings()

    } catch (error) {
      console.log(error);

    }
  }


  return (

    <div className='h-screen bg-black text-white'>
      <nav className="flex items-center justify-between px-8 md:px-16 py-6">
        <h1 className="text-2xl font-bold tracking-wide">
          Dream<span className="text-orange-500">Trip.</span>
        </h1>
        <div className="hidden md:flex gap-8 text-sm font-medium">
          <a href="#home">Home</a>
          <a href="#destinations">Destinations</a>
          <a href="#booking">Book a trip</a>
          <a href="#bookings">My bookings</a>
        </div>
        <a href="#booking" className="bg-neutral-800 text-white px-5 py-3 rounded-full text-sm hover:bg-orange-500 transition">Get Started</a>
      </nav>

      <section id="home" className="px-8 md:px-16 py-16 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <p className="text-orange-500 font-semibold mb-4 tracking-widest text-sm">EXPLORE THE WORLD</p>
          <h1 className="text-5xl md:text-7xl font-bold leading-tight">Discover your next <span className="text-orange-500">adventure.</span></h1>
          <p className="text-gray-500 mt-6 leading-7 max-w-md">Travel is more than visiting places. It's about creating memories,discovering cultures and experiencing the beauty of our world.</p>
          <a href="#destinations" className="inline-block mt-8 bg-orange-500 text-white px-8 py-4 rounded-full hover:bg-orange-600 transition">Explore destinations →</a>
        </div>
      </section>

      <div className="relative">
        <img src={image4} alt="" className="w-full h-130 object-cover object-center rounded-3xl" />
        <div className="absolute bottom-5 left-5 bg-white p-4 rounded-2xl shadow-lg">
          <p className="text-sm text-gray-500">Your next journey</p>
          <h3 className="font-bold text-lg">Starts here ✈️</h3>
        </div>
      </div>
    </div>
  )
}

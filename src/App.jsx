import React, { useEffect, useState } from 'react'
import axios from 'axios'
import image1 from "./assets/image1.png"
import image2 from "./assets/image2.png"
import image3 from "./assets/image3.png"
import image4 from "./assets/image4.png"

const URL = "https://hello-world-2fc07-default-rtdb.asia-southeast1.firebasedatabase.app/bookings"

const places = [
  {
    id: 1,
    name: "Maldives",
    country: "Indian Ocean",
    price: "$1200",
    image: image1
  },
  {
    id: 2,
    name: "Paris",
    country: "France",
    price: "$950",
    image: image2
  },
  {
    id: 3,
    name: "Bali",
    country: "Indonesia",
    price: "$850",
    image: image3
  }
]

export default function App() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [destination, setDestination] = useState("")
  const [bookings, setBookings] = useState([])

  const getBookings = async () => {
    try {
      const res = await axios.get(`${URL}.json`)
      const data = Object.entries(res.data || {}).map(([id, value]) => ({
        id,
        ...value
      }))
      setBookings(data)
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    getBookings()
  }, [])

  const addBooking = async (e) => {
    e.preventDefault()
    if (!name || !email || !destination) {
      alert("Please fill in all fields!")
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
      alert("Your trip has been booked!")
    } catch (error) {
      console.log(error)
    }
  }

  const deleteBooking = async (id) => {
    try {
      await axios.delete(`${URL}/${id}.json`)
      getBookings()
    } catch (error) {
      console.log(error)
    }
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <nav className="flex items-center justify-between px-8 md:px-16 py-6">
        <h1 className="text-2xl font-bold tracking-wide">Dream<span className="text-orange-500">Trip.</span></h1>

        <div className="hidden md:flex gap-8 text-sm font-medium">
          <a href="#home" className="hover:text-orange-500">Home</a>
          <a href="#destinations" className="hover:text-orange-500">Destinations</a>
          <a href="#booking" className="hover:text-orange-500">Book a trip</a>
          <a href="#bookings" className="hover:text-orange-500">My bookings</a>
        </div>

        <a href="#booking" className="bg-neutral-800 text-white px-5 py-3 rounded-full text-sm hover:bg-orange-500 transition">Get Started</a>
      </nav>

      <section id="home" className="px-8 md:px-16 py-16 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <p className="text-orange-500 font-semibold mb-4 tracking-widest text-sm">EXPLORE THE WORLD</p>
          <h1 className="text-5xl md:text-7xl font-bold leading-tight">Discover your next <span className="text-orange-500">adventure.</span></h1>

          <p className="text-gray-500 mt-6 leading-7 max-w-md">Travel is more than visiting places. It's about creating memories,
            discovering cultures and experiencing the beauty of our world.</p>

          <a href="#destinations" className="inline-block mt-8 bg-orange-500 text-white px-8 py-4 rounded-full hover:bg-orange-600 transition">Explore destinations →</a>
        </div>

        <div className="relative">
          <img src={image4} alt="" className="w-full h-130 object-cover object-center bg-center rounded-3xl" />
          <div className="absolute bottom-5 left-5 bg-white p-4 rounded-2xl shadow-lg">
            <p className="text-sm text-gray-500">Your next journey</p>
            <h3 className="font-bold text-lg">Starts here ✈️</h3>
          </div>
        </div>
      </section>

      <section id="destinations" className="px-8 py-16">
        <div className="text-center mb-12">
          <p className="text-orange-500 font-semibold tracking-widest text-sm">TOP DESTINATIONS</p>
          <h2 className="text-4xl font-bold mt-3">Popular places</h2>
          <p className="text-gray-500 mt-3">Find the perfect destination for your next trip.</p>
        </div>

        <div className="grid grid-cols-3 gap-8">
          {places.map((place) => (
            <div key={place.id} className="bg-neutral-800 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition">
              <img src={place.image} alt={place.name} className="w-full h-64 object-cover" />
              <div className="p-6">
                <div className="flex justify-between items-center">
                  <h3 className="text-2xl font-bold">{place.name}</h3>
                  <span className="text-orange-500 font-bold">{place.price}</span>
                </div>
                <p className="text-gray-500 mt-2">📍 {place.country}</p>
                <button onClick={() => {
                  setDestination(place.name)
                  document.getElementById("booking").scrollIntoView({
                    behavior: "smooth"
                  })
                }} className="w-full mt-6 bg-[#222] text-white py-3 rounded-xl hover:bg-orange-500 transition">
                  Book Now →</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="booking" className="px-16 py-16">
        <div className="max-w-2xl mx-auto bg-neutral-800 rounded-3xl p-12 shadow-sm">
          <div className="text-center mb-8">
            <p className="text-orange-500 font-semibold tracking-widest text-sm">PLAN YOUR JOURNEY</p>
            <h2 className="text-3xl font-bold mt-3">Book your trip</h2>
            <p className="text-gray-500 mt-2">Fill in the form and start your adventure.</p>
          </div>
          <form onSubmit={addBooking} className="space-y-5">
            <div>
              <label className="block mb-2 font-medium">Your name</label>
              <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Enter your name" className="w-full border border-gray-200 rounded-xl p-4 outline-none focus:border-orange-500" />
            </div>

            <div>
              <label className="block mb-2 font-medium">Email address</label>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Enter your email" className="w-full border border-gray-200 rounded-xl p-4 outline-none focus:border-orange-500" />
            </div>

            <div>
              <label className="block mb-2 font-medium">Choose destination</label>
              <select value={destination} onChange={(e) => setDestination(e.target.value)} className=" bg-black text-white w-full border border-gray-200 rounded-xl p-4 outline-none focus:border-orange-500">
                <option value="">Select a destination</option>
                {places.map((place) => (
                  <option key={place.id} value={place.name}>
                    {place.name}
                  </option>
                ))}
              </select>
            </div>

            <button type="submit" className="w-full bg-orange-500 text-white py-4 rounded-xl font-semibold hover:bg-orange-600 transition">Confirm Booking →</button>
          </form>
        </div>
      </section>

      <section id="bookings" className="px-8 md:px-16 py-16">
        <div className="text-center mb-10">
          <p className="text-orange-500 font-semibold tracking-widest text-sm">YOUR TRAVEL PLANS</p>
          <h2 className="text-4xl font-bold mt-3">My Bookings</h2>
        </div>
        <div className="max-w-3xl mx-auto space-y-4">
          {bookings.map((booking) => (
            <div key={booking.id} className="bg-neutral-800 p-6 rounded-2xl flex flex-col md:flex-row justify-between gap-4 items-start md:items-center shadow-sm">
              <div>
                <h3 className="font-bold text-lg">{booking.name}</h3>
                <p className="text-gray-500">{booking.email}</p>
                <p className="text-orange-500 font-medium mt-1">
                  📍 {booking.destination}
                </p>
              </div>

              <button onClick={() => deleteBooking(booking.id)} className="bg-neutral-700 text-red-500 px-5 py-2 rounded-xl hover:bg-red-500 hover:text-white transition">Delete</button>
            </div>
          ))
          }

        </div>
      </section>

      <footer className="bg-black text-white px-8 md:px-16 py-10 text-center">
        <h2 className="text-2xl font-bold">Dream<span className="text-orange-500">Trip.</span></h2>
        <p className="text-gray-400 mt-3">Explore more. Travel further. Create memories.</p>
        <p className="text-gray-500 text-sm mt-8">© 2026 DreamTrip. All rights reserved.</p>
      </footer>
    </div>
  )
}

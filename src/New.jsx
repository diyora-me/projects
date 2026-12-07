// import { useState } from 'react'
// export default function App() {
//     const [qiymat, setQiymat] = useState(0)
//     const [val, setVal] = [
//         { id: 1, name: "Alice", age: 20 },
//         { id: 2, name: "Alan", age: 20 },
//         { id: 3, name: "Saya", age: 20 },
//         { id: 4, name: "Ben", age: 20 },
//         { id: 5, name: "Scot", age: 20 }
//     ]
//     return (
//         <div>
//             <h1>Hello</h1>
//             <h1>{qiymat}</h1>
//             <button onClick={() => setQiymat(qiymat + 1)}>+</button>
//             <button onClick={() => setQiymat(qiymat - 1)}>-</button>
//             <ul>
//                 {val.map((item) => (
//                     <li key={item.id}>{item.name} - {item.age}</li>
//                 ))}
//             </ul>
//         </div>
//     )
// }







// import Header from "../header"
// import Div from "./box"
// import { useState } from "react"
// function App() {
//   return (
//     <div>
//       <Header />
//       <hr />
//       <div className="box">
//         <h1>Hello everyone</h1>
//         <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. <br /> Impedit dignissimos magnam quas cumque corporis tempora exercitationem consequatur pariatur quis aliquam.</p>
//         <Div />
//       </div>
//     </div>
//   )
// }
// export default App




// import Header from "../header"
// import { useState } from "react"
// import Card from "./card"
// function App() {
//   const students = [
//     { id: 1, name: "John", age: 20 },
//     { id: 2, name: "Ben", age: 20 },
//     { id: 3, name: "David", age: 20 },
//     { id: 4, name: "Alan", age: 20 }
//   ]
//   return (
//     <div>
//       <Header />
//       <hr />
//       <div className="box">
//         <h1>Hello everyone</h1>
//         <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. <br /> Impedit dignissimos magnam quas cumque corporis tempora exercitationem consequatur pariatur quis aliquam.</p>
//         <Card students={students} />
//       </div>
//     </div>
//   )
// }
// export default App








// import "./src/Header.css";
// function Header() {
//     return (
//         <header>
//             <nav>
//                 <a href="" className="">Home</a>
//                 <a href="" className="">Product</a>
//                 <a href="" className="">Company</a>
//                 <a href="" className="">About</a>
//                 <a href="" className="">Contact</a>
//             </nav>
//             <button className="btn">Log in</button>
//         </header>
//     )
// }
// export default Header






// import Header from "../header"
// import Card from "./Card"
// import Footer from "./Footer"
// import { useState } from "react"
// export default function App() {
//   const students = [
//     { id: 1, name: 'Ali', age: 20 },
//     { id: 2, name: 'Vali', age: 25 },
//     { id: 3, name: 'Hasan', age: 30 }
//   ]
//   const [val, setVal] = useState('')
//   const [vals, setVals] = useState([])
//   function addVals() {
//     setVals([...vals, { id: Date.now(), name: val }])
//     setVal('')
//   }
//   return (
//     <div>
//       <input type="text" placeholder="Search..."  onChange={(e)=> setVal(e.target.value) }/>
// <h1>{val}</h1>
//       <input type="text" placeholder="Search..." value={val} onChange={(e) => setVal(e.target.value)} />
//       <button onClick={addVals}>click</button>
//       <ul>
//         {vals.map((item) => (
//           <li>{item.name}</li>
//         ))}
//       </ul>
//       <Card students={students} />
//       <Footer />
//       <Header />
//     </div>
//   )
// }





// import { useState } from "react"
// import Footer from "./Footer"
// import "./App.css"
// import Place from "./place"
// import Header from "../header"
// export default function App() {
//   const places = [
//     { id: 1, name: "First Town", price: 120, text: "Travel to the most beautiful cities" },
//     { id: 2, name: "Big town", price: 100, text: "Enjoy the famous places" },
//     { id: 3, name: "Downtown", price: 110, text: "Travel to museums and historic places" },
//     { id: 4, name: "The center of teh town", price: 80, text: "Enjoy traveling in a capital" }
//   ]
//   const reasons = [
//     { id: 1, title: "Transport", text: "Fast and cheap" },
//     { id: 2, title: "Modern hotels", text: "Comfortalbe and moderm" },
//     { id: 3, title: "Bettar cost", text: "Easy and reliable" }
//   ]
//   const [selected, setSelected] = useState(null)
//   const [name, setName] = useState("")
//   const [phone, setPhone] = useState("")
//   const [count, setCount] = useState(1)
//   const [bookings, setBookings] = useState([])
//   function book() {
//     if (name === "" || phone === "" || selected === null) return
//     setBookings([
//       ...bookings,
//       {
//         id: Date.now(),
//         name: name,
//         phone: phone,
//         city: selected.name,
//         count: count,
//         total: selected.price * count
//       }
//     ])
//     setName("")
//     setPhone("")
//     setCount(1)
//   }
//   return (
//     <div>
//       <Header />
//       <div className="travel">
//         <h1>Traveling</h1>
//         <p>Enjoy teh view of the most beautiful towns</p>
//       </div>
//       <div className="reasons">
//         {reasons.map((item) => (
//           <div className="reason" key={item.id}>
//             <h3>{item.title}</h3>
//             <p>{item.text}</p>
//           </div>
//         ))}
//       </div>
//       <h2 className="town">Towns</h2>
//       <div className="places">
//         {places.map((item) => (
//           <Place key={item.id} place={item} onChoose={setSelected} />
//         ))}
//       </div>
//       {selected && (
//         <div className="details">
//           <h2>{selected.emoji} {selected.name}</h2>
//           <p>{selected.text}</p>
//           <h3>Cost: {selected.price} ( Only for 1)</h3>
//           <div className="form">
//             <input type="text" placeholder="Add name" value={name} onChange={(e) => setName(e.target.value)} />
//             <input type="text" placeholder="Tel number" value={phone} onChange={(e) => setPhone(e.target.value)} />
//             <input type="number" min="1" placeholder="How many people" value={count} onChange={(e) => setCount(Number(e.target.value))} />
//           </div>
//           <h3>Totally: {selected.price * count}</h3>
//           <button onClick={book}>Add</button>
//         </div>
//       )}
//       {bookings.length > 0 && <h2 className="title">People</h2>}
//       <ul className="bookings">
//         {bookings.map((item) => (
//           <li key={item.id}>
//             <b>{item.name}</b> ({item.phone}) → {item.city}, {item.count} people, {item.total}
//           </li>
//         ))}
//       </ul>
//       <Footer />
//     </div>
//   )
// }





// import { createContext, useState } from "react"
// import Home from "./Home2"

// export const RuslanContext = createContext()

// export default function App() {

//     let [arr, setArr] = useState([
//         { name: "Name", age: 15, school: 1 },
//         { name: "Name", age: 15, school: 1 },
//         { name: "Name", age: 15, school: 1 }
//     ])

//     return (
//         <div>

//             <RuslanContext.Provider value={{ arr, setArr }}>
//                 <Home />
//             </RuslanContext.Provider>


//         </div>
//     )
// }


// import React from 'react'
// import { Link } from 'react-router-dom'

// export default function Navbar() {
//     return (
//         <nav className="bg-[#101010] border-b border-gray-800 px-6 md:px-16 py-6 flex justify-between items-center">
//             <Link to="/" className="text-3xl font-black tracking-[5px]">
//                 NOIR
//             </Link>

//             <div className="flex gap-4 md:gap-10 text-sm text-gray-300">
//                 <Link to="/" className="hover:text-white">Home</Link>
//                 <Link to="/products" className="hover:text-white">Products</Link>
//                 <Link to="/contact" className="hover:text-white">Contact</Link>
//             </div>
//         </nav>
//     )
// }



// import React from 'react'
// import { Link } from 'react-router-dom'

// export default function Home() {
//     return (
//         <div>
//             <section className="h-650px flex flex-col md:flex-row items-center justify-between px-8 md:px-20 py-16 gap-10">
//                 <div className="w-xl">
//                     <p className="text-gray-500 mb-6">NEW COLLECTION 2026</p>
//                     <h1 className="text-6xl md:text-8xl font-black ">DRESS YOUR STYLE.</h1>
//                     <p className="text-gray-400 mt-6 leading-7">Discover your style with NOIR. Minimal fashion, timeless design and confidence in every detail.</p>
//                     <Link to="/products">
//                         <button className="bg-white text-black px-10 py-4 mt-8 font-bold hover:bg-gray-300 transition">SHOP NOW →</button>
//                     </Link>
//                 </div>

//                 <div className="w-full md:w-[45%]">
//                     <img src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=900" className="w-full h-[450px] object-cover rounded-sm" alt="Fashion collection" />
//                 </div>
//             </section>

//             <section className="border-t border-gray-800 py-12 text-center">
//                 <h2 className="text-3xl font-bold tracking-widest">SIMPLE. CLASSIC. NOIR.</h2>
//                 <p className="text-gray-500 mt-4">Fashion is the way you express yourself.</p>
//             </section>
//         </div>
//     )
// }


// // export default function Footer() {
// //     return (
// //         <div className="footer">
// //             <p>Journey. Enjoy your travel!</p>
// //         </div>
// //     )
// // }



// import { useTheme } from "../context/ThemeContext"

// export default function Footer() {
//     const { dark } = useTheme()

//     return (
//         <footer className={`mt-16 py-8 text-center ${dark
//                 ? "bg-zinc-900 text-white"
//                 : "bg-indigo-900 text-white"
//             }`}>
//             <h2 className="text-2xl font-bold">
//                 Travel.
//             </h2>

//             <p className="mt-2 text-sm text-gray-400">
//                 Explore the world with us!
//             </p>

//             <p className="mt-4 text-xs">
//                 © 2026 All rights reserved.
//             </p>
//         </footer>
//     )
// }






// import { useState } from "react"
// import Place from "./Place"
// import Footer from "./Footer"
// import Header from "../header"

// export default function App() {
//   const [lang, setLang] = useState("en")
//   const [selected, setSelected] = useState(null)
//   const [name, setName] = useState("")
//   const [phone, setPhone] = useState("")
//   const [count, setCount] = useState(1)
//   const [bookings, setBookings] = useState([])
//   const [show, setShow] = useState(false)

//   const places = [
//     { id: 1, name: "First Town", ru: "Первый город", uz: "Birinchi shahar", price: 120, text: "Travel to the most beautiful cities", textRu: "Путешествуйте по самым красивым городам", tetxUz: "Eng guzal shaharlarga sayohat qil" },

//     { id: 2, name: "Big Town", ru: "Большой город", uz: "Katta shahar", price: 100, text: "Enjoy the famous places", textRu: "Наслаждайтесь знаменитыми местами", textUz: "Mahshur joylarni tomosha qiling" },

//     { id: 3, name: "Downtown", ru: "Центр города", uz: "Markaziy shahar", price: 110, text: "Travel to museums and historic places", textRu: "Посетите музеи и исторические места", textUz: "Museylar av tarixiy joylarga sayohat qiling" },

//     { id: 4, name: "The Center of the Town", ru: "Центр столицы", uz: "Shaharning markazi", price: 80, text: "Enjoy traveling in a capital", textRu: "Наслаждайтесь путешествием по столице", textUz: "Poytaxtga sayohatdan bahramand buling" }
//   ]

//   const reasons = [
//     { id: 1, title: "Transport", titleRu: "Транспорт", titleUz: "Transport", text: "Fast and cheap", textRu: "Быстро и недорого", textUZ: "tez va arzon" },
//     { id: 2, title: "Modern Hotels", titleRu: "Современные отели", titleUz: "Zamonaviy mehmonxonalar", text: "Comfortable and modern", textRu: "Комфортно и современно", textUz: "Qulay va zamonaviy" },
//     { id: 3, title: "Better Cost", titleRu: "Выгодные цены", titleUz: "Xamyonbob", text: "Easy and reliable", textRu: "Удобно и надежно", textUz: "Oson va ishonarli" }
//   ]


//   const t = {
//     en: {
//       title: "Traveling",
//       subtitle: "Enjoy the view of the most beautiful towns",
//       reasons: "Why Choose Us?",
//       towns: "Towns",
//       cost: "Cost",
//       only: "Only for 1 person",
//       addName: "Enter your name",
//       phone: "Phone number",
//       people: "How many people?",
//       total: "Total",
//       add: "Book Now",
//       list: "Bookings",
//       peopleWord: "people",
//       required: "Please fill in all fields!",
//       error: "Please enter at least 1 person."
//     },
//     ru: {
//       title: "Путешествия",
//       subtitle: "Наслаждайтесь красотой самых красивых городов",
//       reasons: "Почему выбирают нас?",
//       towns: "Города",
//       cost: "Цена",
//       only: "За 1 человека",
//       addName: "Введите ваше имя",
//       phone: "Номер телефона",
//       people: "Количество человек",
//       total: "Итого",
//       add: "Забронировать",
//       list: "Бронирования",
//       peopleWord: "человек",
//       required: "Пожалуйста, заполните все поля!",
//       error: "Количество человек должно быть не менее 1."
//     },
//     uz: {
//       title: "Sayohat",
//       subtitle: "Eng go‘zal shaharlardan bahramand bo‘ling",
//       reasons: "Nima uchun bizni tanlashingiz kerak?",
//       towns: "Shaharlar",
//       cost: "Narxi",
//       only: "Faqat 1 kishi uchun",
//       addName: "Ismingizni kiriting",
//       phone: "Telefon raqami",
//       people: "Necha kishi?",
//       total: "Umumiy narx",
//       add: "Buyurtma berish",
//       list: "Buyurtmalar",
//       peopleWord: "kishi",
//       required: "Iltimos, barcha maydonlarni to‘ldiring!",
//       error: "Kamida 1 kishi kiritishingiz kerak."
//     }
//   }

//   function book() {
//     if (!name.trim() || !phone.trim() || !selected) {
//       alert(t[lang].required)
//       return
//     }

//     if (!Number.isInteger(count) || count < 1) {
//       alert(t[lang].error)
//       return
//     }

//     setBookings([
//       ...bookings,
//       {
//         id: Date.now(),
//         name,
//         phone,
//         cityId: selected.id,
//         count,
//         total: selected.price * count
//       }
//     ])

//     setName("")
//     setPhone("")
//     setCount(1)
//     setShow(false)
//   }

//   return (
//     <div className="min-h-screen bg-[#f5f3ef] text-[#29251f]">
//       <Header lang={lang} setLang={setLang} />
//       <section className="bg-[#8d775a] px-5 py-24 text-center text-white">
//         <h1 className="mb-4 text-4xl font-bold md:text-6xl">
//           {t[lang].title}
//         </h1>
//         <p className="text-base md:text-xl">
//           {t[lang].subtitle}
//         </p>
//       </section>

//       <section className="px-6 py-12">
//         <h2 className="mb-8 text-center text-3xl font-bold">
//           {t[lang].reasons}
//         </h2>

//         <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-3">
//           {reasons.map((item) => (
//             <div key={item.id} className="rounded-xl bg-white p-7 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
//               <h3 className="mb-3 text-xl font-bold">
//                 {lang === "en" ? item.title : lang === "ru" ? item.titleRu : item.titleUz}

//               </h3>
//               <p className="text-gray-500">
//                 {lang === "en" ? item.text : lang === "ru" ? item.textRu : item.textUz}
//               </p>
//             </div>
//           ))}
//         </div>
//       </section>

//       <section className="px-6 pb-16" id="towns">
//         <h2 className="mb-8 text-center text-3xl font-bold">
//           {t[lang].towns}
//         </h2>

//         <div className="mx-auto grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-4">
//           {places.map((item) => (
//             <Place
//               key={item.id}
//               place={item}
//               lang={lang}
//               onChoose={(place) => {
//                 setSelected(place)
//                 setShow(true)
//               }}
//             />
//           ))}
//         </div>
//       </section>

//       {show && selected && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
//           <div className="relative w-full max-w-md rounded-2xl bg-white p-7 shadow-2xl">
//             <button
//               onClick={() => setShow(false)}
//               className="absolute right-5 top-4 text-2xl text-gray-500 hover:text-black"
//             >
//               ×
//             </button>

//             <h2 className="mb-3 text-2xl font-bold">
//               {lang === "en"
//                 ? selected.name
//                 : lang === "ru"
//                   ? selected.ru
//                   : selected.uz}
//             </h2>

//             <p className="mb-5 text-gray-500">

//               {lang === "en"
//                 ? selected.text
//                 : lang === "ru"
//                   ? selected.textRu
//                   : selected.textUz}
//             </p>

//             <h3 className="mb-5 text-lg font-semibold">
//               {t[lang].cost}: {selected.price} $
//               <span className="text-sm font-normal text-gray-400">
//                 {" "}({t[lang].only})
//               </span>
//             </h3>

//             <div className="flex flex-col gap-3">
//               <input
//                 type="text"
//                 placeholder={t[lang].addName}
//                 value={name}
//                 onChange={(e) => setName(e.target.value)}
//                 className="rounded-lg border border-gray-300 p-3 outline-none focus:border-[#8d775a]"
//               />

//               <input
//                 type="tel"
//                 placeholder={t[lang].phone}
//                 value={phone}
//                 onChange={(e) => setPhone(e.target.value)}
//                 className="rounded-lg border border-gray-300 p-3 outline-none focus:border-[#8d775a]"
//               />

//               <input
//                 type="number"
//                 min="1"
//                 placeholder={t[lang].people}
//                 value={count}
//                 onChange={(e) => setCount(Number(e.target.value))}
//                 className="rounded-lg border border-gray-300 p-3 outline-none focus:border-[#8d775a]"
//               />
//             </div>

//             <h3 className="my-5 text-xl font-bold">
//               {t[lang].total}: {selected.price * count} $
//             </h3>

//             <button
//               onClick={book}
//               className="w-full rounded-lg bg-[#8d775a] py-3 font-semibold text-white transition hover:bg-[#66533d]"
//             >
//               {t[lang].add}
//             </button>
//           </div>
//         </div>
//       )}

//       {bookings.length > 0 && (
//         <section className="px-6 pb-12">
//           <h2 className="mb-6 text-center text-3xl font-bold">
//             {t[lang].list}
//           </h2>

//           <div className="mx-auto max-w-5xl space-y-3">
//             {bookings.map((item) => {
//               const city = places.find((p) => p.id === item.cityId)

//               return (
//                 <div key={item.id} className="rounded-lg bg-white p-5 shadow-sm">
//                   <b>{item.name}</b> ({item.phone}) →
//                   {" "}{lang === "en"
//                     ? city.name
//                     : lang === "ru"
//                       ? city.ru
//                       : city.uz},

//                   {" "}{item.count} {t[lang].peopleWord},
//                   {" "}{item.total} $
//                 </div>
//               )
//             })}
//           </div>
//         </section>
//       )}

//       <Footer lang={lang} />
//     </div>
//   )
// }




// import React, { useState } from 'react'
// import "bootstrap/dist/css/bootstrap.min.css"
// import "./App.css"
// export default function App() {
//   const [show, setShow] = useState(false)
//   return (
//     <div>
//       <button className='btn btn-dark ms-2 mt-2' onClick={() => setShow(true)}>Show</button>
//       {show && (
//         <div className="d-flex justify-content-center big ">
//           <div className="card border border-1 p-3  mt-5">
//             <button className='btn-close' onClick={() => setShow(false)}></button>
//             <h1>Hello</h1>
//             <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Inventore, iste.</p>
//           </div>
//         </div>
//       )}
//     </div>
//   )
// }





// import { useState } from "react"
// import Footer from "./Footer"
// import "./App.css"
// import Place from "./place"
// import Header from "../header"
// export default function App() {
//   const places = [
//     { id: 1, name: "First Town", price: 120, text: "Travel to the most beautiful cities" },
//     { id: 2, name: "Big town", price: 100, text: "Enjoy the famous places" },
//     { id: 3, name: "Downtown", price: 110, text: "Travel to museums and historic places" },
//     { id: 4, name: "The center of teh town", price: 80, text: "Enjoy traveling in a capital" }
//   ]
//   const reasons = [
//     { id: 1, title: "Transport", text: "Fast and cheap" },
//     { id: 2, title: "Modern hotels", text: "Comfortalbe and moderm" },
//     { id: 3, title: "Bettar cost", text: "Easy and reliable" }
//   ]
//   const [selected, setSelected] = useState(null)
//   const [name, setName] = useState("")
//   const [phone, setPhone] = useState("")
//   const [count, setCount] = useState(1)
//   const [bookings, setBookings] = useState([])
//   const [show, setShow] = useState(false)
//   function book() {
//     if (name === "" || phone === "" || selected === null) return
//     setBookings([
//       ...bookings,
//       {
//         id: Date.now(),
//         name: name,
//         phone: phone,
//         city: selected.name,
//         count: count,
//         total: selected.price * count
//       }
//     ])
//     setName("")
//     setPhone("")
//     setCount(1)
//     setShow(false)
//   }
//   return (
//     <div>
//       <Header />
//       <div className="travel">
//         <h1>Traveling</h1>
//         <p>Enjoy teh view of the most beautiful towns</p>
//       </div>
//       <div className="reasons">
//         {reasons.map((item) => (
//           <div className="reason" key={item.id}>
//             <h3>{item.title}</h3>
//             <p>{item.text}</p>
//           </div>
//         ))}
//       </div>
//       <h2 className="town">Towns</h2>
//       <div className="places">
//         {places.map((item) => (
//           <Place key={item.id} place={item} onChoose={(place) => {
//             setSelected(place)
//             setShow(true)
//           }}
//           />
//         ))}
//       </div>
//       {show && selected && (
//         <div className="big">
//           <div className="details">
//             <button className=""></button>
//             <h2>{selected.emoji} {selected.name}</h2>
//             <p>{selected.text}</p>
//             <h3>Cost: {selected.price} ( Only for 1)</h3>
//             <div className="form">
//               <input type="text" placeholder="Add name" value={name} onChange={(e) => setName(e.target.value)} />
//               <input type="text" placeholder="Tel number" value={phone} onChange={(e) => setPhone(e.target.value)} />
//               <input type="number" min="1" placeholder="How many people" value={count} onChange={(e) => setCount(Number(e.target.value))} />
//             </div>
//             <h3>Totally: {selected.price * count}</h3>
//             <button onClick={book} >Add</button>
//           </div>
//         </div>
//       )}
//       {bookings.length > 0 && <h2 className="title">People</h2>}
//       <ul className="bookings">
//         {bookings.map((item) => (
//           <li key={item.id}>
//             <b>{item.name}</b> ({item.phone}) → {item.city}, {item.count} people, {item.total}
//           </li>
//         ))}
//       </ul>
//       <Footer />
//     </div>
//   )
// }





// import React, { useState } from 'react'
// export default function App() {
//   const [name, setName] = useState("")
//   const [last, setLast] = useState("")
//   function sendVal(e) {
//     e.preventDefault()
//     console.log(name, last);
//   }
//   return (
//     <div>
//       <form onSubmit={sendVal}>
//         <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder='Enter name' />
//         <input type="text" value={last} onChange={(e) => setLast(e.target.value)} placeholder='Enter lastname' />
//         <button type='submit'>Submit</button>
//       </form>
//     </div>
//   )
// }






// import { useState } from "react"
// export default function App() {
//   const [color, setColor] = useState("black")
//   return (
//     <div>
//       <h1 style={{ color: color, backgroundColor: "lightgray", width: "200px", height: "150px" }}
//           onMouseOver={() => setColor("red")}
//         onMouseOut={() => setColor("green")}
//       >Hello world</h1>
//     </div>
//   )
// }








// import React from 'react'
// import "./App.css"
// import { useState } from 'react';
// import Login from './Login';
// import Log from './Log';
// export default function App() {
//   const [page, setPage] = useState("welcome");
//   const [color, setColor] = useState("sienna");
//   const [user, setUser] = useState(null);
//   const [tasks, setTasks] = useState([]);
//   function handleContinue(userData) {
//     setUser(userData);
//     setPage("dashboard");
//   onContinue({
//   name: name,
//   email: email,
//   last: last,
//   age: age
// })}
//   return (
//     <div className='big'>
//       {page === "welcome" ? (
//         <div className="welcome">
//           <h1>WELCOME</h1>
//           <h2>Make your study more comfortable</h2>
//           <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Iusto nihil explicabo dolorum labore accusantium officia sit tempore adipisci debitis distinctio.</p>
//           <button
//             style={{ backgroundColor: color }}
//             onClick={() => setPage("login")}
//             onMouseOver={() => setColor("black")}
//             onMouseOut={() => setColor("sienna")}>Log in</button>
//         </div>
//       ) : page === "login" ? (
//         <Login onContinue={handleContinue} />
//       ) : page === "login2" ? (
//         <Log onContinue={handleContinue} />
//       ): (
//         <div className="dashboard">
//           <p className="user-email">{user.email}</p>
//           <h1>Welcome, {user.name}!</h1>
//           <h2>Your Study Planner</h2>
//           <p>{user.last} · Age {user.age}</p>
//         </div>
//       )
//     </div>
//   )
// }







// import React, { useState } from 'react'
// import "./App.css"
// export default function App() {
//   const [message, setMessage] = useState("")
//   const [gender, setGender] = useState("")
//   const [checked, setChecked] = useState(false)
//   const [course, setCourse] = useState("")
//   const [result, setResult] = useState(null)
//   function setAll(e) {
//     e.preventDefault()
//     setResult(
//       <div>
//         <p>{message}</p>
//         <p>
//           {course || "Please choose smth"} - {gender || "Please choose smth"}
//         </p>
//         <p>{checked ? "Rozi" : "Norozi"}</p>
//       </div>
//     )
//   }
//   return (
//     <div className='big'>
//       <form onSubmit={setAll} className='log'>
//         <textarea
//           value={message}
//           onChange={(e) => setMessage(e.target.value)}
//         />
//         <br /><br />
//         <select value={course} onChange={(e) => setCourse(e.target.value)}>
//           <option value="">Kursni tanlang</option>
//           <option value="Frontend">Frontend</option>
//           <option value="Backend">Backend</option>
//           <option value="Fullstack">Fullstack</option>
//         </select>
//         <br /><br />
//         <label>
//           <input type="radio" name="gender" value="male" checked={gender === "male"} onChange={(e) => setGender(e.target.value)} /> Male</label>
//         <br /><br />
//         <label>
//           <input type="radio" name="gender" value="female" checked={gender === "female"} onChange={(e) => setGender(e.target.value)} />
//           Female
//         </label>
//         <br /><br />
//         <label>
//           <input
//             type="checkbox"
//             checked={checked}
//             onChange={(e) => setChecked(e.target.checked)}
//           />
//           Lorem, ipsum dolor.
//         </label>
//         <br /><br />
//         <button type="submit">Submit</button>
//       </form>
//       <div>{result}</div>
//     </div>
//   )
// }







// import React, { useState } from 'react'
// import "./App.css"
// import Login from './Login'
// import Log from './Log'
// export default function App() {
//   const [page, setPage] = useState("welcome")
//   const [color, setColor] = useState("sienna")
//   const [user, setUser] = useState(null)
//   const [tasks, setTasks] = useState([])
//   function handleContinue(userData) {
//     setUser(userData)
//     setPage("dashboard")
//   }
//   return (
//     <div className='big'>
//       {page === "welcome" ? (
//         <div className="welcome">
//           <h1>WELCOME</h1>
//           <h2>Make your study more comfortable</h2>
//           <p>
//             Lorem ipsum dolor sit amet consectetur adipisicing elit.
//             Iusto nihil explicabo dolorum labore accusantium officia
//             sit tempore adipisci debitis distinctio.
//           </p>
//           <button
//             style={{ backgroundColor: color }}
//             onClick={() => setPage("login")}
//             onMouseOver={() => setColor("black")}
//             onMouseOut={() => setColor("sienna")}
//           >
//             Log in
//           </button>
//         </div>
//       ) : page === "login" ? (
//         <Login onContinue={handleContinue} />
//       ) : page === "login2" ? (
//         <Log onContinue={handleContinue} />
//       ) : (
//         <div className="dashboard">
//           {user && (
//             <>
//               <p className="user-email">{user.email}</p>
//               <h1>Welcome, {user.name}!</h1>
//               <h2>Your Study Planner</h2>
//               <p>{user.last} · Age {user.age}</p>
//             </>
//           )}
//         </div>
//       )}
//     </div>
//   )
// }







// import React, { useState } from 'react'
// import "./App.css"
// import Login from './Login'
// import Log from './Log'
// export default function App() {
//   const [page, setPage] = useState("welcome")
//   const [color, setColor] = useState("sienna")
//   const [currentUser, setCurrentUser] = useState(null)
//   const [users, setUsers] = useState([])
//   function handleLogin(userData) {
//     setCurrentUser(userData)
//     setPage("login2")
//   }
//   function handleAddPerson(extraData) {
//     const newUser = {
//       ...currentUser,
//       ...extraData
//     }
//     setUsers(prev => [...prev, newUser])
//     setPage("result")
//   }
//   function addAnother() {
//     setCurrentUser(null)
//     setPage("login")
//   }
//   return (
//     <div className="big">
//       {page === "welcome" ? (
//         <div className="welcome">
//           <h1>WELCOME</h1>
//           <h2>Make your study more comfortable</h2>
//           <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.Iusto nihil explicabo dolorum labore accusantium officia
//             sit tempore adipisci debitis distinctio.</p>
//           <button style={{ backgroundColor: color }} onClick={() => setPage("login")} onMouseOver={() => setColor("black")} onMouseOut={() => setColor("sienna")}>Log in</button>
//         </div>
//       ) : page === "login" ? (
//         <Login onContinue={handleLogin} />
//       ) : page === "login2" ? (
//         <Log onContinue={handleAddPerson} />
//       ) : (
//         <div className="dashboard">
//           <h1>RESULT</h1>
//           <h2>Study Planner Members</h2>
//           {users.map((user, index) => (
//             <div className="user-card" key={index}>
//               <h3>{index + 1} {user.name}</h3>
//               <p>Name: {user.name} {user.last}</p>
//               <p>Age: {user.age}</p>
//               <p>Email: {user.email}</p>
//               <p>About: {user.message}</p>
//               <p>Course: {user.course || "Not selected"}</p>
//               <p>Gender: {user.gender || "Not selected"}</p>
//               <p>Status: {user.checked ? "Rozi" : "Norozi"}</p>
//             </div>
//           ))}
//           <button onClick={addAnother}>Add +</button>
//         </div>
//       )}
//     </div>
//   )
// }






// import React, { useEffect, useState } from 'react'
// export default function App() {
//   const [name, setName] = useState(0)
//   const [products, setProducts] = useState([])
//   const [text, setText] = useState("")
//   console.log("name changed",)
//   useEffect(() => {
//     console.log("text changed", text)
//   }, [text])
//   useEffect(() => {
//     fetch("https://fakestoreapi.com/products")
//       .then(res => res.json())
//       .then(result => setProducts(result)),
//       console.log(products)
//   })
//   return (
//     <div>
//       <input type="text" value={text} onChange={(e) => setText(e.target.value)} />
//       <h1>{name}</h1>
//       <button onClick={() => setName(name + 1)}>Click</button>
//       <h1>{products.length}</h1>
//       <ul>
//         {products.map((product) => (
//           <li key={product.id}>
//             <h2>{product.title}</h2>
//             <p>{product.description}</p>
//             <p>${product.price.toFixed(2)}</p>
//           </li>
//         ))}
//       </ul>
//     </div>
//   )
// }





// import { useEffect, useState } from "react"
// export default function App1() {
//   const [name, setName] = useState(0)
//   const [products, setProducts] = useState([])
//   const [text, setText] = useState("")
//   console.log("name uzgardi",)
//   useEffect(() => {
//     console.log("text uzgardi", text)
//   }, [text])
//   useEffect(() => {
//     fetch("https://fakestoreapi.com/products")
//       .then(res => res.json())
//       .then(result => setProducts(result))
//     console.log(products)
//   }, [])
//   return (
//     <div>
//       <input type="text" value={text} onChange={(e) => setText(e.target.value)} />
//       <h1>{name}</h1>
//       <button onClick={() => setName(name + 1)}>Click me</button>
//       <h1>{products.length}</h1>
//       <ul>
//         {products.map((product) => (
//           <li key={product.id}>
//             <h2>{product.title}</h2>
//             <p>{product.description}</p>
//             <p>${product.price.toFixed(2)}</p>
//           </li>
//         ))}
//       </ul>
//     </div>
//   )
// }






// 04.11.26

// import React, { useEffect, useState } from 'react'
// export default function App() {
//   const [seconds, setSeconds] = useState(0)
//   useEffect(() => {
//     const interval = setInterval(() => {
//       setSeconds(prev => prev + 1)
//     }, 1000,)
//     return () => {
//       clearInterval(interval)
//       console.log("Ishladii");
//     }
//   }, [])
//   return (
//     <div>
//       <h1>Time - {seconds}</h1>
//     </div>
//   )
// }
//import { useEffect, useState } from "react"
// function WithoutCleanup() {
//   const [count, setCount] = useState(0)
//   useEffect(() => {
//     const interVal = setInterval(() => {
//       console.log("WithoutCleanup interval started")
//       setCount(prev => prev + 1)
//     }, 1000)
//   }, [])
//   return <h1>Cleanup yuq {count}</h1>
// }
// function WithCleanup() {
//   const [count, setCount] = useState(0)
//   useEffect(() => {
//     const interVal = setInterval(() => {
//       console.log("WithCleanup interval stopped")
//       setCount(prev => prev + 1)
//     }, 1000)
//     return () => {
//       clearInterval(interVal)
//     }
//   }, [])
//   return <h1>Cleanup bor {count}</h1>
// }
// export default function App() {
//   const [show, setShow] = useState(true)
//   return (
//     <div>
//       <button onClick={() => setShow(!show)}>Toggle</button>
//       {show && (
//         <div>
//           <WithoutCleanup />
//           <WithCleanup />
//         </div>
//       )}
//     </div>
//   )
// }









// import React, { useState } from 'react'
// import Home from './Home'
// import Signup from './Signup'
// import Pricing from './Pricing'
// import About from './About'
// import Login from './Login1'

// export default function App() {
//     const [page, setPage] = useState("home")

//     return (
//         <div className="bg-black min-h-screen text-white">

//             <header className="flex flex-wrap items-center justify-between px-10 py-5 gap-5">
//                 <h1 className="font-black italic text-2xl">Marico</h1>

//                 <nav className="flex gap-8">
//                     <button className='hover:text-blue-700' onClick={() => setPage("home")}>Home</button>
//                     <button className='hover:text-blue-700' onClick={() => setPage("about")}>About</button>
//                     <button className='hover:text-blue-700' onClick={() => setPage("pricing")}>Pricing</button>
//                 </nav>

//                 <div className="flex gap-3">
//                     <button onClick={() => setPage("login")} className="px-5 py-2 hover:bg-blue-700 rounded-md text-blue-50">
//                         Log in
//                     </button>
//                     <button onClick={() => setPage("signup")} className="px-5 py-2 rounded-md hover:bg-blue-700">
//                         Sign up
//                     </button>
//                 </div>
//             </header>

//             {page === "home" && <Home />}
//             {page === "login" && <Login />}
//             {page === "signup" && <Signup />}
//             {page === "pricing" && <Pricing />}
//             {page === "about" && <About />}

//         </div>
//     )
// }s




// import React from 'react'
// import photo from "./Screen.png"

// export default function Home() {
//     return (
//         <div className='big bg-black text-white' >


//             <div className="text-center mt-20">
//                 <h1 className='font-black text-7xl'>Own your audience.</h1>
//                 <h1 className='font-black text-7xl mt-5 text-red-500'>So you don't lose them</h1>
//                 <h1 className='text-4xl mt-20 font-sans'>
//                     Turn your audience into email and <br />
//                     text message subscribers.
//                 </h1>
//                 <button className='mt-15 border border-gray-600  py-4 ps-10 pe-10 rounded-md hover:bg-blue-500'>Get started now</button>
//                 <button className='ms-5 border border-gray-600 ps-10 py-4 pe-10 rounded-md hover:bg-blue-500'>View a Demo</button>
//                 <p className='mt-3 text-lg text-gray-500'><span className='font-bold text-gray-50'>1000+</span> creators have already started</p>
//             </div>

//             <div className="text-center mt-30">
//                 <h1 className='text-5xl font-bold'>Why Creators Love Marico</h1>
//                 <div className="flex justify-center justify-evenly mt-15">
//                     <div className=""><h1 className='text-2xl font-semibold'>🙂Reduced Anxiety</h1><p className='text-neutral-600 mt-3'>Never worry about losing your audience.</p></div>
//                     <div className=""><h1 className='text-2xl font-semibold'>😃Lower Workload</h1><p className='text-neutral-600 mt-3'>Just share one link. We'll handle the rest.</p></div>
//                     <div className=""><h1 className='text-2xl font-semibold'>🥳More Time</h1> <p className='text-neutral-600 mt-3'>Spend less time on marketing tools.</p>
//                     </div>
//                 </div>
//             </div>

//             <div className="mt-25 text-center">
//                 <h1 className='text-blue-500 text-lg font-semibold'>STEP 1</h1>
//                 <h1 className='text-5xl font-bold mt-3'>Connect Your Content</h1>
//                 <p className='text-neutral-600 mt-1 text-xl font-sans'>Bring all of your content together and get a Homepage that <br />
//                     automatically updates whenever you create anywhere online.</p>
//                 <button className='mt-5 border border-gray-600  py-4 ps-10 pe-10 rounded-md hover:bg-blue-500'>View Avaliable Sources</button>
//             </div>

//             <div className="ms-30 mt-20 flex justify-between">

//                 <div className="">
//                     <p className='font-semibold text-lg'>Your Homepage</p>
//                     <h1 className='font-semibold text-5xl mt-15' >Your Content.</h1>
//                     <h1 className='font-semibold text-5xl mt-3 text-gray-50' >All in <span className='text-blue-500'>One Spot</span></h1>
//                     <p className='mt-10'>Bring all of your content together into one homepage.</p>
//                     <p className='mt-3'>Your page automatically updates whenever you create.</p>
//                     <button className='mt-10 border border-gray-600  py-3 ps-7 pe-7 rounded-md hover:bg-blue-500'>Get started now</button>
//                     <button className='ms-5 border border-gray-600 ps-7 py-3 pe-7 rounded-md hover:bg-blue-500'>View a Demo</button>
//                 </div>

//                 <div className="w-140">
//                     <img src={photo} alt="" />
//                 </div>

//             </div>

//         </div>
//     )
// }

// const hello = useRef(null)
// const [value, setValue] = useState("")

// const [text, setText] = useState("")
// const [arr, setArr] = useState([])

// function handle() {
//     setValue(hello.current.value)
//     hello.current.value
// }

// function handleChange() {
//     setArr([...arr, { id: Date.now(), text }])
//     setText("")
// }
// const log = useNavigate()
// const box = useNavigate()
// return (
//     <div className="w-full h-screen flex justify-center bg-gray-500/50">
//         <div className="w-md h-70 bg-black text-gray-50 text-center mt-40 py-5 px-20 rounded-md">
//             <h1>Hello world</h1>
//             <br />
//             <button onClick={() => log("/login")} className='bg-blue-500 py-2 px-4 rounded-md'>Go to the log in</button>
//             <br /><br />
//             <button onClick={() => box("/box")} className='bg-blue-500 py-2 px-4 rounded-md'>Go to the Box</button>
//             <Link to="/products">Products</Link>

//             <input type="text" className="border border-gray-300 rounded-md p-2" ref={hello} />
//             <button onClick={handle} className="bg-blue-500 text-white px-4 py-2 rounded-md ml-2">
//                 Show Value
//             </button>
//             <h1>{value}</h1>

//             <input type="text" className="border border-gray-300 rounded-md p-2" value={text}
//                 onChange={(e) => setText(e.target.value)} />
//             <button onClick={handleChange}>click me</button>

//             <ul>
//                 {arr.map((t) => (
//                     <li key={t.id}> {t.text} </li>
//                 ))}
//             </ul>

//         </div>







// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import Home from "./Home";
// import Login from "./Login1";
// import Box from "./Box"
// import Page1 from "./Page1"
// import Page2 from "./Page2"
// import Page3 from "./Page3"
// import Products from "./Products"
// import Details from "./Details"

// export default function App1() {
//     return (
//         <div>

//             <BrowserRouter>
//                 <Routes>
//                     <Route path="/" element={<Home />} />
//                     <Route path="/box" element={<Box />}>
//                         <Route path="page1" element={<Page1 />} />
//                         <Route path="page2" element={<Page2 />} />
//                         <Route path="page3" element={<Page3 />} />
//                     </Route>
//                     <Route path="/products" element={<Products />} />
//                     <Route path="/products/:id" element={<Details />} />
//                     <Route path="/login" element={<Login />} />
//                 </Routes>
//             </BrowserRouter>

//         </div>
//     )
// }









// ---------HOME.JSX-----------


// import axios from "axios";
// import { useEffect, useState } from "react";

// export default function Home() {
//     const [users, setUsers] = useState([]);
//     const [loading, setLoading] = useState(true);
//     const [error, setError] = useState("");

//     useEffect(() => {
//         axios.get("https://jsonplaceholder.typicode.com/users")
//             .then((res) => {
//                 setUsers(res.data);
//             })
//             .catch((err) => {
//                 setError("Something went wrong!");
//             })
//             .finally(() => {
//                 setLoading(false);
//             });
//     }, []);

//     if (loading) {
//         return <h1>Loading...</h1>;
//     }

//     if (error) {
//         return <h1>{error}</h1>;
//     }

//     return (
//         <div>
//             {users.map((item) => (
//                 <p key={item.id}>{item.name}</p>
//             ))}
//         </div>
//     );
// }







//-------------Products.jsx-----------------


// import React from 'react'
// import { Link } from 'react-router-dom'

// export const products = [
//     { id: 1, name: "Phone", description: "Description for the 1", year: 2020, price: 200 },
//     { id: 2, name: "Tablet", description: "Description for the 2", year: 2021, price: 300 },
//     { id: 3, name: "Computer", description: "Description for the 3", year: 2022, price: 400 },
//     { id: 4, name: "PC", description: "Description for the 4", year: 2023, price: 500 },
//     { id: 5, name: "Macbook", description: "Description for the 5", year: 2024, price: 500 },
//     { id: 6, name: "iPad", description: "Description for the 5", year: 2025, price: 600 },
// ]
// console.log(products);

// export default function Products() {

//     return (
//         <div>
//             <h1>Products all</h1>
//             <ul className='flex justify-around flex-wrap gap-4'>
//                 {products.map((p) => (

//                     <li className='border py-3 px-3 rounded-md w-50 ms-10 mt-10' key={p.id}>
//                         <h2> {p.name}</h2>
//                         <p>{products.description}</p>
//                         <Link to={`/products/${p.id}`}>More information</Link>
//                     </li>


//                 ))}
//             </ul>

//         </div>
//     )
// }










//----------Details.jsx----------

// import React from 'react'
// import { useNavigate, useParams } from 'react-router-dom'
// import { products } from './Products';


// export default function Details() {
//     const { id } = useParams()
//     const product = products.find((i) => i.id === parseInt(id))
//     const back = useNavigate()
//     console.log(product);

//     if (!product) {
//         return <h1>Product is not defined</h1>
//     }
//     return (
//         <div className='border py-3 px-3 rounded-md w-50 ms-10 mt-10'>
//             <h1>More information</h1>
//             <h2>{product.name}</h2>
//             <p>{product.description}</p>
//             <p>Price: ${product.price}</p>
//             <p>Year: {product.year}</p>
//             <button onClick={() => back("/products")}>Go back</button>
//         </div>
//     )
// }





// import React from 'react'
// import Navbar from './Navbar'
// import Home from './Home'
// import Products from './Products'
// import Details from './Details'
// import Contact from './Contact'
// import { BrowserRouter, Route, Routes } from 'react-router-dom'

// export default function App() {
//     return (
//         <BrowserRouter>
//             <div className="min-h-screen bg-black text-white">
//                 <Navbar />
//                 <Routes>
//                     <Route path="/" element={<Home />} />
//                     <Route path="/products" element={<Products />} />
//                     <Route path="/details/:id" element={<Details />} />
//                     <Route path="/contact" element={<Contact />} />
//                 </Routes>
//             </div>
//         </BrowserRouter>
//     )
// }









// import { useEffect, useState } from 'react';
// import axios from 'axios';
// export default function App() {
//     const [name, setName] = useState("")
//     const [email, setEmail] = useState("")
//     const [datas, setDatas] = useState([])
//     // ikkinchi useEffect
//     async function getData() {
//         await axios.get("https://hello-world-2fc07-default-rtdb.asia-southeast1.firebasedatabase.app/todo.json")
//             .then((res) => {
//                 setDatas(Object.entries(res.data || {}));
//             }).catch((err) => {
//                 console.log(err, "xatolik yuz berdi");
//             })
//     }
//     useEffect(() => {
//         getData()
//     }, [])
//     // posssttt
//     async function postData(e) {
//         e.preventDefault()
//         const newObj = {
//             id: Date.now(),
//             name: name,
//             email: email
//         }
//         try {
//             const res = await axios.post("https://hello-world-2fc07-default-rtdb.asia-southeast1.firebasedatabase.app/todo.json", newObj)
//             setDatas([...datas, [res.data.name, newObj]])
//             getData()
//             setEmail("")
//             setName("")
//         } catch (err) {
//             console.log(err);
//         }
//     }
//     // deletee
//     async function deleteUser(id) {
//         try {
//             const res = await axios.delete(`https://hello-world-2fc07-default-rtdb.asia-southeast1.firebasedatabase.app/todo/${id}.json`)
//             setDatas(datas.filter(([userId]) => userId !== id));
//         } catch (err) {
//             console.log(err);
//         }
//     }
//     return (
//         <div>
//             <h1>Users</h1>
//             <form action="" onSubmit={postData}>
//                 <input className='border' type="text" value={name} onChange={(e) => setName(e.target.value)} />
//                 <br /><br />
//                 <input className='border' type="text" value={email} onChange={(e) => setEmail(e.target.value)} />
//                 <br />
//                 <button type='submit'>submit</button>
//             </form>
//             <ul>
//                 {datas.map(([id, data]) => (
//                     <li key={id}>{data.name} -- {data.email}
//                         <button className='bg-red-400 py-3 px-3 rounded-2xl' onClick={() => deleteUser(id)}>del</button>
//                     </li>
//                 ))}
//             </ul>
//         </div>
//     )
// }



// import React from 'react'
// import useAxios from './useAxios'
// import New from "./New"

// export default function App() {
//   const { info, error, loading } = useAxios("https://jsonplaceholder.typicode.com/posts")
//   if (loading) return <h1 className='text-center text-5xl'>Loading...</h1>
//   if (error) return <h1>{error}</h1>
//   console.log(info);

//   return (
//     <div className='w-full h-full bg-black text-amber-50'>
//       <h1 className='text-center text-3xl'>USERS</h1>

//       <ul className='w-150 py-5 px-5 border rounded-3xl bg-gray-900 text-amber-50'>
//         {info.map((info) => (
//           <li key={info.id}>
//             {info.title}
//           </li>
//         ))}
//       </ul>
//       <New />
//     </div>
//   )
// }









// import { createContext, useState } from "react"
// import Home from "./Home2"
// export const RuslanContext = createContext()
// export default function App() {
//     let [arr, setArr] = useState([
//         { name: "Ruslan", age: 13, school: 1 },
//         { name: "Ruslan", age: 13, school: 1 },
//         { name: "Ruslan", age: 13, school: 1 }
//     ])
//     return (
//         <div>
//             <RuslanContext.Provider value={{ arr, setArr }}>
//                 <Home />
//             </RuslanContext.Provider>
//         </div>
//     )
// }







// import React from 'react'
// import LanguageProvider from './LanguageContext'
// import Home from './Home'
// import Navbar from './Navbar'

// export default function App() {
//     return (
//         <div>

//             <LanguageProvider>
//                 <Navbar />
//                 <Home />

//             </LanguageProvider>
//         </div>
//     )
// }





// import React, { useReducer } from 'react'
// import App1 from './App1'

// export function reducer(state, action) {
//   switch (action.type) {
//     case "inc":
//       return state + 1

//     case "dec":
//       return state - 1

//     case "res":
//       return 0

//     default:
//       return state
//   }
// }

// export default function App() {
//   const [count, dispatch] = useReducer(reducer, 0)

//   return (
//     <div>
//       <h1>HELLO</h1>
//       <h1>{count}</h1>
//       <button className='bg-sky-500 py-2 px-5 rounded-md ms-3 ' onClick={() => dispatch({ type: "inc" })}>+</button>
//       <button className='bg-sky-500 py-2 px-5 rounded-md ms-3 ' onClick={() => dispatch({ type: "res" })}>0</button>
//       <button className='bg-sky-500 py-2 px-5 rounded-md ms-3 ' onClick={() => dispatch({ type: "dec" })}>-</button>
//       <App1 />
//     </div>
//   )
// }





////FOOTER
// export default function Footer() {

//     return (
//         <footer >
//             <h2 className="text-2xl font-bold">
//                 Travel.
//             </h2>

//             <p className="mt-2 text-sm text-gray-400">
//                 Explore the world with us!
//             </p>

//             <p className="mt-4 text-xs">
//                 © 2026 All rights reserved.
//             </p>
//         </footer>
//     )
// }



// export default function Footer({ lang }) {
//     return (
//         <footer
//             id="footer"
//             className="bg-[#29251f] px-6 py-10 text-center text-white"
//         >
//             <h2 className="mb-4 text-3xl font-bold">Travel.</h2>

//             <p className="mb-4 text-gray-300">
//                 {lang === "en"
//                     ? "Travel with us and discover the world!"
//                     : "Путешествуйте с нами и открывайте мир!"}
//             </p>

//             <p className="text-sm text-gray-500">
//                 © 2026 Travel. All rights reserved.
//             </p>
//         </footer>
//     )
// }






// import { useState } from "react"
// import Place from "./Place"
// import Footer from "./Footer"
// import Header from "../header"

// export default function App() {
//   const [lang, setLang] = useState("en")
//   const [dark, setDark] = useState(false)
//   const [selected, setSelected] = useState(null)
//   const [name, setName] = useState("")
//   const [bookings, setBookings] = useState([])
//   const [show, setShow] = useState(false)

//   function toggleTheme() {
//     setDark(!dark)
//   }

//   const places = [
//     { id: 1, name: "First Town", ru: "Первый город", uz: "Birinchi shahar", price: 120, text: "Travel to the most beautiful cities", textRu: "Путешествуйте по самым красивым городам", textUz: "Eng guzal shaharlarga sayohat qiling" },
//     { id: 2, name: "Big Town", ru: "Большой город", uz: "Katta shahar", price: 100, text: "Enjoy the famous places", textRu: "Наслаждайтесь знаменитыми местами", textUz: "Mahshur joylarni tomosha qiling" },
//     { id: 3, name: "Downtown", ru: "Центр города", uz: "Markaziy shahar", price: 110, text: "Travel to museums and historic places", textRu: "Посетите музеи и исторические места", textUz: "Museylar av tarixiy joylarga sayohat qiling" },
//     { id: 4, name: "The Center of the Town", ru: "Центр столицы", uz: "Shaharning markazi", price: 80, text: "Enjoy traveling in a capital", textRu: "Наслаждайтесь путешествием по столице", textUz: "Poytaxtga sayohatdan bahramand buling" }
//   ]

//   const reasons = [
//     { id: 1, title: "Transport", titleRu: "Транспорт", titleUz: "Transport", text: "Fast and cheap", textRu: "Быстро и недорого", textUz: "tez va arzon" },
//     { id: 2, title: "Modern Hotels", titleRu: "Современные отели", titleUz: "Zamonaviy mehmonxonalar", text: "Comfortable and modern", textRu: "Комфортно и современно", textUz: "Qulay va zamonaviy" },
//     { id: 3, title: "Better Cost", titleRu: "Выгодные цены", titleUz: "Xamyonbob", text: "Easy and reliable", textRu: "Удобно и надежно", textUz: "Oson va ishonarli" }
//   ]

//   const t = {
//     en: {
//       title: "Traveling",
//       subtitle: "Enjoy the view of the most beautiful towns",
//       reasons: "Why Choose Us?",
//       towns: "Towns",
//       addName: "Enter your name",
//       add: "Book Now",
//       list: "Bookings",
//       peopleWord: "people",
//       required: "Please fill in all fields!",
//       error: "Please enter at least 1 person."
//     },
//     ru: {
//       title: "Путешествия",
//       subtitle: "Наслаждайтесь красотой самых красивых городов",
//       reasons: "Почему выбирают нас?",
//       towns: "Города",
//       addName: "Введите ваше имя",
//       add: "Забронировать",
//       list: "Бронирования",
//       peopleWord: "человек",
//       required: "Пожалуйста, заполните все поля!",
//       error: "Количество человек должно быть не менее 1."
//     },
//     uz: {
//       title: "Sayohat",
//       subtitle: "Eng go‘zal shaharlardan bahramand bo‘ling",
//       reasons: "Nima uchun bizni tanlashingiz kerak?",
//       towns: "Shaharlar",
//       addName: "Ismingizni kiriting",
//       add: "Buyurtma berish",
//       list: "Buyurtmalar",
//       peopleWord: "kishi",
//       required: "Iltimos, barcha maydonlarni to‘ldiring!",
//       error: "Kamida 1 kishi kiritishingiz kerak."
//     }
//   }

//   function book() {
//     if (!name.trim() || !selected) {
//       alert(t[lang].required)
//       return
//     }

//     setBookings([
//       ...bookings,
//       {
//         id: Date.now(),
//         name,
//         cityId: selected.id
//       }
//     ])

//     setName("")
//     setShow(false)
//   }

//   return (
//     <div className={`min-h-screen transition-colors duration-300 ${dark
//         ? "bg-zinc-950 text-stone-100"
//         : "bg-stone-100 text-stone-800"
//       }`}>

//       <Header
//         lang={lang}
//         setLang={setLang}
//         dark={dark}
//         toggleTheme={toggleTheme}
//       />

//       <section className={`px-5 py-24 text-center text-white ${dark ? "bg-neutral-900" : "bg-amber-900"
//         }`}>
//         <h1 className="mb-4 text-4xl font-bold md:text-6xl">
//           {t[lang].title}
//         </h1>
//         <p className="text-base md:text-xl">
//           {t[lang].subtitle}
//         </p>
//       </section>

//       <section className="px-6 py-12">
//         <h2 className="mb-8 text-center text-3xl font-bold">
//           {t[lang].reasons}
//         </h2>

//         <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-3">
//           {reasons.map((item) => (
//             <div
//               key={item.id}
//               className={`rounded-xl p-7 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-lg ${dark ? "bg-zinc-900" : "bg-white"
//                 }`}
//             >
//               <h3 className="mb-3 text-xl font-bold">
//                 {lang === "en" ? item.title : lang === "ru" ? item.titleRu : item.titleUz}
//               </h3>
//               <p className={dark ? "text-stone-400" : "text-stone-500"}>
//                 {lang === "en" ? item.text : lang === "ru" ? item.textRu : item.textUz}
//               </p>
//             </div>
//           ))}
//         </div>
//       </section>

//       <section className="px-6 pb-16" id="towns">
//         <h2 className="mb-8 text-center text-3xl font-bold">
//           {t[lang].towns}
//         </h2>

//         <div className="mx-auto grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-4">
//           {places.map((item) => (
//             <Place
//               key={item.id}
//               place={item}
//               lang={lang}
//               dark={dark}
//               onChoose={(place) => {
//                 setSelected(place)
//                 setShow(true)
//               }}
//             />
//           ))}
//         </div>
//       </section>

//       {show && selected && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
//           <div className={`relative w-full max-w-md rounded-2xl p-7 shadow-2xl ${dark ? "bg-zinc-900 text-white" : "bg-white text-stone-800"
//             }`}>
//             <button
//               onClick={() => setShow(false)}
//               className="absolute right-5 top-4 text-2xl text-stone-400 hover:text-amber-600"
//             >
//               ×
//             </button>

//             <h2 className="mb-3 text-2xl font-bold">
//               {lang === "en" ? selected.name : lang === "ru" ? selected.ru : selected.uz}
//             </h2>

//             <p className={`mb-5 ${dark ? "text-stone-400" : "text-stone-500"
//               }`}>
//               {lang === "en" ? selected.text : lang === "ru" ? selected.textRu : selected.textUz}
//             </p>

//             <div className="flex flex-col gap-3">
//               <input
//                 type="text"
//                 placeholder={t[lang].addName}
//                 value={name}
//                 onChange={(e) => setName(e.target.value)}
//                 className={`rounded-lg border p-3 outline-none focus:border-amber-700 ${dark
//                     ? "border-zinc-700 bg-zinc-800 text-white"
//                     : "border-stone-300 bg-white text-stone-800"
//                   }`}
//               />
//             </div>

//             <button
//               onClick={book}
//               className="mt-4 w-full rounded-lg bg-amber-900 py-3 font-semibold text-white transition hover:bg-amber-950"
//             >
//               {t[lang].add}
//             </button>
//           </div>
//         </div>
//       )}

//       {bookings.length > 0 && (
//         <section className="px-6 pb-12">
//           <h2 className="mb-6 text-center text-3xl font-bold">
//             {t[lang].list}
//           </h2>

//           <div className="mx-auto max-w-5xl space-y-3">
//             {bookings.map((item) => {
//               const city = places.find((p) => p.id === item.cityId)

//               return (
//                 <div
//                   key={item.id}
//                   className={`rounded-lg p-5 shadow-sm ${dark ? "bg-zinc-900" : "bg-white"
//                     }`}
//                 >
//                   <b>{item.name}</b> →
//                   {" "}{lang === "en" ? city.name : lang === "ru" ? city.ru : city.uz}
//                   ({city.price}$)
//                 </div>
//               )
//             })}
//           </div>
//         </section>
//       )}

//       <Footer lang={lang} />
//     </div>
//   )
// }


// import React, { useReducer } from 'react'
// import App1 from './App1'

// export function reducer(state, action) {
//   switch (action.type) {
//     case "inc":
//       return state + 1

//     case "dec":
//       return state - 1

//     case "res":
//       return 0

//     default:
//       return state
//   }
// }

// export default function App() {
//   const [count, dispatch] = useReducer(reducer, 0)

//   return (
//     <div className='flex justify-center '>
//       <div className="w-80 py-5 px-5 mt-30 text-4xl rounded-2xl bg-sky-200">
//         <h1>COUNTER</h1><br />
//         <h1>{count}</h1><br />
//         <button className='bg-sky-500 py-2 px-5 rounded-md ms-3 ' onClick={() => dispatch({ type: "inc" })}>+</button>
//         <button className='bg-sky-500 py-2 px-5 rounded-md ms-3 ' onClick={() => dispatch({ type: "res" })}>0</button>
//         <button className='bg-sky-500 py-2 px-5 rounded-md ms-3 ' onClick={() => dispatch({ type: "dec" })}>-</button><br />
//         <App1 />
//       </div>
//     </div>
//   )
// }



// import React, { useReducer } from 'react'

// const initialState = {
//   title: "",
//   desc: "",
//   todos: [],
// }

// function reducer(state, action) {
//   switch (action.type) {

//     case "SET_TODO":
//       return {
//         ...state,
//         [action.payload.name]: action.payload.value
//       }

//     case "ADD_TODO":
//       if (!state.title) return state

//       return {
//         ...state,
//         todos: [...state.todos, {
//           id: Date.now(),
//           title: state.title,
//           desc: state.desc
//         }],
//         title: "",
//         desc: ""
//       }

//     default:
//       return state
//   }
// }

// export default function App() {
//   const [state, dispatch] = useReducer(reducer, initialState)

//   return (
//     <div>
//       <div>
//         <input
//           type="text"
//           className='border'
//           name='title'
//           value={state.title}
//           onChange={(e) => dispatch({
//             type: "SET_TODO",
//             payload: {
//               value: e.target.value,
//               name: e.target.name
//             }
//           })}
//         />

//         <input
//           type="text"
//           className='border'
//           name='desc'
//           value={state.desc}
//           onChange={(e) => dispatch({
//             type: "SET_TODO",
//             payload: {
//               value: e.target.value,
//               name: e.target.name
//             }
//           })}
//         />

//         <button onClick={() => dispatch({ type: "ADD_TODO" })}>
//           Add
//         </button>
//       </div>

//       <div>
//         {state.todos.map((item) => (
//           <div key={item.id}>
//             <h2>{item.title} - {item.desc}</h2>

//           </div>
//         ))}
//       </div>
//     </div>
//   )
// }






// import React, { useReducer } from 'react'
// import Header from './Header'
// import Body from './Body'
// import Footer from './Footer'
// import { initialState, Reducer } from './Reduser'


// export default function App() {
//   const [state, dispatch] = useReducer(Reducer, initialState)
//   return (
//     <div className="min-h-screen bg-stone-100">

//       <Header state={state} dispatch={dispatch} />
//       <Body state={state} dispatch={dispatch} />
//       <Footer state={state} dispatch={dispatch} />
//     </div>
//   )
// }







// import React, { useReducer } from 'react'
// import Header from './Header'
// import Body from './Body'
// import Footer from './Footer'
// import { initialState, reducer } from './Reduser'

// export default function App() {
//   const [state, dispatch] = useReducer(reducer, initialState)
//   return (
//     <div className="min-h-screen bg-stone-100">

//       <Header state={state} dispatch={dispatch} />
//       <Body state={state} dispatch={dispatch} />
//       <Footer state={state} dispatch={dispatch} />

//       <div className="max-w-3xl mx-auto p-6">
//         {state.todos.map((item) => (
//           <div key={item.id} className="bg-white p-5 rounded-xl shadow mb-4">
//             <h2 className="text-xl font-bold text-stone-800">{item.text}</h2>

//             <button onClick={() => dispatch({ type: "DELETE_TODO", payload: item.id })} className="bg-black text-white px-4 py-2 rounded-lg mt-3"> Delete</button>
//           </div>
//         ))}
//       </div>

//     </div>
//   )
// }








// import React, { useCallback, useState } from 'react'

// export default function App() {
//   const [count, setCount] = useState(0)
//   const [name, setName] = useState("")
//   const clickMe = useCallback(() => {
//     console.log("Clicked callback");

//   })
//   console.log(count, "clicked");

//   return (
//     <div>
//       <h1>{count}</h1>
//       <button onClick={() => setCount(count + 1)}>Add +</button>
//       <input type="text" onChange={(e) => setName(e.target.value)} value={name} />
//       <button onClick={clickMe}>Click</button>
//     </div>
//   )
// }





// import { useState } from 'react'
// import Home from './Home1'
// import Quiz from './Quiz'
// import Result from './Result'

// export default function App() {
//   const [page, setPage] = useState('home')
//   const [mode, setMode] = useState('country')
//   const [score, setScore] = useState(0)

//   return (
//     <div className="h-screen bg-neutral-900 text-white">
//       {page === 'home' && (
//         <Home setPage={setPage} setMode={setMode} setScore={setScore} />)}
//       {page === 'quiz' && (
//         <Quiz mode={mode} setPage={setPage} score={score} setScore={setScore} />)}

//       {page === 'result' && (
//         <Result score={score} setPage={setPage} />)}
//     </div>
//   )
// }




// import React from 'react'
// import useAxios from './useAxios'

// export default function App() {
//     const { error, loading, info } = useAxios("https://jsonplaceholder.typicode.com/posts")
//     if (loading) return <h1>Loading...</h1>
//     if (error) return <h1>{error}</h1>
//     return (
//         <div>
//             <ul className='w-150 py-5 px-5 border rounded-3xl bg-gray-900 text-amber-50'>
//                 {info.map((us) => (
//                     <li key={us.id}>
//                         {us.body}
//                     </li>
//                 ))}
//             </ul>

//         </div>
//     )
// }



// import React from 'react'
// import useAxios from './useAxios'
// import New from "./New"

// export default function App() {
//   const { info, error, loading } = useAxios("https://jsonplaceholder.typicode.com/posts")
//   if (loading) return <h1 className='text-center text-5xl'>Loading...</h1>
//   if (error) return <h1>{error}</h1>
//   console.log(info);

//   return (
//     <div className='w-full h-full bg-black text-amber-50'>
//       <h1 className='text-center text-3xl'>USERS</h1>

//       <ul className='w-150 py-5 px-5 border rounded-3xl bg-gray-900 text-amber-50'>
//         {info.map((info) => (
//           <li key={info.id}>
//             {info.title}
//           </li>
//         ))}
//       </ul>
//       <New />
//     </div>
//   )
// }









// import React, { useEffect, useState } from 'react'
// import axios from 'axios'
// const URL = "https://hello-world-2fc07-default-rtdb.asia-southeast1.firebasedatabase.app"
// export default function App() {
//   const [name, setName] = useState("")
//   const [email, setEmail] = useState("")
//   const [users, setUsers] = useState([])
//   const [editId, setEditId] = useState(null)

//   const getUser = async () => {
//     try {
//       const res = await axios.get(`${URL}/new.json`)
//       const data = res.data || {}

//       const result = Object.entries(data).map(([id, item]) => ({
//         id,
//         ...item
//       }))
//       setUsers(result)
//     } catch (err) {
//       console.log(err);

//     }
//   }

//   useEffect(() => {
//     getUser()
//   }, [])

//   const addUser = async () => {
//     if (!name.trim() || !email.trim()) return
//     try {
//       await axios.post(`${URL}/new.json`, {
//         name,
//         email
//       })
//       setName("")
//       setEmail("")
//     } catch (err) {
//       console.log(err);

//     }
//   }

//   const deleteUsers = async (id) => {
//     try {
//       await axios.delete(`${URL}/new/${id}.json`)
//       getUser()
//     } catch (err) {
//       console.log(err);

//     }
//   }

//   const editUser = async () => {
//     try {
//       await axios.patch(`${URL}/new/${editId}.json`, {
//         name,
//         email
//       })
//       setName("")
//       setEmail("")
//       setEditId(null)


//       getUser()

//     } catch (err) {
//       console.log(err);

//     }
//   }

//   const handleSubmit = (user) => {
//     setName(user.name)
//     setEmail(user.email)
//     setEditId(user.id)
//   }


//   return (
//     <div className='w-full h-screen bg-black text-amber-50'>

//       <input className='border py-3 px-2 rounded-xl mt-5' type="text" value={name} onChange={(e) => setName(e.target.value)} /><br />
//       <input className='border rounded-xl py-3 px-2 mt-4' type="text" value={email} onChange={(e) => setEmail(e.target.value)} /> <br />
//       {editId ? (
//         <button className='border py-2 px-3 rounded-3 ms-2' onClick={editUser}>Edit</button>

//       ) : (
//         <button className='ms-15 border py-2 px-3 rounded-3 mt-2' onClick={addUser}>Add</button>

//       )}

//       <ul>
//         {users.map((user) => (
//           <li key={user.id}>
//             {user.name} - {user.email}
//             <button className='border py-2 px-3 rounded-3 ms-2' onClick={() => handleSubmit(user)}>Edit</button>
//             <button className=' border py-2 px-3 rounded-3' onClick={() => deleteUsers(user.id)}>Delete</button>
//           </li>
//         ))}
//       </ul>

//     </div>
//   )
// }












// import React, { useEffect, useState } from 'react'
// import axios from 'axios'
// import image1 from "./assets/image1.png"
// import image2 from "./assets/image2.png"
// import image3 from "./assets/image3.png"
// import image4 from "./assets/image4.png"

// const URL = "https://hello-world-2fc07-default-rtdb.asia-southeast1.firebasedatabase.app/bookings"

// const places = [
//   {
//     id: 1,
//     name: "Maldives",
//     country: "Indian Ocean",
//     price: "$1200",
//     image: image1
//   },
//   {
//     id: 2,
//     name: "Paris",
//     country: "France",
//     price: "$950",
//     image: image2
//   },
//   {
//     id: 3,
//     name: "Bali",
//     country: "Indonesia",
//     price: "$850",
//     image: image3
//   }
// ]

// export default function App() {
//   const [name, setName] = useState("")
//   const [email, setEmail] = useState("")
//   const [destination, setDestination] = useState("")
//   const [bookings, setBookings] = useState([])

//   const getBookings = async () => {
//     try {
//       const res = await axios.get(`${URL}.json`)
//       const data = Object.entries(res.data || {}).map(([id, value]) => ({
//         id,
//         ...value
//       }))
//       setBookings(data)
//     } catch (error) {
//       console.log(error)
//     }
//   }

//   useEffect(() => {
//     getBookings()
//   }, [])

//   const addBooking = async (e) => {
//     e.preventDefault()
//     if (!name || !email || !destination) {
//       alert("Please fill in all fields!")
//       return
//     }

//     try {
//       await axios.post(`${URL}.json`, {
//         name,
//         email,
//         destination
//       })

//       setName("")
//       setEmail("")
//       setDestination("")
//       getBookings()
//       alert("Your trip has been booked!")
//     } catch (error) {
//       console.log(error)
//     }
//   }

//   const deleteBooking = async (id) => {
//     try {
//       await axios.delete(`${URL}/${id}.json`)
//       getBookings()
//     } catch (error) {
//       console.log(error)
//     }
//   }

//   return (
//     <div className="min-h-screen bg-black text-white">
//       <nav className="flex items-center justify-between px-8 md:px-16 py-6">
//         <h1 className="text-2xl font-bold tracking-wide">Dream<span className="text-orange-500">Trip.</span></h1>

//         <div className="hidden md:flex gap-8 text-sm font-medium">
//           <a href="#home" className="hover:text-orange-500">Home</a>
//           <a href="#destinations" className="hover:text-orange-500">Destinations</a>
//           <a href="#booking" className="hover:text-orange-500">Book a trip</a>
//           <a href="#bookings" className="hover:text-orange-500">My bookings</a>
//         </div>

//         <a href="#booking" className="bg-neutral-800 text-white px-5 py-3 rounded-full text-sm hover:bg-orange-500 transition">Get Started</a>
//       </nav>

//       <section id="home" className="px-8 md:px-16 py-16 grid md:grid-cols-2 gap-10 items-center">
//         <div>
//           <p className="text-orange-500 font-semibold mb-4 tracking-widest text-sm">EXPLORE THE WORLD</p>
//           <h1 className="text-5xl md:text-7xl font-bold leading-tight">Discover your next <span className="text-orange-500">adventure.</span></h1>

//           <p className="text-gray-500 mt-6 leading-7 max-w-md">Travel is more than visiting places. It's about creating memories,
//             discovering cultures and experiencing the beauty of our world.</p>

//           <a href="#destinations" className="inline-block mt-8 bg-orange-500 text-white px-8 py-4 rounded-full hover:bg-orange-600 transition">Explore destinations →</a>
//         </div>

//         <div className="relative">
//           <img src={image4} alt="" className="w-full h-130 object-cover object-center bg-center rounded-3xl" />
//           <div className="absolute bottom-5 left-5 bg-white p-4 rounded-2xl shadow-lg">
//             <p className="text-sm text-gray-500">Your next journey</p>
//             <h3 className="font-bold text-lg">Starts here ✈️</h3>
//           </div>
//         </div>
//       </section>

//       <section id="destinations" className="px-8 py-16">
//         <div className="text-center mb-12">
//           <p className="text-orange-500 font-semibold tracking-widest text-sm">TOP DESTINATIONS</p>
//           <h2 className="text-4xl font-bold mt-3">Popular places</h2>
//           <p className="text-gray-500 mt-3">Find the perfect destination for your next trip.</p>
//         </div>

//         <div className="grid grid-cols-3 gap-8">
//           {places.map((place) => (
//             <div key={place.id} className="bg-neutral-800 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition">
//               <img src={place.image} alt={place.name} className="w-full h-64 object-cover" />
//               <div className="p-6">
//                 <div className="flex justify-between items-center">
//                   <h3 className="text-2xl font-bold">{place.name}</h3>
//                   <span className="text-orange-500 font-bold">{place.price}</span>
//                 </div>
//                 <p className="text-gray-500 mt-2">📍 {place.country}</p>
//                 <button onClick={() => {
//                   setDestination(place.name)
//                   document.getElementById("booking").scrollIntoView({
//                     behavior: "smooth"
//                   })
//                 }} className="w-full mt-6 bg-[#222] text-white py-3 rounded-xl hover:bg-orange-500 transition">
//                   Book Now →</button>
//               </div>
//             </div>
//           ))}
//         </div>
//       </section>

//       <section id="booking" className="px-16 py-16">
//         <div className="max-w-2xl mx-auto bg-neutral-800 rounded-3xl p-12 shadow-sm">
//           <div className="text-center mb-8">
//             <p className="text-orange-500 font-semibold tracking-widest text-sm">PLAN YOUR JOURNEY</p>
//             <h2 className="text-3xl font-bold mt-3">Book your trip</h2>
//             <p className="text-gray-500 mt-2">Fill in the form and start your adventure.</p>
//           </div>
//           <form onSubmit={addBooking} className="space-y-5">
//             <div>
//               <label className="block mb-2 font-medium">Your name</label>
//               <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Enter your name" className="w-full border border-gray-200 rounded-xl p-4 outline-none focus:border-orange-500" />
//             </div>

//             <div>
//               <label className="block mb-2 font-medium">Email address</label>
//               <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Enter your email" className="w-full border border-gray-200 rounded-xl p-4 outline-none focus:border-orange-500" />
//             </div>

//             <div>
//               <label className="block mb-2 font-medium">Choose destination</label>
//               <select value={destination} onChange={(e) => setDestination(e.target.value)} className=" bg-black text-white w-full border border-gray-200 rounded-xl p-4 outline-none focus:border-orange-500">
//                 <option value="">Select a destination</option>
//                 {places.map((place) => (
//                   <option key={place.id} value={place.name}>
//                     {place.name}
//                   </option>
//                 ))}
//               </select>
//             </div>

//             <button type="submit" className="w-full bg-orange-500 text-white py-4 rounded-xl font-semibold hover:bg-orange-600 transition">Confirm Booking →</button>
//           </form>
//         </div>
//       </section>

//       <section id="bookings" className="px-8 md:px-16 py-16">
//         <div className="text-center mb-10">
//           <p className="text-orange-500 font-semibold tracking-widest text-sm">YOUR TRAVEL PLANS</p>
//           <h2 className="text-4xl font-bold mt-3">My Bookings</h2>
//         </div>
//         <div className="max-w-3xl mx-auto space-y-4">
//           {bookings.map((booking) => (
//             <div key={booking.id} className="bg-neutral-800 p-6 rounded-2xl flex flex-col md:flex-row justify-between gap-4 items-start md:items-center shadow-sm">
//               <div>
//                 <h3 className="font-bold text-lg">{booking.name}</h3>
//                 <p className="text-gray-500">{booking.email}</p>
//                 <p className="text-orange-500 font-medium mt-1">
//                   📍 {booking.destination}
//                 </p>
//               </div>

//               <button onClick={() => deleteBooking(booking.id)} className="bg-neutral-700 text-red-500 px-5 py-2 rounded-xl hover:bg-red-500 hover:text-white transition">Delete</button>
//             </div>
//           ))
//           }

//         </div>
//       </section>

//       <footer className="bg-black text-white px-8 md:px-16 py-10 text-center">
//         <h2 className="text-2xl font-bold">Dream<span className="text-orange-500">Trip.</span></h2>
//         <p className="text-gray-400 mt-3">Explore more. Travel further. Create memories.</p>
//         <p className="text-gray-500 text-sm mt-8">© 2026 DreamTrip. All rights reserved.</p>
//       </footer>
//     </div>
//   )
// }

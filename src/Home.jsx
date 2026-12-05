// import React, { useContext } from 'react'
// import { LanguageContext } from './LanguageContext'

//export default function Home() {
//     const {lang, text } = useContext(LanguageContext)
//     return (
//         <div>
//             <div>
//                 <h1 className=''>{text[lang].welcome}</h1>
//                 <p>{text[lang].desc}</p>
//             </div>
//         </div>
//     )
// }



import React from 'react'
import { Link } from 'react-router-dom'

export default function Home() {
    return (
        <div>
            <section className="h-650px flex flex-col md:flex-row items-center justify-between px-8 md:px-20 py-16 gap-10">
                <div className="w-xl">
                    <p className="text-gray-500 mb-6">NEW COLLECTION 2026</p>
                    <h1 className="text-6xl md:text-8xl font-black ">DRESS YOUR STYLE.</h1>
                    <p className="text-gray-400 mt-6 leading-7">Discover your style with NOIR. Minimal fashion, timeless design and confidence in every detail.</p>
                    <Link to="/products">
                        <button className="bg-white text-black px-10 py-4 mt-8 font-bold hover:bg-gray-300 transition">SHOP NOW →</button>
                    </Link>
                </div>

                <div className="w-full md:w-[45%]">
                    <img src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=900" className="w-full h-[450px] object-cover rounded-sm" alt="Fashion collection" />
                </div>
            </section>

            <section className="border-t border-gray-800 py-12 text-center">
                <h2 className="text-3xl font-bold tracking-widest">SIMPLE. CLASSIC. NOIR.</h2>
                <p className="text-gray-500 mt-4">Fashion is the way you express yourself.</p>
            </section>
        </div>
    )
}


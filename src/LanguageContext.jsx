// import React, { createContext, useState } from 'react'
// export const LanguageContext = createContext()
// export default function LanguageProvider({ children }) {
//     const [lang, setLang] = useState("uz")
//     const text = {
//         en: {
//             home: "Main page",
//             about: "About",
//             contact: "Contact",
//             welcome: "Welcome to our website",
//             desc: "We are happy that you choose us",
//             footer: "Thaks for you attention",
//         },
//         uz: {
//             home: "Asosiy sahifa",
//             about: "Biz haqimizda",
//             contact: "Aloqa",
//             welcome: "Saytimizga xush kelibsiz",
//             desc: "Bizni tanlaganingiz uchun xursandbiz",
//             footer: "Etiboringiz uchun rahmat",
//         },

//     }


//     return (
//         <div>
//             <LanguageContext.Provider value={{ lang, setLang, text }}>
//                 {children}
//             </LanguageContext.Provider>

//         </div>
//     )
// }

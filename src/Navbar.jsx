

import React, { useContext } from 'react'
import { LanguageContext } from './LanguageContext'

export default function Navbar() {
    const { lang, setLang, text } = useContext(LanguageContext)
    return (
        <div>
            <nav className='flex bg-sky-500 justify-evenly'>
                <h2>Bitsoft IT Academy</h2>
                <ul className='flex'>
                    <li className='me-10'>{text[lang].home}</li>
                    <li className='me-10'>{text[lang].about}</li>
                    <li className='me-10'>{text[lang].contact}</li>
                </ul>
                <button onClick={() => setLang("uz")}>Uz</button>
                <button onClick={() => setLang("en")}>En</button>
            </nav>
        </div>
    )
}

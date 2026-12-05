// import React from 'react'

// export default function Log() {
//     const [message, setMessage] = useState("")
//     const [gender, setGender] = useState("")
//     const [checked, setChecked] = useState(false)
//     const [course, setCourse] = useState("")
//     const [result, setResult] = useState(null)

//     function setAll(e) {
//         e.preventDefault()

//         setResult(
//             <div>
//                 <p>{message}</p>
//                 <p>
//                     {course || "Please choose smth"} - {gender || "Please choose smth"}
//                 </p>
//                 <p>{checked ? "Rozi" : "Norozi"}</p>
//             </div>
//         )
//     }

//     return (
//         <div className='big'>
//             <form onSubmit={setAll} className='log'>
//                 <textarea
//                     value={message}
//                     onChange={(e) => setMessage(e.target.value)}
//                 />
//                 <br /><br />

//                 <select value={course} onChange={(e) => setCourse(e.target.value)}>
//                     <option value="">Kursni tanlang</option>
//                     <option value="Frontend">Frontend</option>
//                     <option value="Backend">Backend</option>
//                     <option value="Fullstack">Fullstack</option>
//                 </select>
//                 <br /><br />

//                 <label>
//                     <input type="radio" name="gender" value="male" checked={gender === "male"} onChange={(e) => setGender(e.target.value)} /> Male</label>
//                 <br /><br />

//                 <label>
//                     <input type="radio" name="gender" value="female" checked={gender === "female"} onChange={(e) => setGender(e.target.value)} />
//                     Female
//                 </label>
//                 <br /><br />
//                 <label>
//                     <input
//                         type="checkbox"
//                         checked={checked}
//                         onChange={(e) => setChecked(e.target.checked)}
//                     />
//                     Lorem, ipsum dolor.
//                 </label>
//                 <br /><br />
//                 <button type="submit">Submit</button>
//             </form>
//             <div>{result}</div>
//         </div>
//     )
// }


// import React, { useState } from 'react'
// import "./App.css"
// export default function App() {
//     const [message, setMessage] = useState("")
//     const [gender, setGender] = useState("")
//     const [checked, setChecked] = useState(false)
//     const [course, setCourse] = useState("")
//     const [result, setResult] = useState(null)

//     function setAll(e) {
//         e.preventDefault()

//         setResult(
//             <div>
//                 <p>{message}</p>
//                 <p>
//                     {course || "Please choose smth"} - {gender || "Please choose smth"}
//                 </p>
//                 <p>{checked ? "Rozi" : "Norozi"}</p>
//             </div>
//         )
//     }

//     return (
//         <div className='big'>
//             <form onSubmit={setAll} className='log'>
//                 <textarea
//                     value={message}
//                     onChange={(e) => setMessage(e.target.value)}
//                 />
//                 <br /><br />

//                 <select value={course} onChange={(e) => setCourse(e.target.value)}>
//                     <option value="">Kursni tanlang</option>
//                     <option value="Frontend">Frontend</option>
//                     <option value="Backend">Backend</option>
//                     <option value="Fullstack">Fullstack</option>
//                 </select>
//                 <br /><br />

//                 <label>
//                     <input type="radio" name="gender" value="male" checked={gender === "male"} onChange={(e) => setGender(e.target.value)} /> Male</label>
//                 <br /><br />

//                 <label>
//                     <input type="radio" name="gender" value="female" checked={gender === "female"} onChange={(e) => setGender(e.target.value)} />
//                     Female
//                 </label>
//                 <br /><br />

//                 <label>
//                     <input
//                         type="checkbox"
//                         checked={checked}
//                         onChange={(e) => setChecked(e.target.checked)}
//                     />
//                     Lorem, ipsum dolor.
//                 </label>
//                 <br /><br />

//                 <button type="submit">Submit</button>
//             </form>

//             <div>{result}</div>
//         </div>
//     )
// }


import React, { useState } from 'react'
export default function Log({ onContinue }) {
    const [message, setMessage] = useState("")
    const [gender, setGender] = useState("")
    const [checked, setChecked] = useState(false)
    const [course, setCourse] = useState("")
    function setAll(e) {
        e.preventDefault()
        onContinue({
            message,
            course,
            gender,
            checked
        })
    }
    return (
        <div className="big">
            <form onSubmit={setAll} className="log">
                <h1>More Information</h1>
                <textarea placeholder="About yourself..." value={message} onChange={(e) => setMessage(e.target.value)} />
                <br />
                <br />
                <select value={course} onChange={(e) => setCourse(e.target.value)}>
                    <option value="">Kursni tanlang</option>
                    <option value="Frontend">Frontend</option>
                    <option value="Backend">Backend</option>
                    <option value="Fullstack">Fullstack</option>
                </select>
                <br />
                <br />
                <label>
                    <input type="radio" name="gender" value="male" checked={gender === "male"} onChange={(e) => setGender(e.target.value)} />Male</label>
                <br />
                <br />
                <label>
                    <input type="radio" name="gender" value="female" checked={gender === "female"} onChange={(e) => setGender(e.target.value)} />Female</label>
                <br />
                <br />
                <label>
                    <input type="checkbox" checked={checked} onChange={(e) => setChecked(e.target.checked)} />Lorem, ipsum dolor.</label>
                <br />
                <br />
                <button type="submit">Add</button>
            </form>
        </div>
    )
}

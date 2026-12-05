// import React, { useState } from 'react'

// export default function Login({ onContinue }) {

//     const [color, setColor] = useState("sienna")
//     const [name, setName] = useState("");
//     const [last, setLast] = useState("");
//     const [age, setAge] = useState("");
//     const [email, setEmail] = useState("");
//     function handleSubmit(e) {
//         e.preventDefault();

//         onContinue({ name, last, age, email });
//     }
//     return (
//         <div className='log'>
//             <h1>Log in</h1>
//             <form onSubmit={handleSubmit}>
//                 <input type="text" placeholder='Name' value={name}
//                     onChange={(e) => setName(e.target.value)} /><br />
//                 <input type="text" placeholder='Last name' value={last}
//                     onChange={(e) => setLast(e.target.value)} /><br />
//                 <input type="text" placeholder='Age' value={age}
//                     onChange={(e) => setAge(e.target.value)} /><br />
//                 <input type="text" placeholder='Email' value={email}
//                     onChange={(e) => setEmail(e.target.value)} /><br />


//                 <button
//                     type="submit"
//                     style={{
//                         background: color,
//                         marginTop: 20,
//                         paddingLeft: 130,
//                         paddingRight: 130
//                     }}
//                     onMouseOver={() => setColor("black")}
//                     onMouseOut={() => setColor("sienna")}
//                 >
//                     Continue
//                 </button>
//             </form>


//         </div>
//     )
// }


import React, { useState } from 'react'
export default function Login({ onContinue }) {
    const [color, setColor] = useState("sienna")
    const [name, setName] = useState("")
    const [last, setLast] = useState("")
    const [age, setAge] = useState("")
    const [email, setEmail] = useState("")
    function handleSubmit(e) {
        e.preventDefault()
        onContinue({
            name,
            last,
            age,
            email
        })
    }
    return (
        <div className="log">
            <h1>Log in</h1>
            <form onSubmit={handleSubmit}>
                <input type="text" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} required />
                <br />
                <input type="text" placeholder="Last name" value={last} onChange={(e) => setLast(e.target.value)} required />
                <br />
                <input type="number" placeholder="Age" value={age} onChange={(e) => setAge(e.target.value)} required />
                <br />
                <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
                <br />
                <button
                    type="submit"
                    style={{
                        background: color,
                        marginTop: 20,
                        paddingLeft: 130,
                        paddingRight: 130
                    }}
                    onMouseOver={() => setColor("black")}
                    onMouseOut={() => setColor("sienna")}
                >Continue</button>
            </form>
        </div>
    )
}

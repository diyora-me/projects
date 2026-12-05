import React, { useState } from 'react'

export default function Login({ onSignup }) {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    function handleSubmit(e) {
        e.preventDefault()
        alert("Login submitted!")
    }

    return (
        <div className="min-h-screen bg-black flex items-center justify-center px-5">
            <div className="w-full w-md">
                <h1 className="text-4xl font-bold text-center">Welcome Back</h1>
                <p className="text-gray-400 text-center mt-3">Login to your Marico account</p>
                <form onSubmit={handleSubmit} className="mt-10 space-y-5">
                    <div>
                        <label className="text-gray-300">Email Address</label>
                        <input type="email" placeholder="Enter your email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full text-gray-50 mt-2 p-4 rounded-lg bg-neutral-900 border border-neutral-700 outline-none focus:border-blue-500" />
                    </div>

                    <div>
                        <label className="text-gray-300">Password</label>
                        <input type="password" placeholder="Enter your password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full text-gray-50 mt-2 p-4 rounded-lg bg-neutral-900 border border-neutral-700 outline-none focus:border-blue-500" />
                    </div>

                    <button className="w-full bg-blue-600 hover:bg-blue-700 py-4 rounded-lg font-semibold">Log in</button>
                </form>
                <p className="text-center text-gray-400 mt-7">Don't have an account?<button onClick={onSignup} className="text-blue-500 ms-2">Sign up</button>
                </p>

            </div>
        </div>
    )
}

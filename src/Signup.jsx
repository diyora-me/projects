import React, { useState } from 'react'

export default function Signup({ onBack, onLogin }) {
    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    function handleSubmit(e) {
        e.preventDefault()
        alert("Account created!")
    }
    return (
        <div className="min-h-screen flex items-center justify-center px-5">
            <div className="w-full max-w-md">
                <h1 className="text-4xl font-bold text-center">Create Account</h1>
                <p className="text-gray-400 text-center mt-3">Join the Marico community</p>
                <form onSubmit={handleSubmit} className="mt-10 space-y-5">
                    <div>
                        <label>Full Name</label>
                        <input type="text" placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} required className="w-full mt-2 p-4 rounded-lg bg-neutral-900 border border-neutral-700 outline-none focus:border-blue-500" />
                    </div>

                    <div>
                        <label>Email Address</label>
                        <input type="email" placeholder="Your email" value={email} nChange={(e) => setEmail(e.target.value)} required className="w-full mt-2 p-4 rounded-lg bg-neutral-900 border border-neutral-700 outline-none focus:border-blue-500" />
                    </div>

                    <div>
                        <label>Password</label>
                        <input type="password" placeholder="Create password" value={password} onChange={(e) => setPassword(e.target.value)} required className="w-full mt-2 p-4 rounded-lg bg-neutral-900 border border-neutral-700 outline-none focus:border-blue-500" />
                    </div>

                    <button className="w-full bg-blue-600 hover:bg-blue-700 py-4 rounded-lg font-semibold">
                        Create Account
                    </button>

                </form>

                <p className="text-center text-gray-400 mt-7">
                    Already have an account?
                    <button onClick={onLogin} className="text-blue-500 ms-2">
                        Log in
                    </button>
                </p>

            </div>
        </div>
    )
}

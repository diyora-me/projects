
import React, { useState } from 'react'

export default function Contact() {
    const [form, setForm] = useState({
        name: "",
        email: "",
        password: "",
        age: "",
        date: "",
        gender: "",
        subscribe: false,
        rating: 5,
        message: ""
    })

    const [submitted, setSubmitted] = useState(false)

    function handleChange(e) {
        const { name, value, type, checked } = e.target

        setForm({
            ...form,
            [name]: type === "checkbox" ? checked : value
        })
    }

    function handleSubmit(e) {
        e.preventDefault()
        setSubmitted(true)
        console.log(form)
    }

    return (
        <div className="min-h-screen px-6 py-16 flex justify-center">
            <div className="w-full max-w-xl">

                <h1 className="text-4xl font-bold text-center">
                    CONTACT US
                </h1>

                <p className="text-gray-500 text-center mt-3 mb-10">
                    We'd love to hear from you.
                </p>

                <form onSubmit={handleSubmit} className="bg-[#1C1C1C] p-8 space-y-5">

                    <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Full name"
                        required
                        className="w-full bg-[#292929] p-4 outline-none"
                    />

                    <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="Email address"
                        required
                        className="w-full bg-[#292929] p-4 outline-none"
                    />

                    <input
                        type="password"
                        name="password"
                        value={form.password}
                        onChange={handleChange}
                        placeholder="Password"
                        required
                        className="w-full bg-[#292929] p-4 outline-none"
                    />

                    <input
                        type="number"
                        name="age"
                        value={form.age}
                        onChange={handleChange}
                        placeholder="Your age"
                        className="w-full bg-[#292929] p-4 outline-none"
                    />

                    <div>
                        <label className="text-gray-400 block mb-2">
                            Preferred date
                        </label>
                        <input
                            type="date"
                            name="date"
                            value={form.date}
                            onChange={handleChange}
                            className="w-full bg-[#292929] p-4 text-white"
                        />
                    </div>

                    <div>
                        <p className="text-gray-400 mb-3">Gender</p>

                        <div className="flex gap-6">
                            <label className="flex gap-2">
                                <input
                                    type="radio"
                                    name="gender"
                                    value="Male"
                                    checked={form.gender === "Male"}
                                    onChange={handleChange}
                                />
                                Male
                            </label>

                            <label className="flex gap-2">
                                <input
                                    type="radio"
                                    name="gender"
                                    value="Female"
                                    checked={form.gender === "Female"}
                                    onChange={handleChange}
                                />
                                Female
                            </label>
                        </div>
                    </div>

                    <label className="flex gap-3 items-center">
                        <input
                            type="checkbox"
                            name="subscribe"
                            checked={form.subscribe}
                            onChange={handleChange}
                        />
                        Subscribe to our updates
                    </label>

                    <div>
                        <label className="block text-gray-400 mb-3">
                            Rate our store: {form.rating}
                        </label>

                        <input
                            type="range"
                            name="rating"
                            min="1"
                            max="10"
                            value={form.rating}
                            onChange={handleChange}
                            className="w-full accent-white"
                        />
                    </div>

                    <textarea
                        name="message"
                        value={form.message}
                        onChange={handleChange}
                        placeholder="Your message..."
                        rows="4"
                        className="w-full bg-[#292929] p-4 outline-none resize-none"
                    />

                    <button
                        type="submit"
                        className="w-full bg-white text-black py-4 font-bold hover:bg-gray-300"
                    >
                        SEND MESSAGE
                    </button>

                    {submitted && (
                        <p className="text-green-400 text-center">
                            Your message has been submitted!
                        </p>
                    )}

                </form>
            </div>
        </div>
    )
}

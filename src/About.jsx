import React from 'react'

export default function About() {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center text-center px-6">
            <p className="text-blue-500 font-semibold">ABOUT MARICO</p>
            <h1 className="text-6xl font-bold mt-5">Your Audience. Your Future.</h1>
            <p className="text-gray-400 text-xl max-w-2xl mt-8">
                Marico helps creators bring their content together and build
                stronger connections with their audience.
            </p>
            <div className="grid md:grid-cols-3 gap-8 mt-16">
                <div className="bg-neutral-900 p-8 rounded-xl">
                    <h2 className="text-2xl font-bold">Our Mission</h2>
                    <p className="text-gray-400 mt-4">Help creators own their audience.</p>
                </div>
                <div className="bg-neutral-900 p-8 rounded-xl">
                    <h2 className="text-2xl font-bold">Our Vision</h2>
                    <p className="text-gray-400 mt-4">Make content sharing simple.</p>
                </div>
                <div className="bg-neutral-900 p-8 rounded-xl">
                    <h2 className="text-2xl font-bold">Our Goal</h2>
                    <p className="text-gray-400 mt-4">Give creators more freedom.</p>
                </div>
            </div>
        </div>
    )
}

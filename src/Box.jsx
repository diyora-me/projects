import React from 'react'
import { Link, Outlet } from 'react-router-dom'

export default function Box() {
    return (
        <div className="w-full h-screen flex justify-center bg-gray-500/50">
            <div className="w-md h-70 bg-black text-gray-50 text-center mt-40 py-5 px-20 rounded-md">
                <h1 className='mb-5'>Welcome to the box page</h1>
                <Link to="page1" className='bg-gray-600 text-gray-50 py-2 px-3 rounded-md ms-3'>Page1</Link>
                <Link to="page2" className='bg-gray-600 text-gray-50 py-2 px-3 rounded-md ms-3'>Page2</Link>
                <Link to="page3" className='bg-gray-600 text-gray-50 py-2 px-3 rounded-md ms-3'>Page3</Link>
                <Outlet />

                <Link to="/" className='bg-sky-600 text-gray-50 py-2 px-3 rounded-md ms-3 mt-10'>Go back</Link>

            </div>
        </div>
    )
}

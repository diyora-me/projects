
import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'

export default function Products() {
    const [products, setProducts] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")
    useEffect(() => {
        axios.get("https://dummyjson.com/products?limit=100")
            .then((res) => {
                const clothes = res.data.products.filter((item) =>
                    ["mens-shirts", "mens-shoes", "womens-dresses",
                        "womens-shoes", "tops"].includes(item.category)
                )
                setProducts(clothes)
                console.log(clothes);

            })
            .catch((err) => {
                setError("Something went wrong!")
            })
            .finally(() => {
                setLoading(false)
            })
    }, [])

    if (loading) {
        return <h1 className="text-center text-2xl py-32">Loading...</h1>
    }
    if (error) {
        return <h1 className="text-center text-red-500 py-32">{error}</h1>
    }
    return (
        <div className="px-6 md:px-16 py-16">
            <h1 className="text-4xl font-bold mb-3">OUR COLLECTION</h1>
            <p className="text-gray-500 mb-12">Find your own style.</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {products.map((item) => (
                    <div key={item.id} className="bg-zins-700 p-4">
                        <img src={item.thumbnail} alt={item.title} className="w-full h-64 object-cover" />
                        <h2 className="text-lg font-semibold mt-4">{item.title}</h2>
                        <p className="text-gray-400 mt-2">${item.price}</p>
                        <Link to={`/details/${item.id}`}>
                            <button className="w-full bg-white text-black py-3 mt-5 font-semibold hover:bg-gray-300">VIEW DETAILS</button>
                        </Link>
                    </div>
                ))}
            </div>
        </div>
    )
}

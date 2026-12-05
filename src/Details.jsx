
import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useParams } from 'react-router-dom'

export default function Details() {
    const { id } = useParams()

    const [product, setProduct] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")

    useEffect(() => {
        axios.get(`https://dummyjson.com/products/${id}`)
            .then((res) => {
                setProduct(res.data)
            })
            .catch(() => {
                setError("Product not found!")
            })
            .finally(() => {
                setLoading(false)
            })
    }, [id])

    if (loading) {
        return <h1 className="text-center py-32">Loading...</h1>
    }

    if (error) {
        return <h1 className="text-center py-32">{error}</h1>
    }

    return (
        <div className="px-8 md:px-20 py-16 flex flex-col md:flex-row gap-12">
            <img src={product.thumbnail} alt={product.title} className="w-full md:w-1/2 h-[450px] object-cover" />

            <div className="flex flex-col justify-center">
                <p className="text-gray-500 uppercase tracking-widest">
                    {product.category}
                </p>

                <h1 className="text-4xl font-bold mt-4">
                    {product.title}
                </h1>

                <p className="text-gray-400 mt-6 leading-7">
                    {product.description}
                </p>

                <h2 className="text-3xl mt-6 font-bold">
                    ${product.price}
                </h2>
            </div>
        </div>
    )
}

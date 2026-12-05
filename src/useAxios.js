import React, { useEffect, useState } from 'react'
import axios from 'axios'

export default function useAxios(url) {
    const [info, setInfo] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
        const getInfo = async () => {
            try {
                setLoading(true)
                setError(null)

                const res = await axios.get(url)
                setInfo(res.data)

            } catch (err) {
                setError(err.message)

            } finally {
                setLoading(false)
            }
        }

        getInfo()
    }, [url])

    return { info, error, loading }
}

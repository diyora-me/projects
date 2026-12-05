import { useState, useEffect, useCallback } from 'react'
import axios from 'axios'
const URL = "https://hello-world-2fc07-default-rtdb.asia-southeast1.firebasedatabase.app/lily"
export default function useLetters() {
    const [letters, setLetters] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")
    const getLetters = useCallback(async () => {
        try {
            setLoading(true)
            const res = await axios.get(`${URL}/letters.json`)
            const data = res.data || {}
            const formatted = Object.keys(data).map(id => ({
                id,
                ...data[id]
            }))
            setLetters(formatted)
            setError("")
        } catch (err) {
            setError("Something went wrong!")
        } finally {
            setLoading(false)
        }
    }, [])
    useEffect(() => {
        getLetters()
    }, [getLetters])
    const addLetter = async (letter) => {
        try {
            const res = await axios.post(
                `${URL}/letters.json`,
                letter
            )
            setLetters(prev => [
                ...prev,
                { id: res.data.name, ...letter }
            ])
        } catch (err) {
            setError("Could not save your letter!")
        }
    }
    const deleteLetter = async (id) => {
        try {
            await axios.delete(`${URL}/letters/${id}.json`)
            setLetters(prev =>
                prev.filter(letter => letter.id !== id)
            )
        } catch (err) {
            setError("Could not delete your letter!")
        }
    }
    return {
        letters,
        loading,
        error,
        addLetter,
        deleteLetter
    }
}

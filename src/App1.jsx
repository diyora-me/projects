import { useReducer } from "react"
import { reducer } from "./App"

export default function App1() {
    const [qiymat, dispatch] = useReducer(reducer, 1)
    return (
        <div>
            <h1>{qiymat}</h1>
            <button className='bg-gray-500 py-2 px-5 rounded-md ms-3 ' onClick={() => dispatch({ type: "inc" })}>+</button>
            <button className='bg-gray-500 py-2 px-5 rounded-md ms-3 ' onClick={() => dispatch({ type: "res" })}>0</button>
            <button className='bg-gray-500 py-2 px-5 rounded-md ms-3 ' onClick={() => dispatch({ type: "dec" })}>-</button>
        </div>
    )
}

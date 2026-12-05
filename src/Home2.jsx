import { useContext } from 'react'
import { RuslanContext } from './App'

export default function Home() {
    const { arr } = useContext(RuslanContext)
    console.log(arr);

    return (
        <div>

            {arr.map((it) => (
                <h1>{it.name} -- {it.age}</h1>
            ))}

        </div>
    )
}
import React from 'react'
export default function Home1({ setPage, setMode, setScore }) {
    const startQuiz = (mode) => {
        setMode(mode)
        setScore(0)
        setPage('quiz')
    }
    return (
        <div className="h-screen flex flex-col items-center justify-center gap-7">
            <h1 className="text-5xl font-bold">World Quiz</h1>
            <p className="text-gray-400">
                Test your knowledge about the world!
            </p>
            <div className="flex flex-col gap-4 w-72">
                <button onClick={() => startQuiz('country')}
                    className=" bg-neutral-800 p-4 rounded-xl hover:bg-neutral-700">
                    Guess the Country
                </button>
                <button onClick={() => startQuiz('capital')}
                    className=" bg-neutral-800 p-4 rounded-xl hover:bg-neutral-700">
                    Guess the Capital
                </button>

                <button onClick={() => startQuiz('flag')}
                    className=" bg-neutral-800 p-4 rounded-xl hover:bg-neutral-700">
                    Guess the Flag
                </button>

            </div>
        </div>
    )
}
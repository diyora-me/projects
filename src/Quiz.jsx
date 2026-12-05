import { useState, useMemo, useCallback } from 'react'
import countries from './Country'

export default function Quiz({ mode, setPage, score, setScore }) {
    const [question, setQuestion] = useState(0)
    const [selected, setSelected] = useState(null)
    const [answered, setAnswered] = useState(false)
    const questions = useMemo(() => {
        return [...countries]
            .sort(() => Math.random() - 0.5)
            .slice(0, 10)
    }, [])
    const current = questions[question]
    const answers = useMemo(() => {
        if (!current) return []
        return [...countries]
            .filter(item => item.name !== current.name)
            .sort(() => Math.random() - 0.5)
            .slice(0, 3)
            .concat(current)
            .sort(() => Math.random() - 0.5)
    }, [current])
    const correctAnswer = mode === 'capital'
        ? current?.capital
        : mode === 'flag'
            ? current?.flag
            : current?.name

    const checkAnswer = useCallback(() => {
        if (selected === null || answered) return
        if (selected === correctAnswer) {
            setScore(prev => prev + 10)
        }
        setAnswered(true)

    }, [selected, answered, correctAnswer, setScore])
    const nextQuestion = () => {
        if (question < 9) {
            setQuestion(prev => prev + 1)
            setSelected(null)
            setAnswered(false)
        } else {
            setPage('result')
        }
    }
    if (!current) return null
    return (
        <div className="screen flex flex-col items-center justify-center gap-7 p-6">

            <div className="flex justify-between w-full text-gray-400">
                <p>Question {question + 1}/10</p>
                <p>Score: {score}</p>
            </div>

            <h2 className="text-2xl font-bold text-white">
                {mode === 'country' && 'Which country is this flag?'}
                {mode === 'capital' && 'What is the capital of this country?'}
                {mode === 'flag' && 'Choose the correct flag!'}
            </h2>
            <div className="text-7xl text-white">
                {mode === 'country' && (
                    <img src={current.flag} className="w-40 h-24 object-cover rounded-lg" />
                )}
                {mode === 'capital' && current.name}
                {mode === 'flag' && current.name}
            </div>

            <div className="grid grid-cols-2 gap-4 w-full max-w-xl">

                {answers.map(item => {

                    const value = mode === 'capital'
                        ? item.capital
                        : mode === 'flag'
                            ? item.flag
                            : item.name

                    return (
                        <button
                            key={item.name}
                            onClick={() => !answered && setSelected(value)}
                            className={`p-5 rounded-xl bg-neutral-800 border text-white
                                ${selected === value ? 'border-white' : 'border-neutral-700'}
                                ${answered && value === correctAnswer ? 'border-green-500' : ''}
                            `}
                        >
                            {mode === 'flag' ? (
                                <img src={value} className="w-20 h-12 object-cover rounded" />
                            ) : (
                                value
                            )}
                        </button>
                    )
                })}

            </div>
            {answered && (
                <p className="text-white">
                    {selected === correctAnswer
                        ? 'Correct!'
                        : 'Wrong answer!'}
                </p>
            )}
            {!answered ? (
                <button
                    onClick={checkAnswer}
                    disabled={selected === null}
                    className="bg-white text-black px-10 py-3 rounded-xl disabled:opacity-40"
                >
                    Check Answer
                </button>
            ) : (
                <button
                    onClick={nextQuestion}
                    className="bg-white text-black px-10 py-3 rounded-xl"
                >
                    {question === 9 ? 'See Result' : 'Next'}
                </button>
            )}

        </div>
    )
}

export default function Result({ score, setPage }) {

    return (
        <div className="min-h-screen flex flex-col items-center justify-center gap-7">

            <h1 className="text-4xl font-bold">
                Quiz Completed!
            </h1>

            <p className="text-3xl">
                {score} / 100
            </p>

            <button
                onClick={() => setPage('home')}
                className="bg-white text-black px-10 py-3 rounded-xl"
            >
                Play Again
            </button>

        </div>
    )
}
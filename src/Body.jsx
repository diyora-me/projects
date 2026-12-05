export default function Body({ state, dispatch }) {
    return (
        <main className="flex flex-col items-center gap-5 py-30 h-full">
            <h2 className="text-3xl font-bold text-stone-800">
                Welcome to My Todo
            </h2>
            <div className="flex gap-3">
                <input
                    value={state.body}
                    placeholder="Last name"
                    onChange={(e) => dispatch({
                        type: "BODY",
                        payload: e.target.value
                    })}
                    className="border border-stone-300 p-3 rounded-lg outline-none"
                />
                <button onClick={() => dispatch({ type: "ADD_BODY" })} className="bg-stone-900 text-white px-5 rounded-lg">
                    Add
                </button>
            </div>

        </main>
    )
}

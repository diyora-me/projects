export default function Header({ state, dispatch }) {
    return (
        <header className="bg-stone-900 p-6 flex justify-between items-center">
            <h1 className="text-white text-2xl font-bold">My Todo</h1>
            <div className="flex gap-3">
                <input
                    value={state.header}
                    placeholder="Name"
                    onChange={(e) => dispatch({
                        type: "HEADER",
                        payload: e.target.value
                    })}
                    className="p-2 rounded-lg outline-none text-amber-50 border"
                />
                <button onClick={() => dispatch({ type: "ADD_HEADER" })} className="bg-white text-stone-900 px-4 rounded-lg">Add</button>
            </div>

        </header>
    )
}

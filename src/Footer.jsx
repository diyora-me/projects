export default function Footer({ state, dispatch }) {
    return (
        <footer className="bg-stone-900 p-8 flex justify-center gap-3">
            <input
                value={state.footer}
                placeholder="Age"
                onChange={(e) => dispatch({
                    type: "FOOTER",
                    payload: e.target.value
                })} className="p-3 rounded-lg outline-none border text-amber-50" />
            <button onClick={() => dispatch({ type: "ADD_FOOTER" })} className="bg-white text-stone-900 px-5 rounded-lg">
                Add
            </button>

        </footer>
    )
}

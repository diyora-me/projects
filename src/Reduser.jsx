export const initialState = {
    header: "",
    body: "",
    footer: "",
    todos: [],
}
export function reducer(state, action) {
    switch (action.type) {
        case "HEADER":
            return {
                ...state,
                header: action.payload
            }
        case "BODY":
            return {
                ...state,
                body: action.payload
            }
        case "FOOTER":
            return {
                ...state,
                footer: action.payload
            }
        case "ADD_HEADER":
            if (!state.header) return state
            return {
                ...state,
                todos: [...state.todos, {
                    id: Date.now(),
                    text: state.header
                }],
                header: ""
            }
        case "ADD_BODY":
            if (!state.body) return state
            return {
                ...state,
                todos: [...state.todos, {
                    id: Date.now(),
                    text: state.body
                }],
                body: ""
            }
        case "ADD_FOOTER":
            if (!state.footer) return state
            return {
                ...state,
                todos: [...state.todos, {
                    id: Date.now(),
                    text: state.footer
                }],
                footer: ""
            }
        case "DELETE_TODO":
            return {
                ...state,
                todos: state.todos.filter(item => item.id !== action.payload)
            }
        default:
            return state
    }
}

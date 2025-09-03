import React, { useReducer } from "react";
function counterReducer(state: number, action: { type: string }) {
    switch (action.type) {
        case "increment":
        return state + 1;
        case "decrement":
        return state - 1;
        default:
        return state;
    }
}
export default function Counter() {
    const [count, dispatch] = useReducer(counterReducer, 0);

    return (
        <div>
        <h1>Số đếm: {count}</h1>
        <div>
            <button
            onClick={() => dispatch({ type: "increment" })}
            >
            Tăng
            </button>
            <button
            onClick={() => dispatch({ type: "decrement" })}>
            Giảm
            </button>
        </div>
        </div>
    );
}
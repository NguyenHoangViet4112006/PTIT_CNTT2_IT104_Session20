import React, { useReducer } from "react";
function formReducer(state, action) {
    switch (action.type) {
        case "UPDATE_FIELD":
        return {
            ...state,
            [action.field]: action.value,
        };
        default:
        return state;
    }
    }

    export default function UserForm() {
    const [state, dispatch] = useReducer(formReducer, {
        name: "",
        email: "",
    });

    const handleChange = (e) => {
        dispatch({
        type: "UPDATE_FIELD",
        field: e.target.name,
        value: e.target.value,
        });
    };

    return (
        <div>
        <h2>User Information Form</h2>

        <div>
            <label>Tên:</label>
            <input
            type="text"
            name="name"
            value={state.name}
            onChange={handleChange}
            />
        </div>

        <div>
            <label>Email:</label>
            <input
            type="email"
            name="email"
            value={state.email}
            onChange={handleChange}
            />
        </div>

        <div>
            <h4>Thông tin người dùng:</h4>
            <p>
            <b>Tên:</b> {state.name || "(Chưa nhập)"}
            </p>
            <p>
            <b>Email:</b> {state.email || "(Chưa nhập)"}
            </p>
        </div>
        </div>
    );
}
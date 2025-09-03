import React, { useState, useRef, useEffect } from "react";

function Modal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
    const inputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        if (isOpen && inputRef.current) {
        inputRef.current.focus();
        }
    }, [isOpen]);
    if (!isOpen) return null;

    return (
        <div
        style={{
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
        }}
        >
        <div
            style={{
            padding: "20px",
            borderRadius: "8px",
            minWidth: "300px",
            }}
        >
            <h2>Đăng nhập</h2>
            <input
            ref={inputRef}
            type="text"
            placeholder="Nhập tên người dùng"
            style={{ width: "100%", padding: "8px", marginBottom: "10px" }}
            />
            <br />
            <button
            onClick={onClose}
            style={{
                background: "red",
                border: "none",
                padding: "8px 12px",
            }}
            >
            Đóng
            </button>
        </div>
        </div>
    );
    }

    export default function App() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div style={{ padding: "20px" }}>
        <h2>Ứng dụng React với Modal và Focus Input</h2>
        <button
            onClick={() => setIsOpen(true)}
            style={{
            padding: "10px 16px",
            background: "green",
            }}
        >
            Mở Modal
        </button>

        <Modal isOpen={isOpen} onClose={() => setIsOpen(false)} />
        </div>
    );
}
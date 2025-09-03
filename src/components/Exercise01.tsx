import React, { useState } from 'react';
export default function Exercise01(){

    const [inputValue, setInputValue] = useState('');
    const isValid = inputValue.length > 5;
    return (
        <div>
        <h2>Kiểm tra độ dài chuỗi nhập vào</h2>
        <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
        />
        {
            isValid && <p style={{ color: 'red' }}>Chuỗi nhập vào dài hơn 5 ký tự</p>
        }
        </div>
    );
};
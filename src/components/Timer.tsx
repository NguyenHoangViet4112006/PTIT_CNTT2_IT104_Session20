import React, { useState, useEffect } from 'react'

export default function Timer() {
    const[count, setCount]=useState(0);
    useEffect(()=>{
        const time=setInterval(()=>{
            setCount((prevCount)=>prevCount+1);
        },1000);
        return()=>{
            clearInterval(time);
        }
    }, [0])
    return (
        <div>
            <p>Thời gian hiện tại {count}</p>
        </div>
    )
}
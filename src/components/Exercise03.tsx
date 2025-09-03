import React, { useEffect } from 'react'

export default function Exercise03() {
    useEffect(()=>{
        console.log('Component đã được render lần đầu');
    }, [])
    return (
        <div>
            Chào mừng bạn đến với ứng dụng của chúng tôi
        </div>
    )
}

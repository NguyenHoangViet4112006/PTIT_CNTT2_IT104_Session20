import React, { useState, useEffect } from 'react'

export default function PageTitle() {
    const[name, setName]=useState('');
    useEffect(()=>{
        document.title=name
    },[name]);
    return(
        <div>
            <h2>
                Chào mừng bạn đến với chúng tôi
            </h2>
            <input type="text" placeholder="Nhập tên của bạn" value={name} onChange={(e)=>setName(e.target.value)} />
            <div>Tiêu đề trang sẽ thay đổi khi bạn nhập tên vào trường trên</div>
        </div>
    )
}
import React, { useState } from 'react'

export default function NumberInput({ onConfirm }){
  const [value, setValue] = useState('')

  const confirm = () => {
    const n = Number(value)
    if(Number.isFinite(n)){
      onConfirm(n)
      setValue('')
    }
  }

  return (
    <div className="row">
      <input
        className="input"
        type="number"
        placeholder="Enter number"
        value={value}
        onChange={(e)=>setValue(e.target.value)}
      />
      <button className="btn" onClick={confirm}>Reveal Spin Card</button>
    </div>
  )
}

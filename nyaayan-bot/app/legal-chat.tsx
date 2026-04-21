'use client'
import { useState } from 'react'

export function LegalChat(){
  const [messages,setMessages]=useState<string[]>([])
  const [input,setInput]=useState('')

  const send=()=>{
    if(!input) return
    setMessages([...messages,"You: "+input,"AI: This is a demo response"])
    setInput('')
  }

  return (
    <div style={{flex:1,padding:20,display:'flex',flexDirection:'column'}}>
      <div style={{flex:1,overflow:'auto'}}>
        {messages.map((m,i)=><div key={i}>{m}</div>)}
      </div>
      <div style={{display:'flex',gap:8}}>
        <input value={input} onChange={e=>setInput(e.target.value)} style={{flex:1}}/>
        <button onClick={send}>Send</button>
      </div>
    </div>
  )
}
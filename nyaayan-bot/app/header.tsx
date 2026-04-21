import { Scale } from 'lucide-react'
export function Header(){
  return (
    <div style={{padding:16,borderBottom:'1px solid #ddd',display:'flex',alignItems:'center',gap:8}}>
      <Scale/> <b>Legal Assist</b>
    </div>
  )
}
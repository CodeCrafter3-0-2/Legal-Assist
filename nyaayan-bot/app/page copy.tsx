import { Header } from '@/components/header'
import { Sidebar } from '@/components/sidebar'
import { LegalChat } from '@/components/legal-chat'

export default function Home(){
  return (
    <div style={{display:'flex',flexDirection:'column',height:'100vh'}}>
      <Header/>
      <div style={{display:'flex',flex:1}}>
        <Sidebar/>
        <LegalChat/>
      </div>
    </div>
  )
}
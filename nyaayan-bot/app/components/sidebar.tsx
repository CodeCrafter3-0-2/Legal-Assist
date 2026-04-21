export function Sidebar(){
  const items=['Employment','Tenant','Family','Consumer','Contracts']
  return (
    <div style={{width:220,borderRight:'1px solid #ddd',padding:10}}>
      <h4>Topics</h4>
      {items.map(i=><div key={i} style={{padding:6,cursor:'pointer'}}>{i}</div>)}
    </div>
  )
}
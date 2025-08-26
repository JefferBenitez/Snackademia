const CATS = ["Bebidas frias","Cafe","Postres","Label","Label"];
const ITEMS = [
  {id:1, title:"Tinto", price:1000},
  {id:2, title:"Cafe con leche", price:2000},
  {id:3, title:"Capucchino", price:3000},
];
export default function Menu(){
  const active = 1; // solo UI
  return (
    <div className="container">
      <h2 style={{fontWeight:700, fontSize:"1.4rem", marginBottom:12}}>¿Qué quieres pedir hoy?</h2>
      <div className="row" style={{marginBottom:16}}>
        {CATS.map((c,i)=>(
          <span key={i} className="badge" style={{background:i===active?"#18181b":"#fff", color:i===active?"#fff":"#18181b"}}>{c}</span>
        ))}
      </div>
      <div className="grid">
        {ITEMS.map(i=>(
          <div key={i.id} className="card">
            <div className="thumb"></div>
            <div style={{marginTop:12, fontWeight:700}}>{i.title}</div>
            <div style={{color:"#52525b"}}>{i.price}</div>
          </div>
        ))}
        {[...Array(6)].map((_,k)=>(
          <div key={`s${k}`} className="card skeleton">
            <div className="thumb"></div>
            <div style={{marginTop:12, fontWeight:600}}>Title</div>
            <div style={{fontSize:".9rem"}}>Updated today</div>
          </div>
        ))}
      </div>
    </div>
  );
}

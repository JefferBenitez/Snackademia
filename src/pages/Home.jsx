import { Link } from "react-router-dom";
export default function Home(){
  return (
    <div className="container">
      <div className="logo">🍪📖</div><h1 className="title brand">SNACKADEMIA</h1>
      <div className="stack" style={{marginTop:24}}>
        <Link className="btn full" to="/menu">Menu</Link>
        <button className="btn full">Reseñas</button>
        <button className="btn full">Mi pedido</button>
        <Link className="btn btn--outline full" to="/">Cerrar sesión</Link>
      </div>
    </div>
  );
}

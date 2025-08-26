import { Link } from "react-router-dom";
export default function Landing(){
  return (
    <div className="container">
      <div className="logo">🍪📖</div>
      <h1 className="title brand">SNACKADEMIA</h1>
      <div className="stack" style={{marginTop:24}}>
        <Link className="btn full" to="/signin">Inicia sesión</Link>
        <button className="btn btn--outline full">Regístrate</button>
      </div>
    </div>
  );
}

import { useState } from "react";
export default function Forgot(){
  const [email,setEmail]=useState("");
  function submit(e){ e.preventDefault(); alert("Te enviamos un enlace (demo)."); }
  return (
    <div className="container">
      <div className="logo">🍪📖</div><h1 className="title brand">SNACKADEMIA</h1>
      <form onSubmit={submit} className="card" style={{marginTop:16}}>
        <p className="help">Ingresa tu correo para restablecer tu contraseña</p>
        <input className="input" value={email} onChange={e=>setEmail(e.target.value)} placeholder="Value"/>
        <button className="btn full" style={{marginTop:16}}>Recupera tu contraseña</button>
      </form>
    </div>
  );
}

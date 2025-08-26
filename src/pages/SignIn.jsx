import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
export default function SignIn(){
  const [email,setEmail]=useState(""); const [pass,setPass]=useState("");
  const nav = useNavigate();
  function submit(e){ e.preventDefault(); if(email && pass) nav("/home"); }
  return (
    <div className="container">
      <div className="logo">🍪📖</div><h1 className="title brand">SNACKADEMIA</h1>
      <form onSubmit={submit} className="card" style={{marginTop:16}}>
        <label className="label">Email</label>
        <input className="input" value={email} onChange={e=>setEmail(e.target.value)} placeholder="Value"/>
        <label className="label">Contraseña</label>
        <input className="input" type="password" value={pass} onChange={e=>setPass(e.target.value)} placeholder="Value"/>
        <button className="btn full" style={{marginTop:16}}>Sign In</button>
        <div style={{marginTop:12}}><Link to="/forgot" className="help">¿Olvidaste tu contraseña?</Link></div>
      </form>
    </div>
  );
}

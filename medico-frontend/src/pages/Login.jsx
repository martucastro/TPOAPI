import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "../state/AppContext";

export default function Login() {
  const { login } = useApp();
  const nav = useNavigate();
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");
  const [err, setErr] = useState("");

  const onSubmit = (e) => {
    e.preventDefault();
    const res = login(user, pass);
    if (res.ok) nav("/admin");
    else setErr(res.msg);
  };

  return (
    <form className="card" onSubmit={onSubmit} style={{ maxWidth:420, margin:"0 auto" }}>
      <h1>Acceso médico/secretaría</h1>
      <div style={{ marginTop:12 }}>
        <label>Usuario</label>
        <input className="input" value={user} onChange={e=>setUser(e.target.value)} />
      </div>
      <div style={{ marginTop:12 }}>
        <label>Contraseña</label>
        <input className="input" type="password" value={pass} onChange={e=>setPass(e.target.value)} />
      </div>
      {err && <p style={{ color:"#b42318", fontSize:14, marginTop:8 }}>{err}</p>}
      <button className="btn" style={{ marginTop:14, width:"100%" }}>Ingresar</button>
      <p style={{ fontSize:12, color:"#555", marginTop:8 }}>Demo: usuario <code>medico</code> / pass <code>medico123</code></p>
    </form>
  );
}
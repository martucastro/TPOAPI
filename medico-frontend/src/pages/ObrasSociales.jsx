import { useState } from "react";
import { useApp } from "../state/AppContext";

export default function ObrasSociales() {
  const { obras, addObra, editObra, delObra } = useApp();
  const [nueva, setNueva] = useState("");
  const [editIdx, setEditIdx] = useState(-1);
  const [editVal, setEditVal] = useState("");

  return (
    <section className="section">
      <div className="container card" style={{ maxWidth:760 }}>
        <h1>Administración de Obras Sociales</h1>

        <div style={{ display:"flex", gap:10, marginTop:12 }}>
          <input className="input" placeholder="Nueva obra social" value={nueva} onChange={e=>setNueva(e.target.value)} />
          <button className="btn primary" onClick={()=>{
            if (nueva.trim()){ addObra(nueva.trim()); setNueva(""); }
          }}>Agregar</button>
        </div>

        <ul style={{ marginTop:14, padding:0, listStyle:"none" }}>
          {obras.map((o,i)=>(
            <li key={i} className="card" style={{ padding:12, marginBottom:10, display:"flex", gap:10, alignItems:"center" }}>
              {editIdx===i ? (
                <>
                  <input className="input" value={editVal} onChange={e=>setEditVal(e.target.value)} />
                  <button className="btn primary" onClick={()=>{ editObra(i, editVal.trim() || o); setEditIdx(-1); }}>Guardar</button>
                </>
              ) : (
                <>
                  <span style={{ flex:1, fontWeight:600 }}>{o}</span>
                  <button className="btn ghost" onClick={()=>{ setEditIdx(i); setEditVal(o); }}>Editar</button>
                  <button className="btn" style={{ background:"var(--danger)", color:"#fff" }} onClick={()=>delObra(i)}>Eliminar</button>
                </>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
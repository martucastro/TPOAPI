import { useState } from "react";
import { useApp } from "../state/AppContext";
import Calendar2Weeks from "../components/Calendar2Weeks";

export default function Reserva() {
  const { obras, addTurno } = useApp();
  const [form, setForm] = useState({
    nombreApellido: "", paciente: "", telefono: "", email: "", obra: obras[0] || ""
  });
  const [sel, setSel] = useState(null);
  const [ok, setOk] = useState("");

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = (e) => {
    e.preventDefault();
    if (!sel) return alert("Elegí fecha y horario.");
    const nuevo = {
      id: String(Date.now()) + Math.random().toString(16).slice(2),
      ...form, fechaISO: sel.fechaISO, hora: sel.hora, estado: "Solicitada"
    };
    addTurno(nuevo);
    setOk("¡Turno solicitado! (La confirmación por e-mail se simula en frontend)");
    setForm({ nombreApellido:"", paciente:"", telefono:"", email:"", obra: obras[0] || "" });
    setSel(null);
  };

  return (
    <section className="section">
      <div className="container grid-2">
        <form className="card" onSubmit={onSubmit}>
          <h1>Reservar turno</h1>

          <div>
            <label>Nombre y Apellido</label>
            <input className="input" required name="nombreApellido" value={form.nombreApellido} onChange={onChange}/>
          </div>

          <div>
            <label>Paciente</label>
            <input className="input" required name="paciente" value={form.paciente} onChange={onChange}/>
          </div>

          <div className="inline-2">
            <div>
              <label>Teléfono</label>
              <input className="input" required name="telefono" value={form.telefono} onChange={onChange}/>
            </div>
            <div>
              <label>Correo</label>
              <input className="input" required type="email" name="email" value={form.email} onChange={onChange}/>
            </div>
          </div>

          <div>
            <label>Obra Social</label>
            <select className="select" name="obra" value={form.obra} onChange={onChange}>
              {obras.map((o,i)=><option key={i}>{o}</option>)}
            </select>
          </div>

          <div>
            <label>Elegí fecha y horario (próximas 2 semanas)</label>
            <Calendar2Weeks value={sel} onChange={setSel} />
            {sel && <p className="muted" style={{marginTop:6}}>Seleccionado: <b>{sel.fechaISO}</b> — {sel.hora}</p>}
          </div>

          <button className="btn primary" style={{ marginTop:10 }}>Solicitar turno</button>
          {ok && <p className="success" style={{ marginTop:10 }}>{ok}</p>}
        </form>

        <div className="card">
          <h2>Antes de reservar</h2>
          <ul>
            <li>Llegá 10 minutos antes de tu horario.</li>
            <li>Traé estudios previos si tenés.</li>
            <li>Recordá tu credencial de obra social.</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
import { useApp } from "../state/AppContext";

export default function Admin() {
  const { turnos, confirmarTurno } = useApp();

  return (
    <section className="section">
      <div className="container card">
        <h1>Gestión de citas</h1>
        <div style={{ overflowX:"auto", marginTop:12 }}>
          <table className="table">
            <thead>
              <tr>
                <th>Fecha</th><th>Hora</th><th>Paciente</th><th>Contacto</th>
                <th>Obra</th><th>Estado</th><th></th>
              </tr>
            </thead>
            <tbody>
              {turnos.map(t => (
                <tr key={t.id}>
                  <td>{t.fechaISO}</td>
                  <td>{t.hora}</td>
                  <td>{t.paciente}</td>
                  <td>{t.telefono} / {t.email}</td>
                  <td>{t.obra}</td>
                  <td>{t.estado === "Confirmada" ? <span className="success">Confirmada</span> : t.estado}</td>
                  <td>
                    {t.estado === "Solicitada" && (
                      <button className="btn primary" onClick={()=>{
                        confirmarTurno(t.id);
                        alert("Simulado: acá se enviaría el e-mail de confirmación.");
                      }}>Confirmar</button>
                    )}
                  </td>
                </tr>
              ))}
              {turnos.length === 0 && (
                <tr><td colSpan="7" className="muted" style={{ padding:14 }}>No hay turnos.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
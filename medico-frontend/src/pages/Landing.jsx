import { Link } from "react-router-dom";

export default function Landing() {
  return (
    <section className="section">
      <div className="container">
        {/* HERO */}
        <div className="hero card">
          <div>
            <h1>Prevención y cuidado del corazón</h1>
            <p className="lead">
              Consultorio del Dr. Juan Gómez (MN 123456). Chequeos cardiovasculares,
              diagnóstico y seguimiento con un enfoque humano y personalizado.
            </p>

            <div className="chips">
              <span className="chip">Electrocardiograma</span>
              <span className="chip">Chequeos preventivos</span>
              <span className="chip">Hipertensión y colesterol</span>
            </div>

            <div className="hero-cta">
              <Link className="btn primary" to="/reservar">Reservar turno</Link>
              <Link className="btn ghost" to="/login">Acceso médico</Link>
            </div>
          </div>

          <img
            className="hero-img"
            alt="Consultorio cardiología"
            src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=1400&auto=format&fit=crop"
          />
        </div>

        {/* INFO RÁPIDA */}
        <div className="grid-2 section">
          <div className="card">
            <h2>Servicios</h2>
            <ul>
              <li>Consultas, seguimiento y segunda opinión</li>
              <li>ECG, control de factores de riesgo</li>
              <li>Plan preventivo personalizado</li>
            </ul>
          </div>
          <div className="card">
            <h2>Contacto</h2>
            <p>Av. Salud 123, CABA</p>
            <p>Tel: 11-5555-5555</p>
            <p>consultorio@ejemplo.com</p>
            <p className="muted">Lunes a viernes · 9 a 16 h</p>
          </div>
        </div>

        <p className="footer">© {new Date().getFullYear()} Dr. Gómez — Cardiología</p>
      </div>
    </section>
  );
}
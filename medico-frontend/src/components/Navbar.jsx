import { Link } from "react-router-dom";
import { useApp } from "../state/AppContext";

export default function Navbar() {
  const { isAuth, logout } = useApp();
  return (
    <header className="nav">
      <div className="inner">
        <Link to="/" className="brand">
          <span className="brand-badge">♥</span>
          <span>Dr. Gómez · Cardiología</span>
        </Link>

        <nav>
          <Link to="/">Inicio</Link>
          <Link to="/reservar">Reservar</Link>
          {isAuth ? (
            <>
              <Link to="/admin">Admin</Link>
              <Link to="/obras-sociales">Obras Sociales</Link>
              <button className="btn ghost" style={{ marginLeft:12 }} onClick={logout}>Salir</button>
            </>
          ) : (
            <Link to="/login">Acceso</Link>
          )}
        </nav>
      </div>
    </header>
  );
}
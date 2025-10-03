import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Landing from "./pages/Landing";
import Reserva from "./pages/Reserva";
import Login from "./pages/Login";
import Admin from "./pages/Admin";
import ObrasSociales from "./pages/ObrasSociales";
import { useApp } from "./state/AppContext";

export default function App() {
  const { isAuth } = useApp();

  return (
    <>
      <Navbar />
      <main className="container">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/reservar" element={<Reserva />} />
          <Route path="/login" element={<Login />} />
          <Route path="/admin" element={isAuth ? <Admin /> : <Navigate to="/login" replace />} />
          <Route path="/obras-sociales" element={isAuth ? <ObrasSociales /> : <Navigate to="/login" replace />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </>
  );
}
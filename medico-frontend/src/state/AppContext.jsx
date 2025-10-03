import { createContext, useContext, useEffect, useMemo, useState } from "react";

const Ctx = createContext();
export const useApp = () => useContext(Ctx);

const LS_TURNOS = "turnos";
const LS_OBRAS  = "obras_sociales";
const LS_AUTH   = "auth";

const defaultObras = ["OSDE", "Swiss Medical", "Galeno", "IOMA"];

export function AppProvider({ children }) {
  const [turnos, setTurnos] = useState([]);
  const [obras, setObras]   = useState([]);
  const [isAuth, setIsAuth] = useState(false);

  // cargar de localStorage al iniciar
  useEffect(() => {
    setTurnos(JSON.parse(localStorage.getItem(LS_TURNOS) || "[]"));
    setObras(JSON.parse(localStorage.getItem(LS_OBRAS) || JSON.stringify(defaultObras)));
    setIsAuth(Boolean(localStorage.getItem(LS_AUTH)));
  }, []);

  // persistir cuando cambian
  useEffect(() => localStorage.setItem(LS_TURNOS, JSON.stringify(turnos)), [turnos]);
  useEffect(() => localStorage.setItem(LS_OBRAS, JSON.stringify(obras)), [obras]);

  // helpers
  const addTurno = (t) => setTurnos(prev => [...prev, t]);
  const confirmarTurno = (id) =>
    setTurnos(prev => prev.map(t => t.id === id ? { ...t, estado: "Confirmada" } : t));

  const addObra = (nueva) => setObras(prev => [...prev, nueva]);
  const editObra = (idx, nombre) => setObras(prev => prev.map((o,i)=> i===idx ? nombre : o));
  const delObra  = (idx) => setObras(prev => prev.filter((_,i)=> i!==idx));

  const login = (user, pass) => {
    if (user === "medico" && pass === "medico123") {
      localStorage.setItem(LS_AUTH, "1");
      setIsAuth(true);
      return { ok:true };
    }
    return { ok:false, msg:"Credenciales inválidas" };
  };
  const logout = () => { localStorage.removeItem(LS_AUTH); setIsAuth(false); };

  const value = useMemo(()=>({
    turnos, obras, isAuth,
    addTurno, confirmarTurno,
    addObra, editObra, delObra,
    login, logout
  }), [turnos, obras, isAuth]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
import { useMemo, useState } from "react";
import { useApp } from "../state/AppContext";

// Horarios fijos de ejemplo (podés cambiarlo)
const SLOTS = ["09:00","10:00","11:00","14:00","15:00","16:00"];

export default function Calendar2Weeks({ value, onChange }) {
  const { turnos } = useApp();
  const [open, setOpen] = useState(null); // día desplegado

  // Generar los próximos 14 días (incluye hoy)
  const days = useMemo(() => {
    const arr = [];
    const start = new Date();
    for (let i = 0; i < 14; i++) {
      const d = new Date(start);
      d.setDate(start.getDate() + i);
      arr.push(d);
    }
    return arr;
  }, []);

  // Chequear si un horario ya está tomado
  const isBusy = (isoDate, slot) =>
    turnos.some(t => t.fechaISO === isoDate && t.hora === slot);

  return (
    <div style={{ display: "grid", gap: 12 }}>
      {days.map(d => {
        const iso = d.toISOString().slice(0, 10);     // YYYY-MM-DD
        const label = d.toLocaleDateString();         // fecha legible según tu PC
        const expanded = open === iso;

        return (
          <div key={iso} className="day">
            <button
              type="button"
              className="btn secondary"
              onClick={() => setOpen(expanded ? null : iso)}
            >
              {expanded ? "▼" : "►"} {label}
            </button>

            {expanded && (
              <div
                style={{
                  display: "grid",
                  gap: 8,
                  gridTemplateColumns: "repeat(auto-fit, minmax(110px, 1fr))",
                  marginTop: 10
                }}
              >
                {SLOTS.map(s => {
                  const busy = isBusy(iso, s);
                  const selected = value?.fechaISO === iso && value?.hora === s;

                  return (
                    <button
                      key={s}
                      type="button"
                      disabled={busy}
                      onClick={() => onChange({ fechaISO: iso, hora: s })}
                      className={`slot ${busy ? "busy" : ""} ${selected ? "selected" : ""}`}
                    >
                      {s} {busy ? "— ocupado" : ""}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
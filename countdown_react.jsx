import { useState, useEffect } from "react";

function Countdown({ target, label, date, startDate }) {
  const [time, setTime] = useState({});
  const [pct, setPct] = useState(0);
  const [tick, setTick] = useState(false);

  useEffect(() => {
    const update = () => {
      const now = new Date();
      const diff = new Date(target) - now;
      if (diff <= 0) { setTime({ mo:0,dy:0,hr:0,sc:0 }); return; }
      const totalDays = Math.floor(diff / 864e5);
      setTime({
        mo: Math.floor(totalDays / 30.44),
        dy: Math.floor(totalDays % 30.44),
        hr: Math.floor((diff % 864e5) / 36e5),
        sc: Math.floor((diff % 6e4) / 1e3),
      });
      const p = Math.min(100, Math.max(0, (now - new Date(startDate)) / (new Date(target) - new Date(startDate)) * 100));
      setPct(p);
      setTick(t => !t);
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, [target, startDate]);

  const pad = n => String(Math.floor(n ?? 0)).padStart(2, "0");

  return (
    <div style={{
      background: "#1e1e1e", border: "1px solid #2a2a2a", borderRadius: 4,
      padding: "14px 18px", width: 300, fontFamily: "'Share Tech Mono', monospace"
    }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Share+Tech+Mono&family=Space+Mono&display=swap')`}</style>
      <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 8, letterSpacing: "0.18em", textTransform: "uppercase", color: "#555", marginBottom: 12 }}>
        to — <span style={{ color: "#888" }}>{label}</span>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 6, textAlign: "center" }}>
        {[["mo", time.mo], ["dy", time.dy], ["hr", time.hr], ["sc", time.sc]].map(([u, v]) => (
          <div key={u} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
            <div style={{ fontSize: 26, color: "#e0e0e0", lineHeight: 1 }}>{pad(v)}</div>
            <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 7, letterSpacing: "0.15em", textTransform: "uppercase", color: "#3a3a3a" }}>{u}</div>
          </div>
        ))}
      </div>
      <div style={{ marginTop: 12, paddingTop: 10, borderTop: "1px solid #242424", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 7, letterSpacing: "0.12em", textTransform: "uppercase", color: "#333" }}>{date}</div>
        <div style={{ width: 70, height: 2, background: "#252525", borderRadius: 2, overflow: "hidden" }}>
          <div style={{ height: "100%", width: `${pct}%`, background: "#4a4a4a", transition: "width 1s linear" }} />
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <div style={{ background: "#191919", minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 16 }}>
      <Countdown target="2026-07-07T09:00:00" label="Mid-Year Exams" date="7 Jul 2026 · Target A/B" startDate="2026-03-04" />
      <Countdown target="2027-08-14T09:00:00" label="A-Level Results Day" date="Aug 2027 · Imperial." startDate="2025-09-01" />
    </div>
  );
}

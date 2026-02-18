import { useState, useRef } from "react";

const TEAM = ["Léna", "Alix", "Ryan", "Loris"];
const DAYS = ["Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi"];
const HOURS = ["10h", "11h", "12h", "13h", "14h", "15h", "16h", "17h"];

const BLOCK_TYPES = {
  CLIENT: { label: "CLIENT", color: "#3B6FE8", bg: "#EBF0FD" },
  SPEC: { label: "RAWWW SPEC", color: "#16A34A", bg: "#DCFCE7" },
  BRAND: { label: "BRAND IG", color: "#EA580C", bg: "#FFF0E8" },
  ACQUISITION: { label: "ACQUISITION", color: "#7C3AED", bg: "#F3EEFF" },
  ADMIN: { label: "ADMIN", color: "#64748B", bg: "#F1F5F9" },
  MEETING: { label: "MEETING", color: "#1E293B", bg: "#E2E8F0" },
  OFF: { label: "OFF", color: "#EF4444", bg: "#FEE2E2" },
};

// Initial blocks: { id, day, person, startHour (index), duration (nb slots), type, label, locked }
const INITIAL_BLOCKS = [
  // LUNDI
  { id: 1, day: 0, person: "Léna", startHour: 0, duration: 1, type: "MEETING", label: "☕ Daily stand-up", locked: true },
  { id: 2, day: 0, person: "Alix", startHour: 0, duration: 1, type: "MEETING", label: "☕ Daily stand-up", locked: true },
  { id: 3, day: 0, person: "Ryan", startHour: 0, duration: 1, type: "MEETING", label: "☕ Daily stand-up", locked: true },
  { id: 4, day: 0, person: "Loris", startHour: 0, duration: 1, type: "MEETING", label: "☕ Daily stand-up", locked: true },
  { id: 5, day: 0, person: "Léna", startHour: 1, duration: 2, type: "CLIENT", label: "🎯 Prod Carat" },
  { id: 6, day: 0, person: "Alix", startHour: 1, duration: 2, type: "CLIENT", label: "🎯 Prod Carat" },
  { id: 7, day: 0, person: "Ryan", startHour: 1, duration: 2, type: "ACQUISITION", label: "📊 Pipeline + relances" },
  { id: 8, day: 0, person: "Loris", startHour: 3, duration: 2, type: "ACQUISITION", label: "📩 DM + mails" },
  { id: 9, day: 0, person: "Léna", startHour: 3, duration: 2, type: "CLIENT", label: "🎯 Prod Carat (suite)" },
  { id: 10, day: 0, person: "Alix", startHour: 3, duration: 2, type: "CLIENT", label: "🎯 Prod Carat (suite)" },
  { id: 11, day: 0, person: "Ryan", startHour: 3, duration: 2, type: "ACQUISITION", label: "📩 Prospection" },

  // MARDI
  { id: 20, day: 1, person: "Léna", startHour: 1, duration: 3, type: "CLIENT", label: "🎯 Livrables Carat" },
  { id: 21, day: 1, person: "Alix", startHour: 1, duration: 3, type: "CLIENT", label: "🎯 Finalisation livrables" },
  { id: 22, day: 1, person: "Ryan", startHour: 1, duration: 3, type: "CLIENT", label: "🎯 Autres clients (support)" },
  { id: 23, day: 1, person: "Loris", startHour: 1, duration: 2, type: "SPEC", label: "📌 Moodboard Pinterest" },
  { id: 24, day: 1, person: "Léna", startHour: 4, duration: 2, type: "CLIENT", label: "📤 Envoi livrables" },
  { id: 25, day: 1, person: "Ryan", startHour: 3, duration: 1, type: "SPEC", label: "🔍 Choix marque SPEC" },
  { id: 26, day: 1, person: "Ryan", startHour: 4, duration: 1, type: "SPEC", label: "🔍 Moodboard Pinterest" },
  { id: 27, day: 1, person: "Loris", startHour: 3, duration: 2, type: "SPEC", label: "📌 Moodboard (suite)" },

  // MERCREDI
  { id: 30, day: 2, person: "Ryan", startHour: 1, duration: 3, type: "SPEC", label: "🚀 Concepting + DA" },
  { id: 31, day: 2, person: "Loris", startHour: 1, duration: 3, type: "SPEC", label: "🚀 Concepting créatif" },
  { id: 32, day: 2, person: "Léna", startHour: 1, duration: 3, type: "SPEC", label: "🎨 DA & cohérence visuelles" },
  { id: 33, day: 2, person: "Alix", startHour: 1, duration: 3, type: "SPEC", label: "🎨 DA Spec" },
  { id: 34, day: 2, person: "Ryan", startHour: 3, duration: 2, type: "SPEC", label: "🚀 Visuels IA" },
  { id: 35, day: 2, person: "Loris", startHour: 3, duration: 2, type: "SPEC", label: "🚀 Visuels IA (prompts)" },
  { id: 36, day: 2, person: "Alix", startHour: 4, duration: 2, type: "SPEC", label: "🎨 Déclinaisons visuelles" },
  { id: 37, day: 2, person: "Loris", startHour: 5, duration: 1, type: "BRAND", label: "📸 Capture BTS" },

  // JEUDI
  { id: 40, day: 3, person: "Loris", startHour: 0, duration: 3, type: "SPEC", label: "🎬 Vidéo (tournage/montage)" },
  { id: 41, day: 3, person: "Ryan", startHour: 0, duration: 2, type: "SPEC", label: "✍️ Copywriting + pitch" },
  { id: 42, day: 3, person: "Léna", startHour: 0, duration: 2, type: "CLIENT", label: "🔄 Rattrapage client" },
  { id: 43, day: 3, person: "Alix", startHour: 0, duration: 2, type: "CLIENT", label: "🔄 Rattrapage / DA rawww" },
  { id: 44, day: 3, person: "Ryan", startHour: 3, duration: 1, type: "SPEC", label: "📧 Outreach mail + DM" },
  { id: 45, day: 3, person: "Loris", startHour: 3, duration: 1, type: "SPEC", label: "🚀 Finalisation vidéo" },
  { id: 46, day: 3, person: "Ryan", startHour: 4, duration: 1, type: "BRAND", label: "📸 Post IG rawww" },
  { id: 47, day: 3, person: "Loris", startHour: 4, duration: 1, type: "BRAND", label: "📸 BTS + publication" },
  { id: 48, day: 3, person: "Ryan", startHour: 5, duration: 1, type: "BRAND", label: "📅 Programmation posts IG", locked: true },
  { id: 49, day: 3, person: "Ryan", startHour: 6, duration: 1, type: "MEETING", label: "✅ Recap semaine rawww", locked: true },
  { id: 50, day: 3, person: "Loris", startHour: 6, duration: 1, type: "MEETING", label: "✅ Recap semaine rawww", locked: true },

  // VENDREDI
  { id: 60, day: 4, person: "Léna", startHour: 0, duration: 1, type: "MEETING", label: "📋 Point Carat", locked: true },
  { id: 61, day: 4, person: "Alix", startHour: 0, duration: 1, type: "MEETING", label: "📋 Point Carat", locked: true },
  { id: 62, day: 4, person: "Ryan", startHour: 0, duration: 1, type: "MEETING", label: "📋 Point Carat", locked: true },
  { id: 63, day: 4, person: "Loris", startHour: 0, duration: 1, type: "MEETING", label: "Point Carat (optionnel)" },
  { id: 64, day: 4, person: "Léna", startHour: 1, duration: 2, type: "MEETING", label: "🗓️ Planning S+1", locked: true },
  { id: 65, day: 4, person: "Ryan", startHour: 1, duration: 2, type: "MEETING", label: "🗓️ Planning S+1", locked: true },
  { id: 66, day: 4, person: "Alix", startHour: 1, duration: 2, type: "ADMIN", label: "🔄 Flexible / Rattrapage" },
  { id: 67, day: 4, person: "Loris", startHour: 1, duration: 2, type: "ADMIN", label: "🔄 Flexible" },
  { id: 68, day: 4, person: "Léna", startHour: 3, duration: 5, type: "OFF", label: "🔴 OFF", locked: true },
  { id: 69, day: 4, person: "Ryan", startHour: 3, duration: 2, type: "ADMIN", label: "📂 Admin / Compta" },
  { id: 70, day: 4, person: "Alix", startHour: 3, duration: 2, type: "ADMIN", label: "🔄 Flexible" },
  { id: 71, day: 4, person: "Loris", startHour: 3, duration: 2, type: "ADMIN", label: "🏖️ Flexible / OFF" },
];

export default function RawwwPlanning() {
  const [activeDay, setActiveDay] = useState(0);
  const [blocks, setBlocks] = useState(INITIAL_BLOCKS);
  const [dragging, setDragging] = useState(null);
  const [dragOver, setDragOver] = useState(null);
  const [showLegend, setShowLegend] = useState(false);

  const dayBlocks = blocks.filter(b => b.day === activeDay);

  const getBlock = (person, hourIdx) => {
    return dayBlocks.find(b => b.person === person && hourIdx >= b.startHour && hourIdx < b.startHour + b.duration);
  };

  const isBlockStart = (person, hourIdx) => {
    return dayBlocks.find(b => b.person === person && b.startHour === hourIdx);
  };

  const handleDragStart = (e, block) => {
    if (block.locked) { e.preventDefault(); return; }
    setDragging(block);
  };

  const handleDrop = (e, person, hourIdx) => {
    e.preventDefault();
    if (!dragging) return;
    // Check if slot is free (considering duration)
    const targetPerson = person;
    let canPlace = true;
    for (let i = 0; i < dragging.duration; i++) {
      const slotIdx = hourIdx + i;
      if (slotIdx >= HOURS.length) { canPlace = false; break; }
      const existing = blocks.find(b => 
        b.day === activeDay && 
        b.person === targetPerson && 
        slotIdx >= b.startHour && 
        slotIdx < b.startHour + b.duration &&
        b.id !== dragging.id
      );
      if (existing) { canPlace = false; break; }
    }
    // Loris cannot be placed on Carat-related (CLIENT) blocks — handled by rule, not enforced here
    if (canPlace) {
      setBlocks(prev => prev.map(b => 
        b.id === dragging.id ? { ...b, person: targetPerson, startHour: hourIdx } : b
      ));
    }
    setDragging(null);
    setDragOver(null);
  };

  const handleDragOver = (e, person, hourIdx) => {
    e.preventDefault();
    setDragOver(`${person}-${hourIdx}`);
  };

  const removeBlock = (blockId) => {
    setBlocks(prev => prev.filter(b => b.id !== blockId));
  };

  const personColor = { "Léna": "#3B6FE8", "Alix": "#16A34A", "Ryan": "#EA580C", "Loris": "#7C3AED" };

  return (
    <div style={{ fontFamily: "'DM Mono', 'Courier New', monospace", background: "#0A0A0A", minHeight: "100vh", color: "#F8F8F8" }}>
      {/* Header */}
      <div style={{ padding: "24px 32px", borderBottom: "1px solid #1E1E1E", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div>
          <div style={{ fontSize: 11, letterSpacing: 4, color: "#666", marginBottom: 4 }}>RAWWW — PLANNING STUDIO</div>
          <div style={{ fontSize: 22, fontWeight: 700, letterSpacing: -0.5 }}>Semaine type</div>
        </div>
        <button 
          onClick={() => setShowLegend(!showLegend)}
          style={{ background: "#1A1A1A", border: "1px solid #333", color: "#CCC", padding: "8px 16px", borderRadius: 6, cursor: "pointer", fontSize: 12, letterSpacing: 1 }}>
          {showLegend ? "FERMER" : "LÉGENDE"}
        </button>
      </div>

      {/* Legend */}
      {showLegend && (
        <div style={{ padding: "16px 32px", background: "#111", borderBottom: "1px solid #1E1E1E", display: "flex", gap: 16, flexWrap: "wrap" }}>
          {Object.entries(BLOCK_TYPES).map(([key, val]) => (
            <div key={key} style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <div style={{ width: 12, height: 12, borderRadius: 3, background: val.color }} />
              <span style={{ fontSize: 11, color: "#AAA", letterSpacing: 1 }}>{val.label}</span>
            </div>
          ))}
          <div style={{ marginLeft: "auto", fontSize: 11, color: "#555", letterSpacing: 1 }}>🔒 = BLOC FIXE / NON DÉPLAÇABLE</div>
        </div>
      )}

      {/* Day tabs */}
      <div style={{ display: "flex", padding: "0 32px", borderBottom: "1px solid #1E1E1E", gap: 0 }}>
        {DAYS.map((day, i) => (
          <button key={day} onClick={() => setActiveDay(i)} style={{
            padding: "16px 24px", background: "none", border: "none", cursor: "pointer",
            color: activeDay === i ? "#F8F8F8" : "#444",
            borderBottom: activeDay === i ? "2px solid #F8F8F8" : "2px solid transparent",
            fontSize: 13, fontFamily: "inherit", letterSpacing: 2, fontWeight: activeDay === i ? 700 : 400,
            transition: "all 0.15s"
          }}>
            {day.toUpperCase()}
            {i === 4 && <span style={{ marginLeft: 6, fontSize: 9, color: "#EF4444", letterSpacing: 1 }}>•OFF LÉNA</span>}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div style={{ padding: "24px 32px", overflowX: "auto" }}>
        <div style={{ minWidth: 720 }}>
          {/* Column headers */}
          <div style={{ display: "grid", gridTemplateColumns: "60px repeat(4, 1fr)", marginBottom: 4 }}>
            <div />
            {TEAM.map(p => (
              <div key={p} style={{ 
                textAlign: "center", padding: "12px 8px", fontSize: 12, letterSpacing: 2, fontWeight: 700,
                color: personColor[p], borderBottom: `2px solid ${personColor[p]}22`
              }}>
                {p.toUpperCase()}
              </div>
            ))}
          </div>

          {/* Time rows */}
          {HOURS.map((hour, hIdx) => (
            <div key={hour} style={{ display: "grid", gridTemplateColumns: "60px repeat(4, 1fr)", marginBottom: 2 }}>
              {/* Hour label */}
              <div style={{ display: "flex", alignItems: "flex-start", paddingTop: 6, paddingRight: 12, fontSize: 11, color: "#444", letterSpacing: 1, justifyContent: "flex-end" }}>
                {hour}
              </div>

              {/* Cells */}
              {TEAM.map(person => {
                const block = isBlockStart(person, hIdx);
                const occupied = getBlock(person, hIdx);
                const isDragTarget = dragOver === `${person}-${hIdx}`;
                const isOff = occupied?.type === "OFF";

                // Render block at start
                if (block) {
                  const type = BLOCK_TYPES[block.type];
                  return (
                    <div key={person}
                      draggable={!block.locked}
                      onDragStart={(e) => handleDragStart(e, block)}
                      onDragEnd={() => { setDragging(null); setDragOver(null); }}
                      onDrop={(e) => handleDrop(e, person, hIdx)}
                      onDragOver={(e) => handleDragOver(e, person, hIdx)}
                      style={{
                        gridRow: `span ${block.duration}`,
                        margin: "1px 4px",
                        padding: "8px 10px",
                        background: isOff ? "#1A0000" : `${type.color}18`,
                        border: `1px solid ${isOff ? "#EF444444" : type.color + "44"}`,
                        borderLeft: `3px solid ${isOff ? "#EF4444" : type.color}`,
                        borderRadius: 4,
                        cursor: block.locked ? "default" : "grab",
                        opacity: dragging?.id === block.id ? 0.4 : 1,
                        position: "relative",
                        minHeight: 40 * block.duration - 4,
                        boxSizing: "border-box",
                        transition: "opacity 0.15s"
                      }}>
                      {block.locked && (
                        <span style={{ position: "absolute", top: 6, right: 8, fontSize: 10, color: "#555" }}>🔒</span>
                      )}
                      <div style={{ fontSize: 10, letterSpacing: 1, color: isOff ? "#EF4444" : type.color, marginBottom: 3, fontWeight: 700 }}>
                        {type.label}
                      </div>
                      <div style={{ fontSize: 11, color: isOff ? "#EF444499" : "#CCC", lineHeight: 1.3 }}>
                        {block.label}
                      </div>
                      {!block.locked && (
                        <button onClick={() => removeBlock(block.id)} style={{
                          position: "absolute", bottom: 4, right: 6, background: "none", border: "none",
                          color: "#333", cursor: "pointer", fontSize: 12, padding: 0, lineHeight: 1
                        }}>✕</button>
                      )}
                    </div>
                  );
                }

                // Occupied but not start — skip
                if (occupied) return <div key={person} />;

                // Empty cell — droppable
                return (
                  <div key={person}
                    onDrop={(e) => handleDrop(e, person, hIdx)}
                    onDragOver={(e) => handleDragOver(e, person, hIdx)}
                    onDragLeave={() => setDragOver(null)}
                    style={{
                      margin: "1px 4px",
                      height: 44,
                      borderRadius: 4,
                      background: isDragTarget ? "#1E1E1E" : "transparent",
                      border: isDragTarget ? "1px dashed #444" : "1px dashed #1A1A1A",
                      transition: "all 0.1s",
                      boxSizing: "border-box"
                    }}
                  />
                );
              })}
            </div>
          ))}
        </div>
      </div>

      {/* Rules bar */}
      <div style={{ margin: "0 32px 32px", padding: "16px 20px", background: "#111", borderRadius: 8, border: "1px solid #1E1E1E", display: "flex", gap: 24, flexWrap: "wrap" }}>
        {[
          { icon: "🔴", text: "Loris ≠ jamais Carat" },
          { icon: "🔴", text: "Léna OFF ven. après-midi" },
          { icon: "🔒", text: "Ven. 10h = Point Carat (fixe)" },
          { icon: "✅", text: "Cycle SPEC bouclé avant recap jeu. soir" },
          { icon: "📸", text: "2-3 posts IG/semaine minimum" },
        ].map((r, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 11, color: "#555", letterSpacing: 0.5 }}>
            <span>{r.icon}</span><span>{r.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

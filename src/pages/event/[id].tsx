import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { api } from "@/services/api";
import { Section } from "@/types/event";

export default function EventPage() {
  const router = useRouter();
  const { id } = router.query;

  const [sections, setSections] = useState<Section[]>([]);
  const [selectedSection, setSelectedSection] = useState("");
  const [selectedRow, setSelectedRow] = useState("");
  const [qty, setQty] = useState(1);
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(true);

  const load = async () => {
    const data = await api.getAvailability(id as string);
    setSections(data);
    setLoading(false);
  };

  useEffect(() => {
    if (id) load();
  }, [id]);

  const rows =
    sections.find(s => s.name === selectedSection)?.rows || [];

  const handleBook = async () => {
    setMsg("Processing...");

    const res = await api.purchase(id as string, {
      sectionName: selectedSection,
      rowName: selectedRow,
      quantity: qty
    });

    if (res.message === "Booking successful") {
      setMsg(res.groupDiscount
        ? "✅ Booked (Group Discount Applied)"
        : "✅ Booking successful");

      load();
    } else {
      setMsg("❌ " + res.message);
    }
  };

  if (loading) return <p style={{ padding: 20 }}>Loading seats...</p>;

  return (
    <div style={{ padding: 30, fontFamily: "sans-serif" }}>
      <h1>Seat Availability</h1>

      {/* Availability Table */}
      {sections.map(sec => (
        <div key={sec.name} style={card}>
          <h3>{sec.name}</h3>

          {sec.rows.map(r => {
            const available = r.totalSeats - r.booked;

            return (
              <div key={r.name} style={row}>
                <span>{r.name}</span>
                <span style={badge(available)}>
                  {available} seats
                </span>
              </div>
            );
          })}
        </div>
      ))}

      <hr style={{ margin: "30px 0" }} />

      <h2>Book Ticket</h2>

      {/* Section Select */}
      <select
        value={selectedSection}
        onChange={e => {
          setSelectedSection(e.target.value);
          setSelectedRow("");
        }}
        style={input}
      >
        <option value="">Select Section</option>
        {sections.map(s => (
          <option key={s.name}>{s.name}</option>
        ))}
      </select>

      {/* Row Select */}
      <select
        value={selectedRow}
        onChange={e => setSelectedRow(e.target.value)}
        style={input}
        disabled={!selectedSection}
      >
        <option value="">Select Row</option>
        {rows.map(r => (
          <option key={r.name}>{r.name}</option>
        ))}
      </select>

      {/* Quantity */}
      <input
        type="number"
        min={1}
        value={qty}
        onChange={e => setQty(Number(e.target.value))}
        style={input}
      />

      <button
        onClick={handleBook}
        disabled={!selectedSection || !selectedRow}
        style={{
          ...btn,
          opacity: !selectedSection || !selectedRow ? 0.5 : 1
        }}
      >
        Book Ticket
      </button>

      {msg && <p style={{ marginTop: 15 }}>{msg}</p>}
    </div>
  );
}

/* styles */

const card = {
  border: "1px solid #ddd",
  borderRadius: 12,
  padding: 15,
  marginBottom: 15
};

const row = {
  display: "flex",
  justifyContent: "space-between",
  marginTop: 8
};

const badge = (count: number) => ({
  padding: "4px 10px",
  borderRadius: 20,
  background: count > 0 ? "#d4edda" : "#f8d7da",
  color: count > 0 ? "green" : "red",
  fontWeight: 600
});

const input = {
  display: "block",
  marginBottom: 15,
  padding: 10,
  borderRadius: 8,
  border: "1px solid #ccc",
  width: 250
};

const btn = {
  padding: "10px 18px",
  borderRadius: 8,
  border: "none",
  background: "#0070f3",
  color: "white",
  cursor: "pointer"
};

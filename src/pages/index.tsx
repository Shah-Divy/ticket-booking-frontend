import { useEffect, useState } from "react";
import Link from "next/link";
import { api } from "@/services/api";
import { Event } from "@/types/event";

export default function Home() {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getEvents().then(data => {
      setEvents(data);
      setLoading(false);
    });
  }, []);

  if (loading) return <p style={{ padding: 20 }}>Loading events...</p>;

  return (
    <div style={{ padding: 30, fontFamily: "sans-serif" }}>
      <h1 style={{ marginBottom: 20 }}>🎟 Available Events</h1>

      {events.length === 0 && <p>No events available</p>}

      <div style={{ display: "grid", gap: 20 }}>
        {events.map(e => (
          <div
            key={e.id}
            style={{
              border: "1px solid #ddd",
              padding: 20,
              borderRadius: 12,
              boxShadow: "0 2px 6px rgba(0,0,0,0.1)"
            }}
          >
            <h2>{e.name}</h2>
            <p>{new Date(e.date).toLocaleString()}</p>

            <Link href={`/event/${e.id}`}>
              <button style={btn}>View Seats</button>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

const btn = {
  padding: "10px 18px",
  borderRadius: 8,
  border: "none",
  background: "#0070f3",
  color: "white",
  cursor: "pointer"
};

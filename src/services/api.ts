const BASE = "http://localhost:5000";

export const api = {
  getEvents: () =>
    fetch(`${BASE}/events`).then(res => res.json()),

  getAvailability: (id: string) =>
    fetch(`${BASE}/events/${id}/availability`).then(res => res.json()),

  purchase: (id: string, data: any) =>
    fetch(`${BASE}/events/${id}/purchase`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    }).then(res => res.json())
};

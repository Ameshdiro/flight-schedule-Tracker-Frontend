import { useState, useEffect } from "react";

export default function FlightForm() {
  const empty = {
    flightNumber: "",
    origin: "",
    destination: "",
    departureTime: "",
    arrivalTime: "",
    status: "On Time",
  };

  const [form, setForm] = useState(empty);
  const [flights, setFlights] = useState([]);

  // 1. Fetch all flights
  useEffect(() => {
    fetch("http://localhost:5000/flights")
      .then((res) => res.json())
      .then((data) => setFlights(data))
      .catch((err) => console.error(err));
  }, []);

  // 2. Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:5000/flights", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      setFlights([...flights, data]);
      setForm(empty);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <h2>Flight Schedule Tracker</h2>
      <form onSubmit={handleSubmit}>
        <input
          placeholder="Flight Number"
          value={form.flightNumber}
          onChange={(e) => setForm({ ...form, flightNumber: e.target.value })}
          required
        />
        <input
          placeholder="Origin"
          value={form.origin}
          onChange={(e) => setForm({ ...form, origin: e.target.value })}
          required
        />
        <input
          placeholder="Destination"
          value={form.destination}
          onChange={(e) => setForm({ ...form, destination: e.target.value })}
          required
        />
        <input
          type="datetime-local"
          placeholder="Departure Time"
          value={form.departureTime}
          onChange={(e) => setForm({ ...form, departureTime: e.target.value })}
          required
        />
        <input
          type="datetime-local"
          placeholder="Arrival Time"
          value={form.arrivalTime}
          onChange={(e) => setForm({ ...form, arrivalTime: e.target.value })}
          required
        />
        <select
          value={form.status}
          onChange={(e) => setForm({ ...form, status: e.target.value })}
        >
          <option>On Time</option>
          <option>Delayed</option>
          <option>Cancelled</option>
        </select>
        <button type="submit">Add Flight</button>
      </form>

      <h3>All Flights</h3>
      <ul>
        {flights.map((f) => (
          <li key={f._id}>
            {f.flightNumber} | {f.origin} → {f.destination} | {f.departureTime}{" "}
            → {f.arrivalTime} | {f.status}
          </li>
        ))}
      </ul>
    </div>
  );
}

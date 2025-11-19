import { useState, useEffect } from "react";

export default function FlightForm({ editing, onSubmit }) {
  const empty = {
    flightNumber: "",
    origin: "",
    destination: "",
    departureTime: "",
    arrivalTime: "",
    status: "On Time",
  };

  const [form, setForm] = useState(empty);

  useEffect(() => {
    if (editing) {
      setForm({
        flightNumber: editing.flightNumber || "",
        origin: editing.origin || "",
        destination: editing.destination || "",
        departureTime: editing.departureTime
          ? new Date(editing.departureTime).toISOString().slice(0, 16)
          : "",
        arrivalTime: editing.arrivalTime
          ? new Date(editing.arrivalTime).toISOString().slice(0, 16)
          : "",
        status: editing.status || "On Time",
      });
    } else {
      setForm(empty);
    }
  }, [editing]);

  function change(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function submit(e) {
    e.preventDefault();
    onSubmit(form);
    setForm(empty);
  }

  return (
    <form onSubmit={submit} className="flight-form">
      <h2>{editing ? "Edit Flight" : "Add Flight"}</h2>

      <label>Flight Number</label>
      <input
        name="flightNumber"
        value={form.flightNumber}
        onChange={change}
        required
      />

      <label>Origin</label>
      <input name="origin" value={form.origin} onChange={change} required />

      <label>Destination</label>
      <input
        name="destination"
        value={form.destination}
        onChange={change}
        required
      />

      <label>Departure Time</label>
      <input
        type="datetime-local"
        name="departureTime"
        value={form.departureTime}
        onChange={change}
        required
      />

      <label>Arrival Time</label>
      <input
        type="datetime-local"
        name="arrivalTime"
        value={form.arrivalTime}
        onChange={change}
        required
      />

      <label>Status</label>
      <select name="status" value={form.status} onChange={change}>
        <option>On Time</option>
        <option>Delayed</option>
        <option>Cancelled</option>
      </select>

      <button type="submit">{editing ? "Update" : "Add Flight"}</button>
    </form>
  );
}

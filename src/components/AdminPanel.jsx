import React, { useEffect, useState } from "react";

function FlightForm({ onCreate }) {
  const [flightNumber, setFlightNumber] = useState("");
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!onCreate) return;
    onCreate({
      _id: Date.now().toString(),
      flightNumber,
      origin: "",
      destination: "",
      departureTime: Date.now(),
      arrivalTime: Date.now(),
      seats: 0,
    });
    setFlightNumber("");
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: 12 }}>
      <input
        value={flightNumber}
        onChange={(e) => setFlightNumber(e.target.value)}
        placeholder="Flight#"
      />
      <button type="submit">Create</button>
    </form>
  );
}

export default function AdminPanel() {
  const [view, setView] = useState("dashboard");
  const [users, setUsers] = useState([]);
  const [flights, setFlights] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    // load data here (placeholder)
  }, []);

  const handleDeleteUser = (id) =>
    setUsers((prev) => prev.filter((u) => u._id !== id));
  const handleCreateFlight = (flight) =>
    setFlights((prev) => [...prev, flight]);
  const handleUpdateFlight = (id, updates) =>
    setFlights((prev) =>
      prev.map((f) => (f._id === id ? { ...f, ...updates } : f))
    );
  const handleDeleteFlight = (id) =>
    setFlights((prev) => prev.filter((f) => f._id !== id));

  if (error) return <div style={{ color: "red" }}>{error}</div>;

  return (
    <div style={{ padding: 20 }}>
      <h1>Admin Panel</h1>
      <nav style={{ marginBottom: 12 }}>
        <button onClick={() => setView("dashboard")}>Dashboard</button>
        <button onClick={() => setView("flights")}>Flights</button>
        <button onClick={() => setView("users")}>Users</button>
        <button onClick={() => setView("bookings")}>Bookings</button>
        <button onClick={() => setView("settings")}>Settings</button>
      </nav>

      {view === "dashboard" && (
        <div>
          <h2>Summary</h2>
          <p>Users: {users.length}</p>
          <p>Flights: {flights.length}</p>
          <p>Bookings: {bookings.length}</p>
        </div>
      )}

      {view === "users" && (
        <div>
          <h2>Users</h2>
          <table border="1" cellPadding={6}>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u._id}>
                  <td>{u.name}</td>
                  <td>{u.email}</td>
                  <td>{u.role}</td>
                  <td>
                    <button onClick={() => handleDeleteUser(u._id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {view === "flights" && (
        <div>
          <h2>Flights</h2>
          <FlightForm onCreate={handleCreateFlight} />
          <table border="1" cellPadding={6}>
            <thead>
              <tr>
                <th>Flight#</th>
                <th>From</th>
                <th>To</th>
                <th>Dep</th>
                <th>Arr</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {flights.map((f) => (
                <tr key={f._id}>
                  <td>{f.flightNumber}</td>
                  <td>{f.origin}</td>
                  <td>{f.destination}</td>
                  <td>{new Date(f.departureTime).toLocaleString()}</td>
                  <td>{new Date(f.arrivalTime).toLocaleString()}</td>
                  <td>
                    <button
                      onClick={() => {
                        const newSeats = prompt("Seats", f.seats);
                        if (newSeats != null)
                          handleUpdateFlight(f._id, {
                            seats: Number(newSeats),
                          });
                      }}
                    >
                      Edit Seats
                    </button>{" "}
                    <button onClick={() => handleDeleteFlight(f._id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

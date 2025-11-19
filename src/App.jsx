import React, { useEffect, useState } from "react";
import { getFlights, createFlight, updateFlight, deleteFlight } from "./api";
import Login from "./components/Login";

function App() {
  const [flights, setFlights] = useState([]);

  useEffect(() => {
    fetchFlights();
  }, []);

  const fetchFlights = async () => {
    try {
      const data = await getFlights();
      setFlights(data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleCreate = async () => {
    const flightData = {
      flightNumber: "A100",
      origin: "NYC",
      destination: "LAX",
    };
    await createFlight(flightData);
    fetchFlights();
  };

  const handleUpdate = async (id) => {
    const updatedData = { flightNumber: "A101" };
    await updateFlight(id, updatedData);
    fetchFlights();
  };

  const handleDelete = async (id) => {
    await deleteFlight(id);
    fetchFlights();
  };

  return (
    <div>
      <h1>Flight Schedule Tracker</h1>
      <Login />
      <button onClick={handleCreate}>Add Flight</button>
      <ul>
        {flights.map((f) => (
          <li key={f._id}>
            {f.flightNumber} | {f.origin} → {f.destination}
            <button onClick={() => handleUpdate(f._id)}>Update</button>
            <button onClick={() => handleDelete(f._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;

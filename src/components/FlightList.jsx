import React, { useState } from "react";
import FlightModal from "./FlightModal";

export default function FlightList({ flights = [], userRole, onDelete }) {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedFlight, setSelectedFlight] = useState(null);
  const [flightList, setFlightList] = useState(flights);

  const handleAdd = () => {
    setSelectedFlight(null);
    setModalOpen(true);
  };

  const handleEdit = (flight) => {
    setSelectedFlight(flight);
    setModalOpen(true);
  };

  const handleSave = (flight) => {
    const exists = flightList.find((f) => f._id === flight._id);
    if (exists) {
      setFlightList(flightList.map((f) => (f._id === flight._id ? flight : f)));
    } else {
      setFlightList([flight, ...flightList]);
    }
  };

  return (
    <div>
      <h2>Flights</h2>
      {userRole === "admin" && <button onClick={handleAdd}>Add Flight</button>}
      <FlightModal
        isOpen={modalOpen}
        onRequestClose={() => setModalOpen(false)}
        flight={selectedFlight}
        onSave={handleSave}
      />

      <table border="1">
        <thead>
          <tr>
            <th>Flight</th>
            <th>Airline</th>
            <th>From</th>
            <th>To</th>
            <th>Dep</th>
            <th>Arr</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {flightList.map((f) => (
            <tr key={f._id}>
              <td>{f.flightNumber}</td>
              <td>{f.airline}</td>
              <td>{f.origin}</td>
              <td>{f.destination}</td>
              <td>
                {f.departureTime
                  ? new Date(f.departureTime).toLocaleString()
                  : ""}
              </td>
              <td>
                {f.arrivalTime ? new Date(f.arrivalTime).toLocaleString() : ""}
              </td>
              <td>{f.status}</td>
              <td>
                {userRole === "admin" && (
                  <>
                    <button onClick={() => handleEdit(f)}>Edit</button>
                    <button onClick={() => onDelete(f._id)}>Delete</button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

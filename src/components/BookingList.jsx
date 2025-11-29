import React from "react";

export default function BookingList({ bookings = [], onDelete }) {
  return (
    <div>
      <h2>Bookings</h2>
      <table border="1">
        <thead>
          <tr>
            <th>User</th>
            <th>Flight</th>
            <th>Seats</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {bookings.map((b) => (
            <tr key={b._id}>
              <td>{b.userName}</td>
              <td>{b.flightNumber}</td>
              <td>{b.seats}</td>
              <td>{b.status}</td>
              <td>
                <button onClick={() => onDelete(b._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

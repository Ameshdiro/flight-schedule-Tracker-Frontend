import React from 'react'
export default function FlightList({flights=[], onEdit, onDelete}){
  return (
    <div>
      <h2>Flights</h2>
      <table>
        <thead>
          <tr>
            <th>Flight</th><th>Airline</th><th>From</th><th>To</th><th>Dep</th><th>Arr</th><th>Status</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {flights.map(f=> (
            <tr key={f._id}>
              <td>{f.flightNumber}</td>
              <td>{f.airline}</td>
              <td>{f.origin}</td>
              <td>{f.destination}</td>
              <td>{f.departureTime ? new Date(f.departureTime).toLocaleString() : ''}</td>
              <td>{f.arrivalTime ? new Date(f.arrivalTime).toLocaleString() : ''}</td>
              <td>{f.status}</td>
              <td>
                <button onClick={()=>onEdit(f)}>Edit</button>
                <button onClick={()=>onDelete(f._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

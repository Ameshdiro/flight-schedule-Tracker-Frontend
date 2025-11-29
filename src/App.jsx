import React, { useState, useEffect } from "react";
import {
  loginUser,
  getFlights,
  addFlight,
  updateFlight,
  deleteFlight,
} from "./api";

import Login from "./components/Login";

function App() {
  const [flights, setFlights] = useState([]);
  const [user, setUser] = useState(null);

  const fetchFlights = async () => {
    const data = await getFlights();
    setFlights(data);
  };

  useEffect(() => {
    if (user) fetchFlights();
  }, [user]);

  const handleLogin = (userData) => {
    setUser(userData);
  };

  if (!user) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div>
      <h1>Flight Schedule Tracker</h1>
      <ul>
        {flights.map((flight) => (
          <li key={flight._id}>
            {flight.flightNumber} - {flight.origin} → {flight.destination}
          </li>
        ))}
      </ul>
      {/* Add create/update/delete flight UI here */}
    </div>
  );
}

export default App;

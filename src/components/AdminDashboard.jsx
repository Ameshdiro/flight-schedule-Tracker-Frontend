import React, { useState, useEffect } from "react";
import FlightList from "./FlightList";
import UserList from "./UserList";
import BookingList from "./BookingList";
import axios from "axios";
import jwt_decode from "jwt-decode";

export default function AdminDashboard() {
  const [flights, setFlights] = useState([]);
  const [users, setUsers] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [userRole, setUserRole] = useState("");

  const token = localStorage.getItem("token");

  useEffect(() => {
    if (token) {
      const decoded = jwt_decode(token);
      setUserRole(decoded.role); // role from JWT
    }

    // Fetch data from backend
    axios
      .get("http://localhost:5000/api/admin/flights", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setFlights(res.data))
      .catch((err) => console.error(err));

    axios
      .get("http://localhost:5000/api/admin/users", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setUsers(res.data))
      .catch((err) => console.error(err));

    axios
      .get("http://localhost:5000/api/admin/bookings", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setBookings(res.data))
      .catch((err) => console.error(err));
  }, [token]);

  // Delete handlers
  const deleteFlight = async (id) => {
    await axios.delete(`http://localhost:5000/api/admin/flights/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    setFlights(flights.filter((f) => f._id !== id));
  };

  const deleteUser = async (id) => {
    await axios.delete(`http://localhost:5000/api/admin/users/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    setUsers(users.filter((u) => u._id !== id));
  };

  const deleteBooking = async (id) => {
    await axios.delete(`http://localhost:5000/api/admin/bookings/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    setBookings(bookings.filter((b) => b._id !== id));
  };

  return (
    <div>
      <FlightList
        flights={flights}
        userRole={userRole}
        onDelete={deleteFlight}
      />
      <UserList users={users} userRole={userRole} onDelete={deleteUser} />
      <BookingList
        bookings={bookings}
        userRole={userRole}
        onDelete={deleteBooking}
      />
    </div>
  );
}

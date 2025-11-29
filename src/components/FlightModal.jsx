import React, { useState, useEffect } from "react";
import Modal from "react-modal";
import axios from "axios";

Modal.setAppElement("#root"); // Required for accessibility

export default function FlightModal({
  isOpen,
  onRequestClose,
  flight,
  onSave,
}) {
  const [formData, setFormData] = useState({
    flightNumber: "",
    airline: "",
    origin: "",
    destination: "",
    departureTime: "",
    arrivalTime: "",
    status: "",
  });

  useEffect(() => {
    if (flight) {
      setFormData({
        flightNumber: flight.flightNumber || "",
        airline: flight.airline || "",
        origin: flight.origin || "",
        destination: flight.destination || "",
        departureTime: flight.departureTime
          ? new Date(flight.departureTime).toISOString().slice(0, 16)
          : "",
        arrivalTime: flight.arrivalTime
          ? new Date(flight.arrivalTime).toISOString().slice(0, 16)
          : "",
        status: flight.status || "",
      });
    } else {
      setFormData({
        flightNumber: "",
        airline: "",
        origin: "",
        destination: "",
        departureTime: "",
        arrivalTime: "",
        status: "",
      });
    }
  }, [flight]);

  const token = localStorage.getItem("token");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (flight) {
        // Update existing flight
        const res = await axios.put(
          `http://localhost:5000/api/admin/flights/${flight._id}`,
          formData,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        onSave(res.data);
      } else {
        // Create new flight
        const res = await axios.post(
          `http://localhost:5000/api/admin/flights`,
          formData,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        onSave(res.data);
      }
      onRequestClose();
    } catch (err) {
      console.error(err);
      alert("Error saving flight");
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={onRequestClose}
      contentLabel="Flight Form"
    >
      <h2>{flight ? "Edit Flight" : "Add Flight"}</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="flightNumber"
          placeholder="Flight Number"
          value={formData.flightNumber}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="airline"
          placeholder="Airline"
          value={formData.airline}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="origin"
          placeholder="Origin"
          value={formData.origin}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="destination"
          placeholder="Destination"
          value={formData.destination}
          onChange={handleChange}
          required
        />
        <input
          type="datetime-local"
          name="departureTime"
          placeholder="Departure Time"
          value={formData.departureTime}
          onChange={handleChange}
          required
        />
        <input
          type="datetime-local"
          name="arrivalTime"
          placeholder="Arrival Time"
          value={formData.arrivalTime}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="status"
          placeholder="Status"
          value={formData.status}
          onChange={handleChange}
          required
        />
        <button type="submit">{flight ? "Update" : "Add"}</button>
        <button type="button" onClick={onRequestClose}>
          Cancel
        </button>
      </form>
    </Modal>
  );
}

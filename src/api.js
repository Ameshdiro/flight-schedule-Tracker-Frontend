import axios from "axios";

const BASE_URL = "http://localhost:5001"; // backend URL

// Flights CRUD
export const getFlights = async () => {
  const res = await axios.get(`${BASE_URL}/flights`);
  return res.data;
};

export const createFlight = async (flightData) => {
  const res = await axios.post(`${BASE_URL}/flights`, flightData);
  return res.data;
};

export const updateFlight = async (id, flightData) => {
  const res = await axios.put(`${BASE_URL}/flights/${id}`, flightData);
  return res.data;
};

export const deleteFlight = async (id) => {
  const res = await axios.delete(`${BASE_URL}/flights/${id}`);
  return res.data;
};

// Login
export const login = async (credentials) => {
  const res = await axios.post(`${BASE_URL}/users/login`, credentials);
  return res.data;
};

// src/api.js

// Backend URL (update REACT_APP_API_URL for deployed backend)
const BASE_AUTH_URL =
  process.env.REACT_APP_API_URL || "http://localhost:5002/api/auth";
const BASE_FLIGHT_URL =
  process.env.REACT_APP_FLIGHT_URL || "http://localhost:5002/api/flights";

/**
 * Login user
 */
export const loginUser = async (credentials) => {
  const response = await fetch(`${BASE_AUTH_URL}/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(credentials),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || "Login failed. Check credentials.");
  }

  return response.json(); // returns { token, user }
};

/**
 * Flight CRUD operations
 */
export const getFlights = async () => {
  const response = await fetch(BASE_FLIGHT_URL);
  if (!response.ok) throw new Error("Failed to fetch flights");
  return response.json();
};

export const addFlight = async (flight) => {
  const response = await fetch(BASE_FLIGHT_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(flight),
  });
  if (!response.ok) throw new Error("Failed to add flight");
  return response.json();
};

export const updateFlight = async (id, flight) => {
  const response = await fetch(`${BASE_FLIGHT_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(flight),
  });
  if (!response.ok) throw new Error("Failed to update flight");
  return response.json();
};

export const deleteFlight = async (id) => {
  const response = await fetch(`${BASE_FLIGHT_URL}/${id}`, {
    method: "DELETE",
  });
  if (!response.ok) throw new Error("Failed to delete flight");
  return response.json();
};

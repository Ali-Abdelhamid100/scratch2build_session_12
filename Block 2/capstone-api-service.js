/**
 * Session 12 — Block 2 Track B: Squad Capstone Modular API Service Blueprint
 * Port this file into `squad-[name]-capstone/services/apiService.js`
 */

const BASE_API_URL = "https://jsonplaceholder.typicode.com";

/**
 * Centralized fetch wrapper with default JSON headers, HTTP status guards,
 * and 204 No Content handling.
 */
async function apiRequest(endpoint, options = {}) {
  const url = endpoint.startsWith("http")
    ? endpoint
    : `${BASE_API_URL}${endpoint}`;

  const config = {
    ...options,
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
  };

  const response = await fetch(url, config);

  if (!response.ok) {
    throw new Error(
      `API Error ${response.status}: ${response.statusText || "Request failed"}`,
    );
  }

  if (response.status === 204) {
    return null;
  }

  return await response.json();
}

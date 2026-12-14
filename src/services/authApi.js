
import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:3000"
});

// Register user
export function registerUser(userData) {
  return API.post("/users", userData);
}

// Login user
export function loginUser(email) {
  return API.get("/users", {
    params: { email }
  });
}

// Get user profile
export function getUserById(id) {
  return API.get(`/users/${id}`);
}

// Check username
export function checkUsername(username) {
  return API.get("/users", {
    params: { username }
  });
}

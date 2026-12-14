import { createContext, useContext, useEffect, useState } from "react";

import {
  registerUser,
  loginUser,
  getUserById,
  checkUsername as checkUsernameApi
} from "../services/authApi";

export const AuthContext = createContext();

export function AuthProvider({ children }) {

  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

//   Remove password before storing user in React state
  function safeUser(userData) {
    const { password, ...userWithoutPassword } = userData;
    return userWithoutPassword;
  }

  // Check username
  async function checkUsername(username) {
    const response = await checkUsernameApi(username);
    return response.data.length > 0;
  }

  // Register
  async function register(userData) {
    const exists = await checkUsername(userData.username);

    if (exists) {
      throw new Error("Username already exists");
    }

    const response = await registerUser(userData);

    return safeUser(response.data);
  }

  // Login
  async function login(credentials) {
    const response = await loginUser(credentials.email);

    const foundUser = response.data.find(
      (item) => item.password === credentials.password
    );

    if (!foundUser) {
      throw new Error("Invalid email or password");
    }

    localStorage.setItem("userId", foundUser.id);

    setUser(safeUser(foundUser));

    return safeUser(foundUser);
  }

  // Fetch current user
  async function fetchCurrentUser() {
    const id = localStorage.getItem("userId");

    if (!id) {
      setUser(null);
      setIsLoading(false);
      return;
    }

    try {
      const response = await getUserById(id);
      setUser(safeUser(response.data));
    } catch (error) {
      localStorage.removeItem("userId");
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  }

  // Logout
  function logout() {
    localStorage.removeItem("userId");
    setUser(null);
  }

  // Check authentication
  function isAuthenticated() {
    return user !== null;
  }

  // Check login when app starts
  useEffect(() => {
    fetchCurrentUser();
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        login,
        register,
        logout,
        isAuthenticated,
        fetchCurrentUser,
        checkUsername
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

// Custom hook
export function useAuth() {
  return useContext(AuthContext);
}

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

import {
  validateEmail,
  validateUsername,
  validatePassword,
  validateFullName
} from "../utils/validation";

function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    fullName: ""
  });

  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateField = (name, value) => {
    let error = "";

    if (name === "username" && !validateUsername(value)) {
      error = "Username must be 3-20 characters";
    }

    if (name === "email" && !validateEmail(value)) {
      error = "Enter a valid email";
    }

    if (name === "password" && !validatePassword(value)) {
      error = "Password must be at least 6 characters";
    }

    if (name === "fullName" && !validateFullName(value)) {
      error = "Full name must be at least 2 characters";
    }

    setErrors((prev) => ({
      ...prev,
      [name]: error
    }));

    return error;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));

    validateField(name, value);
    setErrorMessage("");
    setMessage("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");
    setErrorMessage("");

    const newErrors = {};

    Object.keys(formData).forEach((key) => {
      const error = validateField(key, formData[key]);

      if (error) {
        newErrors[key] = error;
      }
    });

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    try {
      setIsSubmitting(true);

      await register(formData);

      setMessage("Registration successful! Please login.");

      setFormData({
        username: "",
        email: "",
        password: "",
        fullName: ""
      });

      setErrors({});

      setTimeout(() => {
        navigate("/login");
      }, 1500);

    } catch (error) {
      setErrorMessage(error.message || "Registration failed");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md"
      >
        <h1 className="text-2xl font-bold text-center mb-6">
          Create Account
        </h1>

        {errorMessage && (
          <p className="text-red-500 text-sm mb-4">
            {errorMessage}
          </p>
        )}

        {message && (
          <p className="text-green-600 text-sm mb-4">
            {message}
          </p>
        )}

        {["fullName", "username", "email", "password"].map((field) => (
          <div className="mb-4" key={field}>
            <input
              type={
                field === "password"
                  ? showPassword
                    ? "text"
                    : "password"
                  : field === "email"
                    ? "email"
                    : "text"
              }
              name={field}
              placeholder={field}
              value={formData[field]}
              onChange={handleChange}
              className="w-full p-3 border rounded-lg"
            />

            {field === "password" && (
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="text-blue-600 text-sm mt-2"
              >
                {showPassword ? "Hide Password" : "Show Password"}
              </button>
            )}

            {errors[field] && (
              <p className="text-red-500 text-sm">
                {errors[field]}
              </p>
            )}
          </div>
        ))}

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-blue-600 text-white p-3 rounded-lg disabled:opacity-50"
        >
          {isSubmitting ? "Registering..." : "Register"}
        </button>

        <p className="text-center mt-5">
          Already have an account?{" "}
          <Link to="/login" className="text-blue-600">
            Login
          </Link>
        </p>
      </form>
    </div>
  );
}

export default RegisterPage;
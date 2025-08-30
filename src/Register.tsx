import React, { useState } from "react";

function Register() {
  const [formData, setFormData] = useState({
    firstName: "",
    middleName: "",
    lastName: "",
    email: "",
    password: "",
    retypePassword: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e: { target: { id: any; value: any } }) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.id]: e.target.value,
    }));
  };

  const handleSubmit = (e: { preventDefault: () => void }) => {
    e.preventDefault();

    for (let key in formData) {
      const value = formData[key];
      if (!value || value.trim() === "") {
        setError("All fields are required.");
        return;
      }
    }

    // Check if passwords match
    if (formData.password !== formData.retypePassword) {
      setError("Passwords do not match.");
      return;
    }

    // Clear error and proceed
    setError("");
    console.log("Form submitted successfully:", formData);
    // Submit logic goes here (e.g. API call)
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">
          Registration
        </h2>
        <form className="space-y-6" onSubmit={handleSubmit}>
          {error && <p className="text-red-500 text-sm">{error}</p>}
          <div>
            <label
              htmlFor="firstName"
              className="block mb-1 text-sm text-gray-600"
            >
              First name
            </label>
            <input
              type="text"
              id="firstName"
              value={formData.firstName}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder="Enter your First name"
            />
          </div>
          <div>
            <label
              htmlFor="middleName"
              className="block mb-1 text-sm text-gray-600"
            >
              Middle name
            </label>
            <input
              type="text"
              id="middleName"
              value={formData.middleName}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder="Enter your Middle name"
            />
          </div>
          <div>
            <label
              htmlFor="lastName"
              className="block mb-1 text-sm text-gray-600"
            >
              Last name
            </label>
            <input
              type="text"
              id="lastName"
              value={formData.lastName}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder="Enter your Last name"
            />
          </div>
          <div>
            <label htmlFor="email" className="block mb-1 text-sm text-gray-600">
              Email
            </label>
            <input
              type="email"
              id="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder="you@example.com"
            />
          </div>
          <div>
            <label
              htmlFor="password"
              className="block mb-1 text-sm text-gray-600"
            >
              Create Password
            </label>
            <input
              type="password"
              id="password"
              value={formData.password}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder="••••••••"
            />
          </div>
          <div>
            <label
              htmlFor="retypePassword"
              className="block mb-1 text-sm text-gray-600"
            >
              Re-Type Password
            </label>
            <input
              type="password"
              id="retypePassword"
              value={formData.retypePassword}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder="••••••••"
            />
          </div>
          <button
            type="submit"
            className="w-full py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition duration-200"
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  );
}

export default Register;

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [isLoginMode, setIsLoginMode] = useState(true);
  const navigate = useNavigate();

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-linear-to-br from-indigo-600 via-purple-600 to-pink-500 relative">

      {/* Branding */}
      <div className="absolute top-8 text-center w-full">
        <h1 className="text-4xl font-extrabold text-white tracking-wide">
          TaskFlow
        </h1>
      </div>

      {/* Login Card */}
      <div className="w-107.5 bg-white p-8 rounded-2xl shadow-lg z-10">
        {/* Header title */}
        <div className="flex justify-center mb-4">
          <h2 className="text-3xl font-semibold text-center">
            {isLoginMode ? "Login" : "Sign Up"}
          </h2>
        </div>

        {/* Tab controls */}
        <div className="relative flex h-12 mb-6 border border-gray-300 rounded-full overflow-hidden">
          <button
            type="button"
            onClick={() => setIsLoginMode(true)}
            className={`w-1/2 text-lg font-medium transition-all z-10 ${
              isLoginMode ? "text-white" : "text-black"
            }`}
          >
            Login
          </button>

          <button
            type="button"
            onClick={() => setIsLoginMode(false)}
            className={`w-1/2 text-lg font-medium transition-all z-10 ${
              !isLoginMode ? "text-white" : "text-black"
            }`}
          >
            Sign up
          </button>

          <div
            className={`absolute top-0 h-full w-1/2 rounded-full bg-linear-to-r from-blue-700 via-cyan-600 to-cyan-200 ${
              isLoginMode ? "left-0" : "left-1/2"
            }`}
          />
        </div>

        {/* Form */}
        <form className="space-y-4">
          {!isLoginMode && (
            <input
              type="text"
              placeholder="Name"
              required
              className="w-full p-3 border-b-2 border-gray-300 outline-none focus:border-cyan-500 placeholder-gray-400"
            />
          )}

          <input
            type="email"
            placeholder="Email Address"
            required
            className="w-full p-3 border-b-2 border-gray-300 outline-none focus:border-cyan-500 placeholder-gray-400"
          />

          <input
            type="password"
            placeholder="Password"
            required
            className="w-full p-3 border-b-2 border-gray-300 outline-none focus:border-cyan-500 placeholder-gray-400"
          />

          {!isLoginMode && (
            <input
              type="password"
              placeholder="Confirm Password"
              required
              className="w-full p-3 border-b-2 border-gray-300 outline-none focus:border-cyan-500 placeholder-gray-400"
            />
          )}

          {isLoginMode && (
            <div className="text-right">
              <p className="text-cyan-600 hover:underline cursor-pointer">
                Forget password
              </p>
            </div>
          )}

          {/* Button */}
          <button
            type="button"
            onClick={() => navigate("/dashboard")}
            className="w-full p-3 bg-linear-to-r from-blue-700 via-cyan-600 to-cyan-200 text-white rounded-full text-lg font-medium hover:opacity-90 transition"
          >
            {isLoginMode ? "Login" : "Sign up"}
          </button>

          {/* Switch */}
          <p className="text-center text-gray-600">
            {isLoginMode ? "Don't have an account " : "Already have an account "}
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                setIsLoginMode(!isLoginMode);
              }}
              className="text-cyan-600 hover:underline"
            >
              {isLoginMode ? "Sign up" : "Login"}
            </a>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Login;

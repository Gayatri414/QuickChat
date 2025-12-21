import React, { useContext, useState } from "react";
import assets from "../assets/assets";
import { AuthContext } from "../context/AuthContext.jsx";

const LoginPage = () => {
  const [currState, setCurrState] = useState("Sign up");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [bio, setBio] = useState("");
  const [loading, setLoading] = useState(false);

  const { login } = useContext(AuthContext);

  // switch between Login and Sign up
  const switchMode = () => {
    setCurrState(currState === "Sign up" ? "Login" : "Sign up");
    setFullName("");
    setEmail("");
    setPassword("");
    setBio("");
  };

 const handleSubmit = async (e) => {
  e.preventDefault();
  setLoading(true);

  try {
    if (currState === "Sign up") {
      await login("signup", {
        fullName,
        email,
        password,
        bio,
      });
    } else {
      await login("login", {
        email,
        password,
      });
    }
  } catch (error) {
    console.error("Auth error:", error);
  } finally {
    setLoading(false); // ✅ ALWAYS EXECUTES
  }
};


  return (
    <div className="min-h-screen bg-cover bg-center flex items-center justify-center gap-8 sm:justify-evenly max-sm:flex-col backdrop-blur-2xl">
      {/* Left Section */}
      <img
        src={assets.logo_big}
        alt="Logo"
        className="w-[min(30vw,250px)]"
      />

      {/* Right Section */}
      <div>
        <form
          onSubmit={handleSubmit}
          className="border-2 bg-white/10 text-white border-gray-500 p-6 flex flex-col gap-6 rounded-lg shadow-lg"
        >
          <h2 className="font-medium text-2xl flex justify-between items-center">
            {currState}
            <img
              src={assets.arrow_icon}
              alt="Switch"
              className="w-5 cursor-pointer"
              onClick={switchMode}
            />
          </h2>

          {/* Full Name (Signup only) */}
          {currState === "Sign up" && (
            <input
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="p-2 border border-gray-500 rounded-md text-black bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="Full Name"
              required
            />
          )}

          {/* Email */}
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="p-2 border border-gray-500 rounded-md text-black bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            placeholder="Email Address"
            required
          />

          {/* Password */}
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="p-2 border border-gray-500 rounded-md text-black bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            placeholder="Password"
            required
          />

          {/* Bio (Signup only) */}
          {currState === "Sign up" && (
            <textarea
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              className="p-2 border border-gray-500 rounded-md text-black bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="Short Bio (optional)"
            />
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="bg-indigo-600 hover:bg-indigo-700 py-2 rounded-md font-medium disabled:opacity-60"
          >
            {loading
              ? "Please wait..."
              : currState === "Sign up"
              ? "Create Account"
              : "Login"}
          </button>

          {/* Switch Mode */}
          <p className="text-sm text-gray-300 text-center">
            {currState === "Sign up"
              ? "Already have an account?"
              : "Don’t have an account?"}
            <span
              onClick={switchMode}
              className="text-indigo-400 cursor-pointer ml-1 hover:underline"
            >
              {currState === "Sign up" ? "Login" : "Sign up"}
            </span>
          </p>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;

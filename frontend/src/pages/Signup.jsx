import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import furniHaven from "../assets/furnihaven.png";

const Signup = () => {
  const [user, setUser] = useState({
    name: "",
    email: "",
    password: "",
  });

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!user.name || !user.email || !user.password) {
      alert("Please fill all fields");
      return;
    }

    localStorage.setItem("user", JSON.stringify(user));
    alert("Signup Successful");
    navigate("/login");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-[#1f2937] to-[#111827]">

      <form
        onSubmit={handleSubmit}
        className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl shadow-xl w-[350px] text-white"
      >

        {/* LOGO */}
        <div className="flex justify-center mb-4">
          <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-white">
            <img src={furniHaven} alt="logo" className="w-full h-full object-cover" />
          </div>
        </div>

        <h2 className="text-2xl font-bold text-center mb-6">
          Create Account ✨
        </h2>

        {/* NAME */}
        <input
          type="text"
          placeholder="Enter Name"
          className="w-full p-3 mb-4 rounded bg-white/20 outline-none"
          value={user.name}
          onChange={(e) =>
            setUser({ ...user, name: e.target.value })
          }
        />

        {/* EMAIL */}
        <input
          type="email"
          placeholder="Enter Email"
          className="w-full p-3 mb-4 rounded bg-white/20 outline-none"
          value={user.email}
          onChange={(e) =>
            setUser({ ...user, email: e.target.value })
          }
        />

        {/* PASSWORD */}
        <input
          type="password"
          placeholder="Enter Password"
          className="w-full p-3 mb-4 rounded bg-white/20 outline-none"
          value={user.password}
          onChange={(e) =>
            setUser({ ...user, password: e.target.value })
          }
        />

        {/* BUTTON */}
        <button className="w-full py-3 bg-gradient-to-r from-green-400 to-blue-500 rounded font-semibold hover:scale-105 transition">
          Signup
        </button>

        {/* LOGIN LINK */}
        <p className="text-center mt-4 text-sm">
          Already have an account?{" "}
          <span
            onClick={() => navigate("/login")}
            className="text-green-400 cursor-pointer"
          >
            Login
          </span>
        </p>
      </form>
    </div>
  );
};

export default Signup;
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import furniHaven from "../assets/furnihaven.png";

const Login = () => {
  const [data, setData] = useState({ email: "", password: "" });
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    const storedUser = JSON.parse(localStorage.getItem("user"));

    if (
      storedUser?.email === data.email &&
      storedUser?.password === data.password
    ) {
      localStorage.setItem("isAuth", true);
      localStorage.setItem("userName", storedUser.name || "User");

      alert("Login Successful");
      navigate("/");
    } else {
      alert("Invalid Credentials");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-[#1f2937] to-[#111827]">

      <form
        onSubmit={handleLogin}
        className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl shadow-xl w-[350px] text-white"
      >

        {/* LOGO */}
        <div className="flex justify-center mb-4">
          <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-white">
            <img src={furniHaven} alt="logo" className="w-full h-full object-cover" />
          </div>
        </div>

        <h2 className="text-2xl font-bold text-center mb-6">
          Welcome Back 👋
        </h2>

        {/* EMAIL */}
        <input
          type="email"
          placeholder="Enter Email"
          className="w-full p-3 mb-4 rounded bg-white/20 outline-none"
          value={data.email}
          onChange={(e) =>
            setData({ ...data, email: e.target.value })
          }
        />

        {/* PASSWORD */}
        <input
          type="password"
          placeholder="Enter Password"
          className="w-full p-3 mb-4 rounded bg-white/20 outline-none"
          value={data.password}
          onChange={(e) =>
            setData({ ...data, password: e.target.value })
          }
        />

        {/* BUTTON */}
        <button className="w-full py-3 bg-gradient-to-r from-yellow-400 to-orange-500 rounded font-semibold hover:scale-105 transition">
          Login
        </button>

        {/* SIGNUP LINK */}
        <p className="text-center mt-4 text-sm">
          Don’t have an account?{" "}
          <span
            onClick={() => navigate("/signup")}
            className="text-yellow-400 cursor-pointer"
          >
            Signup
          </span>
        </p>
      </form>
    </div>
  );
};

export default Login;
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../../components/Navbar";
import { FaRegUserCircle } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { RiLockPasswordLine } from "react-icons/ri";
import { registerUserAPI, loginUserAPI } from "../../services/allAPIs";

function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      if (isLogin) {
        const res = await loginUserAPI({
          email: formData.email,
          password: formData.password,
        });
        setMessage(res.message || "Login successful");
        localStorage.setItem("token", res.token);
        setTimeout(() => {
          navigate("/admin-page");
        }, 800);
      } else {
        const res = await registerUserAPI({
          username: formData.username,
          email: formData.email,
          password: formData.password,
        });
        setMessage(res.message || "Registration successful");
        setIsLogin(true);
      }

      setFormData({ username: "", email: "", password: "" });
    } catch (err) {
      setMessage(err.response?.data?.message || "Something went wrong");
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-[#EBD8E5] flex flex-col">
      <Navbar />

      <div className="flex-grow flex justify-center items-center px-4">
        <div className="w-full max-w-6xl bg-white rounded-2xl shadow-xl flex overflow-hidden">
          <div className="hidden md:block md:w-1/2">
            <img
              src="https://i.etsystatic.com/28703145/r/il/576075/6335104684/il_570xN.6335104684_gk4c.jpg"
              alt="Auth"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="w-full md:w-1/2 p-16 flex flex-col justify-center">
            <h2 className="text-4xl font-bold text-center mb-6 text-[#0B1120]">
              {isLogin ? "Login to Your Account" : "Create a New Account"}
            </h2>

            {message && (
              <p className="text-center mb-4 text-red-600 font-semibold">
                {message}
              </p>
            )}

            <form className="space-y-6" onSubmit={handleSubmit}>
              {!isLogin && (
                <div className="relative">
                  <FaRegUserCircle className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-2xl" />
                  <input
                    type="text"
                    name="username"
                    placeholder="Username"
                    value={formData.username}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded-lg px-14 py-4 focus:outline-none focus:ring-2 focus:ring-[#0B1120]"
                  />
                </div>
              )}

              <div className="relative">
                <MdEmail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-2xl" />
                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-lg px-14 py-4 focus:outline-none focus:ring-2 focus:ring-[#0B1120]"
                />
              </div>

              <div className="relative">
                <RiLockPasswordLine className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-2xl" />
                <input
                  type="password"
                  name="password"
                  placeholder="Password"
                  value={formData.password}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-lg px-14 py-4 focus:outline-none focus:ring-2 focus:ring-[#0B1120]"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-blue-900 text-white py-4 rounded-lg hover:bg-blue-700 transition text-xl font-semibold"
              >
                {loading ? "Please wait..." : isLogin ? "Login" : "Register"}
              </button>

              <p className="text-sm text-center text-gray-600">
                {isLogin ? "Don’t have an account? " : "Already have an account? "}
                <span
                  className="text-[#0B1120] font-semibold cursor-pointer"
                  onClick={() => {
                    setIsLogin(!isLogin);
                    setMessage("");
                  }}
                >
                  {isLogin ? "Register" : "Login"}
                </span>
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Auth;

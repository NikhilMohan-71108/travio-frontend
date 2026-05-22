import { useState } from "react";
import api from "../../services/apiClient";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useNavigate } from "react-router-dom";

export default function TravioLoginModal({ open, onClose }) {
  // 1. FIX: Initialize navigate hook right here!
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const rs = await api.post("/auth/login", formData);
      console.log("Login Success", rs.data);

      // ✅ STORE JWT TOKEN
      localStorage.setItem("token", rs.data.accessToken);
      localStorage.setItem("role", rs.data.role);
      localStorage.setItem("email", rs.data.email);

      // 2. FIX: Use rs.data.email since formData doesn't have a username key
      toast.success(`Welcome back ${rs.data.email} 🎉 Login Successful`);

      // 3. FIX: Clean using email instead of username to clear the input safely
      setFormData({ email: "", password: "" });

      // 4. Wait 1.5 seconds so the user can see the message, then close & redirect
      setTimeout(() => {
        onClose();
        const role = rs.data.role;
        if (role === "ADMIN") {
          navigate("/admin");
        } else if (role === "DRIVER") {
          navigate("/driver");
        } else {
          navigate("/user"); 
        }
      }, 1500);

    } catch (error) {
      console.log(error);
      toast.error("Login Failed ❌ Invalid credentials");
    }
  };

  if (!open) return null;

  return (
    <>
      <ToastContainer
        position="top-right"
        autoClose={3000}
        style={{ zIndex: 999999 }}
      />

      {/* BACKDROP */}
      <div
        className="fixed inset-0 z-[99999] bg-black/50 backdrop-blur-sm flex items-center justify-center px-4 py-6"
        onClick={onClose}
      >
        {/* LOGIN CARD */}
        <div
          className="w-full max-w-5xl bg-white rounded-3xl shadow-2xl overflow-hidden grid lg:grid-cols-2 relative"
          onClick={(e) => e.stopPropagation()}
        >
          {/* CLOSE BUTTON */}
          <button
            onClick={onClose}
            className="absolute top-4 right-5 text-2xl font-bold text-gray-500 hover:text-black"
          >
            ✕
          </button>

          {/* LEFT SIDE */}
          <div className="hidden lg:flex flex-col justify-center bg-[#c95f24] text-white p-10">
            <h1 className="text-4xl font-black">Welcome Back</h1>
            <p className="mt-4 text-orange-100">
              Login to continue your journey with Travio 🚍
            </p>
          </div>

          {/* RIGHT SIDE */}
          <div className="p-6 md:p-10 flex flex-col justify-center">
            <div className="max-w-md mx-auto w-full">
              <h2 className="text-3xl font-black">Login Account</h2>
              <p className="text-gray-500 mt-2 text-sm">
                Enter your credentials to continue
              </p>

              {/* FORM */}
              <form className="mt-8 space-y-4" onSubmit={handleSubmit}>
                {/* EMAIL */}
                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Email 
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        email: e.target.value
                      })
                    }
                    placeholder="Enter email or username"
                    className="w-full px-4 py-3 rounded-2xl border border-gray-200 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-orange-400"
                  />
                </div>

                {/* PASSWORD */}
                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Password
                  </label>
                  <input
                    type="password"
                    value={formData.password}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        password: e.target.value
                      })
                    }
                    placeholder="Enter password"
                    className="w-full px-4 py-3 rounded-2xl border border-gray-200 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-orange-400"
                  />
                </div>

                {/* LOGIN BUTTON */}
                <button
                  type="submit"
                  className="w-full bg-[#c95f24] hover:bg-orange-700 transition text-white font-bold py-3 rounded-2xl shadow-lg"
                >
                  Login
                </button>
              </form>

              {/* FOOTER */}
              <p className="text-center text-gray-500 mt-6 text-sm">
                Don’t have an account?
                <span className="text-[#c95f24] font-semibold cursor-pointer ml-1">
                  Sign Up
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
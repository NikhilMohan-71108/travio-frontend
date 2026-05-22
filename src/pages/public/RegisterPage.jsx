import { useEffect, useState } from "react";
import api from "../../services/apiClient";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function TravioSignupModal({ open, onClose }) {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const [timer, setTimer] = useState(0);

  // New state to hold the user's entered OTP
  const [otpInput, setOtpInput] = useState("");
  // New state to track if OTP has been successfully verified
  const [isOtpVerified, setIsOtpVerified] = useState(false);

  // Track field validation errors for red borders
  const [errors, setErrors] = useState({
    firstName: false,
    email: false,
    phone: false,
  });

  const [otpSent, setOtpSent] = useState({
    email: false,
    phone: false,
  });

  useEffect(() => {
    let interval;

    if (timer > 0) {
      interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [timer]);

  const sendEmailOtp = async () => {
    if (!formData.email.trim()) {
      toast.error("Please enter your email");
      return;
    }

    try {
      await api.post("/auth/otp-create", null, {
        params: {
          email: formData.email,
        },
      });

      setOtpSent((prev) => ({
        ...prev,
        email: true,
      }));

      // FIX: Starts the 5-minute countdown so the inputs don't render disabled
      setTimer(300);

      toast.success("OTP sent to your email");
    } catch (error) {
      toast.error("Failed to send OTP");
    }
  };

  const sendPhoneOtp = () => {
    setOtpSent((prev) => ({
      ...prev,
      phone: true,
    }));

    // Updated timer to 5 minutes (300 seconds)
    setTimer(300);
  };

  // New function to handle OTP verification logic
  const handleVerifyOtp = async () => {
    if (!otpInput) {
      toast.error("Please enter the OTP");
      return;
    }

    try {
      const rs = await api.post("/auth/verify-otp", null, {
        params: {
          email: formData.email,
          otp: otpInput,
        },
      });

      console.log(rs.data);
      toast.success("OTP Verified Successfully! 🎉");
      setIsOtpVerified(true);
    } catch (error) {
      console.log(error);
      toast.error("Invalid OTP. Please try again.");
    }
  };

  const formatTime = (t) => {
    const m = String(Math.floor(t / 60)).padStart(2, "0");
    const s = String(t % 60).padStart(2, "0");
    return `${m}:${s}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("Form Submitted");

    // Reset errors prior to checking fields again
    const currentErrors = {
      firstName: !formData.firstName.trim(),
      email: !formData.email.trim(),
      phone: !formData.phone.trim(),
    };

    setErrors(currentErrors);

    // Mandatory field validations and corresponding messages
    if (currentErrors.firstName) {
      toast.error("First Name is required");
      return;
    }

    if (currentErrors.email) {
      toast.error("Email is required");
      return;
    }

    if (currentErrors.phone) {
      toast.error("Phone number is required");
      return;
    }

    // Block submission if OTP registration process requires active verification
    if (otpSent.email && !isOtpVerified) {
      toast.error("Please verify your OTP before creating an account");
      return;
    }

    if (formData.password.length < 6) {
      toast.error("Password must be at least 6 characters");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    try {
      const rs = await api.post("/auth/register", formData);
      console.log("API Success", rs.data);

      toast.success(`Welcome ${formData.firstName}! Registration Successful 🎉`);

      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        password: "",
        confirmPassword: "",
      });
      setOtpInput("");
      setIsOtpVerified(false);
      setOtpSent({ email: false, phone: false });
      setTimer(0);
      setErrors({ firstName: false, email: false, phone: false });
    } catch (error) {
      console.log(error);
      toast.error("Registration Failed");
    }
  };

  if (!open) return null;

  return (
    <>
      <ToastContainer
        position="top-right"
        autoClose={3000}
        style={{
          zIndex: 100000,
        }}
      />

      <div
        className="fixed inset-0 z-[99999] bg-black/50 backdrop-blur-sm flex items-center justify-center px-4 py-6 overflow-y-auto"
        onClick={onClose}
      >
        <div
          className="w-full max-w-5xl bg-white rounded-3xl shadow-2xl overflow-hidden grid lg:grid-cols-2 relative"
          onClick={(e) => e.stopPropagation()}
        >
          {/* CLOSE BUTTON */}
          <button
            onClick={onClose}
            className="absolute top-4 right-5 text-2xl font-bold text-gray-500 hover:text-black z-50"
          >
            ✕
          </button>

          {/* LEFT SIDE */}
          <div className="hidden lg:flex flex-col justify-center bg-[#c95f24] text-white p-10 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-60 h-60 bg-orange-400/20 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-60 h-60 bg-black/10 rounded-full blur-3xl"></div>

            <div className="relative z-10">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-14 h-14 rounded-2xl bg-white flex items-center justify-center text-[#c95f24] text-2xl font-black">
                  T
                </div>
                <div>
                  <h1 className="text-3xl font-black">TRAVIO</h1>
                  <p className="text-xs">Where Every Journey Begins</p>
                </div>
              </div>

              <h2 className="text-4xl font-black">
                Start Your
                <br />
                Journey Today
              </h2>
              <p className="mt-5">
                Create your account and book premium journeys easily.
              </p>
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="p-6 md:p-10">
            <div className="max-w-md mx-auto">
              <h2 className="text-3xl font-black">Create Account</h2>
              <p className="text-gray-500 mt-2">Join Travio today</p>

              <form onSubmit={handleSubmit} className="mt-8 space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  {/* FIRST NAME INPUT (MANDATORY) */}
                  <input
                    value={formData.firstName}
                    onChange={(e) => {
                      setFormData({ ...formData, firstName: e.target.value });
                      if (e.target.value.trim())
                        setErrors((prev) => ({ ...prev, firstName: false }));
                    }}
                    placeholder="First Name"
                    className={`p-3 border rounded-2xl transition-all duration-200 outline-none focus:ring-2 ${
                      errors.firstName
                        ? "border-red-500 focus:ring-red-200 focus:border-red-500"
                        : "border-black focus:ring-orange-100 focus:border-[#c95f24]"
                    }`}
                  />

                  {/* LAST NAME INPUT */}
                  <input
                    value={formData.lastName}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        lastName: e.target.value,
                      })
                    }
                    placeholder="Last Name"
                    className="p-3 border border-black rounded-2xl outline-none focus:ring-2 focus:ring-orange-100 focus:border-[#c95f24]"
                  />
                </div>

                {/* EMAIL INPUT (MANDATORY) */}
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => {
                    setFormData({ ...formData, email: e.target.value });
                    if (e.target.value.trim())
                     setErrors((prev) => ({ ...prev, email: false }));
                  }}
                  placeholder="Email"
                  className={`w-full p-3 border rounded-2xl transition-all duration-200 outline-none focus:ring-2 ${
                    errors.email
                      ? "border-red-500 focus:ring-red-200 focus:border-red-500"
                      : "border-black focus:ring-orange-100 focus:border-[#c95f24]"
                  }`}
                />

                {/* PHONE INPUT (MANDATORY) */}
                <input
                  type="text"
                  value={formData.phone}
                  onChange={(e) => {
                    setFormData({ ...formData, phone: e.target.value });
                    if (e.target.value.trim())
                      setErrors((prev) => ({ ...prev, phone: false }));
                  }}
                  placeholder="Phone"
                  className={`w-full p-3 border rounded-2xl transition-all duration-200 outline-none focus:ring-2 ${
                    errors.phone
                      ? "border-red-500 focus:ring-red-200 focus:border-red-500"
                      : "border-black focus:ring-orange-100 focus:border-[#c95f24]"
                  }`}
                />

                <button
                  type="button"
                  onClick={sendEmailOtp}
                  className="bg-orange-600 hover:bg-orange-700 text-white px-4 py-2 rounded-xl transition-colors font-medium"
                >
                  Send OTP
                </button>

                {/* OTP Input and Verify Column Field */}
                {otpSent.email && (
                  <div className="space-y-2">
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={otpInput}
                        onChange={(e) => setOtpInput(e.target.value)}
                        placeholder="Enter OTP"
                        disabled={timer === 0 || isOtpVerified}
                        className="flex-1 p-3 border border-black rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#c95f24] disabled:bg-gray-100"
                      />
                      <button
                        type="button"
                        onClick={handleVerifyOtp}
                        disabled={timer === 0 || isOtpVerified}
                        className="bg-[#c95f24] text-white px-5 py-3 rounded-2xl font-bold disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
                      >
                        {isOtpVerified ? "Verified" : "Verify"}
                      </button>
                    </div>

                    {timer > 0 && !isOtpVerified && (
                      <p className="text-red-500 text-sm font-medium">
                        OTP expires: {formatTime(timer)}
                      </p>
                    )}

                    {timer === 0 && !isOtpVerified && (
                      <p className="text-red-600 text-sm font-bold">
                        OTP Expired. Please request a new code.
                      </p>
                    )}
                  </div>
                )}

                {/* PASSWORD INPUT */}
                <input
                  type="password"
                  value={formData.password}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      password: e.target.value,
                    })
                  }
                  placeholder="Password"
                  className="w-full p-3 border border-black rounded-2xl outline-none focus:ring-2 focus:ring-orange-100 focus:border-[#c95f24]"
                />

                {/* CONFIRM PASSWORD INPUT */}
                <input
                  type="password"
                  value={formData.confirmPassword}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      confirmPassword: e.target.value,
                    })
                  }
                  placeholder="Confirm Password"
                  className="w-full p-3 border border-black rounded-2xl outline-none focus:ring-2 focus:ring-orange-100 focus:border-[#c95f24]"
                />

                <button
                  type="submit"
                  className="w-full bg-[#c95f24] hover:bg-[#b0501c] text-white py-3 rounded-2xl font-bold transition-colors"
                >
                  Create Account
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
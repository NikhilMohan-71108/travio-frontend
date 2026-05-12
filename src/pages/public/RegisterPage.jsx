import { useEffect, useState } from "react";

export default function TravioSignupModal({ open, onClose }) {
  const [timer, setTimer] = useState(0);
  const [otpSent, setOtpSent] = useState({ email: false, phone: false });

  useEffect(() => {
    let interval;

    if (timer > 0) {
      interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [timer]);

  const sendEmailOtp = () => {
    setOtpSent((prev) => ({ ...prev, email: true }));
    setTimer(180);
  };

  const sendPhoneOtp = () => {
    setOtpSent((prev) => ({ ...prev, phone: true }));
    setTimer(180);
  };

  const formatTime = (t) => {
    const m = String(Math.floor(t / 60)).padStart(2, "0");
    const s = String(t % 60).padStart(2, "0");
    return `${m}:${s}`;
  };

  if (!open) return null; // 🔥 IMPORTANT: hide modal

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 px-4">

      {/* MODAL BOX */}
      <div className="w-full max-w-6xl bg-white rounded-3xl shadow-2xl overflow-hidden grid lg:grid-cols-2 relative">

        {/* CLOSE BUTTON */}
        <button
          onClick={onClose}
          className="absolute top-4 right-5 text-xl font-bold text-gray-500 hover:text-black"
        >
          ✕
        </button>

        {/* LEFT SIDE (unchanged) */}
        <div className="hidden lg:flex flex-col justify-center bg-[#c95f24] text-white p-14 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-72 h-72 bg-orange-400/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-72 h-72 bg-black/10 rounded-full blur-3xl"></div>

          <div className="relative z-10">
            <div className="flex items-center gap-4 mb-10">
              <div className="w-16 h-16 rounded-2xl bg-white flex items-center justify-center text-[#c95f24] text-3xl font-black shadow-lg">
                T
              </div>
              <div>
                <h1 className="text-4xl font-black">TRAVIO</h1>
                <p className="text-orange-100 text-sm">Where Every Journey Begins</p>
              </div>
            </div>

            <h2 className="text-5xl font-black leading-tight">
              Start Your <br /> Journey Today.
            </h2>

            <p className="mt-6 text-orange-100 text-lg max-w-md">
              Create your account and book premium bus journeys easily.
            </p>
          </div>
        </div>

        {/* RIGHT SIDE (unchanged UI) */}
        <div className="p-8 md:p-14 flex flex-col justify-center">
          <div className="max-w-md mx-auto w-full">

            <h2 className="text-4xl font-black">Create Account</h2>
            <p className="text-gray-500 mt-2">Join Travio today</p>

            <form className="mt-8 space-y-5">

              <div className="grid md:grid-cols-2 gap-4">
                <input className="w-full p-4 border rounded-2xl" placeholder="First Name" />
                <input className="w-full p-4 border rounded-2xl" placeholder="Last Name" />
              </div>

              <div>
                <label className="text-sm font-semibold">Email Address</label>
                <div className="flex gap-3 mt-2">
                  <input className="flex-1 p-4 border rounded-2xl" placeholder="Enter email" />
                  <button type="button" onClick={sendEmailOtp} className="bg-[#c95f24] text-white px-4 rounded-2xl">
                    Send OTP
                  </button>
                </div>
              </div>

              <div>
                <label className="text-sm font-semibold">Phone Number</label>
                <div className="flex gap-3 mt-2">
                  <input className="flex-1 p-4 border rounded-2xl" placeholder="Enter phone" />
                  <button type="button" onClick={sendPhoneOtp} className="bg-[#c95f24] text-white px-4 rounded-2xl">
                    Send OTP
                  </button>
                </div>
              </div>

              <div>
                <label className="text-sm font-semibold">OTP Verification</label>
                <input className="w-full p-4 border rounded-2xl text-center tracking-[6px]" />
              </div>

              {timer > 0 && (
                <p className="text-red-500 text-sm font-semibold text-center">
                  OTP expires in: {formatTime(timer)}
                </p>
              )}

              <input className="w-full p-4 border rounded-2xl" placeholder="Password" />
              <input className="w-full p-4 border rounded-2xl" placeholder="Confirm Password" />

              <button className="w-full bg-[#c95f24] text-white p-4 rounded-2xl font-bold">
                Create Account
              </button>

            </form>
          </div>
        </div>

      </div>
    </div>
  );
}
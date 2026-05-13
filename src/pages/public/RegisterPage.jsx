import { useEffect, useState } from "react";

export default function TravioSignupModal({ open, onClose }) {

  const [timer, setTimer] = useState(0);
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

  const sendEmailOtp = () => {
    setOtpSent((prev) => ({
      ...prev,
      email: true,
    }));

    setTimer(180);
  };

  const sendPhoneOtp = () => {
    setOtpSent((prev) => ({
      ...prev,
      phone: true,
    }));

    setTimer(180);
  };

  const formatTime = (t) => {
    const m = String(Math.floor(t / 60)).padStart(2, "0");
    const s = String(t % 60).padStart(2, "0");

    return `${m}:${s}`;
  };

  // HIDE MODAL
  if (!open) return null;

  return (

    /* BACKDROP */
    <div
      className="fixed inset-0 z-[99999] bg-black/50 backdrop-blur-sm flex items-center justify-center px-4 py-6 overflow-y-auto"
      onClick={onClose}
    >

      {/* MODAL BOX */}
      <div
        className="w-full max-w-5xl bg-white rounded-3xl shadow-2xl overflow-hidden grid lg:grid-cols-2 relative"
        onClick={(e) => e.stopPropagation()}
      >

        {/* CLOSE BUTTON */}
        <button
          onClick={onClose}
          className="absolute top-4 right-5 text-xl font-bold text-gray-500 hover:text-black z-50"
        >
          ✕
        </button>

        {/* LEFT SIDE */}
        <div className="hidden lg:flex flex-col justify-center bg-[#c95f24] text-white p-10 relative overflow-hidden">

          <div className="absolute top-0 right-0 w-60 h-60 bg-orange-400/20 rounded-full blur-3xl"></div>

          <div className="absolute bottom-0 left-0 w-60 h-60 bg-black/10 rounded-full blur-3xl"></div>

          <div className="relative z-10">

            {/* LOGO */}
            <div className="flex items-center gap-4 mb-8">

              <div className="w-14 h-14 rounded-2xl bg-white flex items-center justify-center text-[#c95f24] text-2xl font-black shadow-lg">
                T
              </div>

              <div>
                <h1 className="text-3xl font-black">
                  TRAVIO
                </h1>

                <p className="text-orange-100 text-xs mt-1 tracking-wide">
                  Where Every Journey Begins
                </p>
              </div>

            </div>

            <h2 className="text-4xl font-black leading-tight">
              Start Your <br />
              Journey Today.
            </h2>

            <p className="mt-5 text-orange-100 text-base leading-relaxed max-w-md">
              Create your account and book premium bus journeys easily.
            </p>

          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="p-6 md:p-10 flex flex-col justify-center">

          <div className="max-w-md mx-auto w-full">

            <h2 className="text-3xl font-black text-gray-900">
              Create Account
            </h2>

            <p className="text-gray-500 mt-2 text-sm">
              Join Travio today
            </p>

            {/* FORM */}
            <form className="mt-8 space-y-4">

              {/* NAME */}
              <div className="grid md:grid-cols-2 gap-4">

                <input
                  className="w-full px-4 py-3 border border-gray-200 rounded-2xl bg-gray-50 focus:outline-none focus:ring-2 focus:ring-orange-400"
                  placeholder="First Name"
                />

                <input
                  className="w-full px-4 py-3 border border-gray-200 rounded-2xl bg-gray-50 focus:outline-none focus:ring-2 focus:ring-orange-400"
                  placeholder="Last Name"
                />

              </div>

              {/* EMAIL */}
              <div>

                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Email Address
                </label>

                <div className="flex gap-3">

                  <input
                    className="flex-1 px-4 py-3 border border-gray-200 rounded-2xl bg-gray-50 focus:outline-none focus:ring-2 focus:ring-orange-400"
                    placeholder="Enter email"
                  />

                  <button
                    type="button"
                    onClick={sendEmailOtp}
                    className="px-4 rounded-2xl bg-[#c95f24] text-white font-semibold hover:bg-orange-700 transition"
                  >
                    Send OTP
                  </button>

                </div>
              </div>

              {/* PHONE */}
              <div>

                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Phone Number
                </label>

                <div className="flex gap-3">

                  <input
                    className="flex-1 px-4 py-3 border border-gray-200 rounded-2xl bg-gray-50 focus:outline-none focus:ring-2 focus:ring-orange-400"
                    placeholder="Enter phone number"
                  />

                  <button
                    type="button"
                    onClick={sendPhoneOtp}
                    className="px-4 rounded-2xl bg-[#c95f24] text-white font-semibold hover:bg-orange-700 transition"
                  >
                    Send OTP
                  </button>

                </div>
              </div>

              {/* OTP */}
              <div>

                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  OTP Verification
                </label>

                <input
                  className="w-full px-4 py-3 border border-gray-200 rounded-2xl bg-gray-50 focus:outline-none focus:ring-2 focus:ring-orange-400 tracking-[6px] text-center font-semibold"
                  placeholder="Enter OTP"
                />

              </div>

              {/* TIMER */}
              {timer > 0 && (
                <p className="text-red-500 text-sm font-semibold text-center">
                  OTP expires in: {formatTime(timer)}
                </p>
              )}

              {/* PASSWORD */}
              <input
                type="password"
                className="w-full px-4 py-3 border border-gray-200 rounded-2xl bg-gray-50 focus:outline-none focus:ring-2 focus:ring-orange-400"
                placeholder="Password"
              />

              {/* CONFIRM PASSWORD */}
              <input
                type="password"
                className="w-full px-4 py-3 border border-gray-200 rounded-2xl bg-gray-50 focus:outline-none focus:ring-2 focus:ring-orange-400"
                placeholder="Confirm Password"
              />

              {/* BUTTON */}
              <button
                className="w-full bg-[#c95f24] hover:bg-orange-700 transition text-white font-bold py-3 rounded-2xl shadow-lg"
              >
                Create Account
              </button>

            </form>

          </div>
        </div>

      </div>
    </div>
  );
}
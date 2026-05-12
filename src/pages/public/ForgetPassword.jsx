export default function TravioForgotPasswordPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-orange-100 flex items-center justify-center px-6 py-10">

      {/* MAIN CARD */}
      <div className="w-full max-w-5xl bg-white rounded-3xl shadow-2xl overflow-hidden grid lg:grid-cols-2">

        {/* LEFT SIDE */}
        <div className="hidden lg:flex flex-col justify-center bg-[#c95f24] text-white p-14 relative overflow-hidden">

          <div className="absolute top-0 right-0 w-72 h-72 bg-orange-400/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-72 h-72 bg-black/10 rounded-full blur-3xl"></div>

          <div className="relative z-10">

            {/* LOGO */}
            <div className="flex items-center gap-4 mb-10">

              <div className="w-16 h-16 rounded-2xl bg-white flex items-center justify-center text-[#c95f24] text-3xl font-black shadow-lg">
                T
              </div>

              <div>
                <h1 className="text-4xl font-black tracking-wide">
                  TRAVIO
                </h1>

                <p className="text-orange-100 text-sm tracking-wide mt-1">
                  Where Every Journey Begins
                </p>
              </div>
            </div>

            <h2 className="text-5xl font-black leading-tight">
              Reset Your <br />
              Password.
            </h2>

            <p className="mt-6 text-orange-100 text-lg leading-relaxed max-w-md">
              Forgot your password? Don’t worry. Verify your account and create a new secure password.
            </p>

            {/* FEATURES */}
            <div className="mt-10 space-y-5">

              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                  ✓
                </div>

                <p className="text-lg">
                  OTP Verification
                </p>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                  ✓
                </div>

                <p className="text-lg">
                  Secure Password Reset
                </p>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                  ✓
                </div>

                <p className="text-lg">
                  Fast Account Recovery
                </p>
              </div>

            </div>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="p-8 md:p-14 flex flex-col justify-center">

          <div className="max-w-md mx-auto w-full">

            <div className="text-center lg:text-left">
              <h2 className="text-4xl font-black text-gray-900">
                Forgot Password
              </h2>

              <p className="text-gray-500 mt-3">
                Verify your account to reset password.
              </p>
            </div>

            {/* FORM */}
            <form className="mt-10 space-y-5">

              {/* EMAIL / PHONE */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Email Address / Phone Number
                </label>

                <div className="flex gap-3">

                  <input
                    type="text"
                    placeholder="Enter email or phone number"
                    className="flex-1 px-5 py-4 rounded-2xl border border-gray-200 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-orange-400"
                  />

                  <button
                    type="button"
                    className="px-5 rounded-2xl bg-[#c95f24] text-white font-semibold hover:bg-orange-700 transition"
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
                  type="text"
                  placeholder="Enter OTP"
                  className="w-full px-5 py-4 rounded-2xl border border-gray-200 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-orange-400 tracking-[8px] text-center text-lg font-semibold"
                />
              </div>

              {/* NEW PASSWORD */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  New Password
                </label>

                <input
                  type="password"
                  placeholder="Enter new password"
                  className="w-full px-5 py-4 rounded-2xl border border-gray-200 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-orange-400"
                />
              </div>

              {/* CONFIRM PASSWORD */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Confirm Password
                </label>

                <input
                  type="password"
                  placeholder="Confirm new password"
                  className="w-full px-5 py-4 rounded-2xl border border-gray-200 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-orange-400"
                />
              </div>

              {/* RESET BUTTON */}
              <button
                type="submit"
                className="w-full bg-[#c95f24] hover:bg-orange-700 transition text-white font-bold py-4 rounded-2xl shadow-lg hover:scale-[1.02]"
              >
                Reset Password
              </button>

            </form>

            {/* BACK LOGIN */}
            <p className="text-center text-gray-500 mt-8">
              Remember your password?
              <span className="text-[#c95f24] font-semibold cursor-pointer ml-1">
                Login
              </span>
            </p>

          </div>
        </div>
      </div>
    </div>
  );
}

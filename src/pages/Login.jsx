import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    navigate("/dashboard");
  };

  return (
    <div className="relative min-h-screen w-full bg-[#0F1720] overflow-hidden font-sans text-white">
      <div className="absolute bottom-[-25%] right-[-10%] w-[900px] h-[900px] bg-gradient-to-tr from-orange-500/60 via-amber-400/40 to-transparent blur-[180px] rounded-full"></div>
      <div className="absolute bottom-[-15%] left-[30%] w-[800px] h-[800px] bg-[#0CC8A8]/30 blur-[160px] rounded-full"></div>

      <div className="relative z-10 flex min-h-screen items-center justify-between px-20">
        <div className="max-w-xl">
          <div className="flex items-center gap-2 mb-20 cursor-pointer" onClick={() => navigate("/")}>
            <div className="w-5 h-5 bg-[#0CC8A8] rounded-full"></div>
            <span className="text-[24px] font-bold tracking-tighter text-[#0CC8A8]">aps</span>
          </div>
          <h1 className="text-[60px] leading-[1.08] font-semibold tracking-tight mb-8">
            Welcome back to <br />
            <span className="text-[#0CC8A8]">Expert level</span> Security.
          </h1>
          <p className="text-gray-400 text-lg">Enter your credentials to access your dashboard.</p>
        </div>

        <div className="bg-white text-black rounded-[32px] p-12 w-[460px] shadow-[0_40px_100px_rgba(0,0,0,0.5)]">
          <h2 className="text-3xl font-bold text-center mb-2">Log in</h2>
          <p className="text-center text-gray-500 mb-8">
            Don't have an account?{" "}
            <span 
              className="text-[#0CC8A8] font-bold cursor-pointer hover:underline"
              onClick={() => navigate("/")}
            >
              Sign up
            </span>
          </p>

          <form className="space-y-4" onSubmit={handleLogin}>
            <input
              type="email"
              placeholder="Email address*"
              className="w-full h-[56px] px-4 rounded-xl border border-gray-200 text-[15px] focus:outline-none focus:ring-2 focus:ring-[#0CC8A8]/20"
              required
            />
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password*"
                className="w-full h-[56px] px-4 pr-12 rounded-xl border border-gray-200 text-[15px] focus:outline-none focus:ring-2 focus:ring-[#0CC8A8]/20"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>

            <div className="flex justify-end">
              <span className="text-xs text-blue-600 hover:underline cursor-pointer">Forgot password?</span>
            </div>

            <button
              type="submit"
              className="w-full h-[56px] bg-[#0CC8A8] hover:bg-[#0bb396] text-white font-bold rounded-full text-[16px] transition-all"
            >
              Log in
            </button>
          </form>

          <div className="flex gap-4 mt-8">
            <button className="flex-1 h-[52px] bg-black text-white rounded-2xl flex items-center justify-center">
              <svg viewBox="0 0 384 512" width="18" fill="currentColor">
                <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z" />
              </svg>
            </button>
            <button className="flex-1 h-[52px] bg-white border border-gray-200 rounded-2xl flex items-center justify-center">
               <svg width="20" height="20" viewBox="0 0 24 24">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 12-4.53z" fill="#EA4335"/>
              </svg>
            </button>
            <button className="flex-1 h-[52px] bg-[#0668E1] text-white rounded-2xl flex items-center justify-center">
              <svg viewBox="0 0 512 512" width="28" fill="currentColor">
                <path d="M434.7 151.2c-31.5 0-61.9 13.9-85.1 38.9-23.2 25-39 58.7-44.1 94.6-1.7 11.5-2.5 22.8-2.6 33.7-1 10.9-1.9 21.8-3.4 32.5-4.8 34.6-19 66.8-40.3 90.7-21.3 23.9-49.4 37.2-79.3 37.2-31 0-59.9-14.3-81.1-40.1-21.2-25.8-33-61-33-98.8 0-38.3 12.1-73.8 34.1-99.8 21.9-26 51.1-40.2 82.1-40.2 24.3 0 47.1 8.8 65.8 24.1l1.1 1c1.4 1.2 2.8 2.4 4.1 3.7l30-31.7c-2.4-2.3-4.8-4.5-7.3-6.6l-1.1-1C268.3 162.7 232 147 192.5 147c-47.3 0-91.4 21.5-124 60.5C36 246.4 18 299.7 18 354.3c0 54.4 17.5 106.3 49.3 145.9 31.8 39.5 76.2 61.2 125.1 61.2 46.5 0 89.9-20.7 122.2-58.2 32.4-37.5 53.6-88.6 59.8-144 .9-8.4 1.6-17 2.3-25.6.7-8.6 1.6-17.1 2.8-25.5 5.5-38.6 19.3-74.8 40.2-97.4 20.8-22.6 47.9-35.1 76.1-35.1 29.8 0 57.7 13.9 78.4 39.1 20.7 25.2 32.1 59.8 32.1 97.4 0 37.4-11.6 71.9-32.7 97.2-21 25.4-49.4 39.4-80 39.4-24.8 0-47.9-9.1-66.9-25.7l-1.1-1c-1.3-1.1-2.6-2.3-3.9-3.4l-30 31.7c2.3 2 4.6 4.1 7 6.1l1.1 1c28.3 24.4 64 37.7 103.4 37.7 46.8 0 90.6-21.2 123.3-59.8 32.8-38.5 50.8-91.1 50.8-147.9 0-54.1-17.2-105.7-48.4-145.2-31.2-39.6-74.7-61.4-122.6-61.4z"/>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; 
import { Eye, EyeOff, Check } from "lucide-react";

const Signup = () => {
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/dashboard");
  };

  return (
    <div className="relative min-h-screen w-full bg-[#080C10] overflow-x-hidden font-sans text-white">
      
      {/* Background Blobs - Adjusted for mobile */}
      <div 
        className="absolute top-[-10%] left-[-5%] w-[150vw] md:w-[100vw] h-[100vh] opacity-[0.15] blur-[80px] md:blur-[120px] pointer-events-none"
        style={{ background: 'radial-gradient(circle at center, #0CC8A8 0%, transparent 65%)' }}
      ></div>

      <div 
        className="absolute bottom-[-15%] right-[-5%] w-[150vw] md:w-[110vw] h-[100vh] opacity-[0.25] md:opacity-[0.35] blur-[100px] md:blur-[140px] rotate-[-15deg] pointer-events-none"
        style={{ background: 'radial-gradient(circle at center, #FF4D00 0%, #FFB800 25%, transparent 70%)' }}
      ></div>

      {/* Content Container */}
      <div className="relative z-10 flex flex-col lg:flex-row min-h-screen items-center justify-between px-6 md:px-12 lg:px-20 py-12 lg:py-0 gap-12">
        
        {/* Left Side: Copy */}
        <div className="w-full lg:max-w-xl text-center lg:text-left">
          <div className="flex items-center justify-center lg:justify-start gap-2 mb-8 lg:mb-20 cursor-pointer" onClick={() => navigate("/")}>
            <div className="w-5 h-5 bg-[#0CC8A8] rounded-full"></div>
            <span className="text-[24px] font-bold tracking-tighter">aps</span>
          </div>

          <h1 className="text-[32px] md:text-[48px] leading-[1.1] font-semibold tracking-tight mb-8 lg:mb-12">
            Expert level Cybersecurity <br className="hidden md:block" />
            in <span className="text-[#0CC8A8]">hours</span> not weeks.
          </h1>

          <div className="max-w-md mx-auto lg:mx-0">
            <p className="text-[16px] text-gray-100 font-medium mb-4">What’s included</p>
            <ul className="space-y-4 md:space-y-6 text-[15px] md:text-[16px] text-gray-100 leading-relaxed text-left">
              {[
                "Effortlessly spider and map targets to uncover hidden security flaws",
                "Deliver high-quality, validated findings in hours, not weeks.",
                "Generate professional, enterprise-grade security reports automatically."
              ].map((item, index) => (
                <li key={index} className="flex gap-3">
                  <Check className="text-[#0CC8A8] shrink-0" size={20} strokeWidth={3} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-12 lg:mt-20">
            <div className="flex items-center justify-center lg:justify-start gap-2 text-[#00B67A] text-[14px] font-medium mb-2">
              ★ Trustpilot
            </div>
            <p className="text-[14px] md:text-[16px] text-gray-300 font-medium">
              Rated 4.5/5.0 <span className="text-gray-500 font-normal">(100k+ reviews)</span>
            </p>
          </div>
        </div>

        {/* Right Side: Form Card */}
        <div className="w-full max-w-[460px] bg-white text-black rounded-[24px] md:rounded-[32px] p-6 md:p-12 shadow-[0_40px_100px_rgba(0,0,0,0.5)]">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-2 tracking-tight">Sign up</h2>

          <p className="text-center text-[14px] md:text-base text-gray-500 mb-8">
            Already have an account?{" "}
            <span 
              className="text-[#0CC8A8] font-bold cursor-pointer hover:underline"
              onClick={() => navigate("/login")}
            >
              Log in
            </span>
          </p>

          <form className="space-y-4" onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="First name*"
                className="w-full h-[52px] md:h-[56px] px-4 rounded-xl border border-gray-200 text-[15px] focus:outline-none focus:ring-2 focus:ring-[#0CC8A8]/20"
                required
              />
              <input
                type="text"
                placeholder="Last name*"
                className="w-full h-[52px] md:h-[56px] px-4 rounded-xl border border-gray-200 text-[15px] focus:outline-none focus:ring-2 focus:ring-[#0CC8A8]/20"
                required
              />
            </div>

            <input
              type="email"
              placeholder="Email address*"
              className="w-full h-[52px] md:h-[56px] px-4 rounded-xl border border-gray-200 text-[15px] focus:outline-none focus:ring-2 focus:ring-[#0CC8A8]/20"
              required
            />

            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password (8+ characters)*"
                className="w-full h-[52px] md:h-[56px] px-4 pr-12 rounded-xl border border-gray-200 text-[15px] focus:outline-none focus:ring-2 focus:ring-[#0CC8A8]/20"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>

            <div className="flex items-start gap-3 pt-2">
              <input type="checkbox" className="mt-1 accent-[#0CC8A8] h-4 w-4 shrink-0" required />
              <p className="text-[11px] md:text-xs text-gray-500 leading-tight">
                I agree to Aps's{" "}
                <span className="text-blue-600 underline cursor-pointer">Terms & Conditions</span>{" "}
                and acknowledge the{" "}
                <span className="text-blue-600 underline cursor-pointer">Privacy Policy</span>
              </p>
            </div>

            <button
              type="submit"
              className="w-full h-[52px] md:h-[56px] bg-[#0CC8A8] hover:bg-[#0bb396] text-white font-bold rounded-full text-[16px] transition-all shadow-lg shadow-[#0CC8A8]/20"
            >
              Create account
            </button>
          </form>

          {/* Social Logins - Adjusted for mobile */}
          <div className="flex gap-3 md:gap-4 mt-8">
            {[
              { icon: "apple", color: "bg-black" },
              { icon: "google", color: "bg-white border border-gray-200" },
              { icon: "other", color: "bg-[#0668E1]" }
            ].map((social, i) => (
              <button key={i} className={`flex-1 h-[48px] md:h-[52px] ${social.color} rounded-xl md:rounded-2xl flex items-center justify-center hover:opacity-90 transition-opacity`}>
                {social.icon === "apple" && <svg viewBox="0 0 384 512" width="18" fill="white"><path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z" /></svg>}
                {social.icon === "google" && <svg width="20" height="20" viewBox="0 0 24 24"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 12-4.53z" fill="#EA4335"/></svg>}
                {social.icon === "other" && <svg viewBox="0 0 24 24" width="24" fill="white"><path d="M17.5 5c-1.871 0-3.468.995-4.468 2.5a5.132 5.132 0 0 0-1.064 0C10.968 5.995 9.371 5 7.5 5 4.467 5 2 7.467 2 10.5S4.467 16 7.5 16c1.871 0 3.468-.995 4.468-2.5a5.132 5.132 0 0 0 1.064 0c1 1.505 2.597 2.5 4.468 2.5 3.033 0 5.5-2.467 5.5-5.5S20.533 5 17.5 5zm0 9c-1.93 0-3.5-1.57-3.5-3.5S15.57 7 17.5 7s3.5 1.57 3.5 3.5-1.57 3.5-3.5 3.5zm-10 0C5.57 14 4 12.43 4 10.5S5.57 7 7.5 7 11 8.57 11 10.5 9.43 14 7.5 14z" /></svg>}
              </button>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default Signup;
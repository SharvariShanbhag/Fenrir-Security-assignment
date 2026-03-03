import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Eye, EyeOff, ShieldCheck } from "lucide-react";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    navigate("/dashboard");
  };

  return (
    <div className="relative min-h-screen w-full bg-[#0F1720] overflow-x-hidden font-sans text-white">
      
      {/* Background Blobs - Made responsive and contained */}
      <div className="absolute bottom-[-10%] right-[-10%] w-[300px] md:w-[600px] lg:w-[900px] h-[300px] md:h-[600px] lg:h-[900px] bg-gradient-to-tr from-orange-500/40 via-amber-400/20 to-transparent blur-[100px] md:blur-[180px] rounded-full pointer-events-none"></div>
      <div className="absolute bottom-[-5%] left-[10%] w-[250px] md:w-[500px] lg:w-[800px] h-[250px] md:h-[500px] lg:h-[800px] bg-[#0CC8A8]/20 blur-[80px] md:blur-[160px] rounded-full pointer-events-none"></div>

      {/* Main Container */}
      <div className="relative z-10 flex flex-col lg:flex-row min-h-screen items-center justify-between px-6 md:px-12 lg:px-20 py-12 lg:py-0 gap-12">
        
        {/* Left Content */}
        <div className="w-full lg:max-w-xl text-center lg:text-left">
          <div 
            className="flex items-center justify-center lg:justify-start gap-2 mb-12 lg:mb-20 cursor-pointer" 
            onClick={() => navigate("/")}
          >
            <div className="w-5 h-5 bg-[#0CC8A8] rounded-full"></div>
            <span className="text-[24px] font-bold tracking-tighter text-[#0CC8A8]">aps</span>
          </div>
          
          <h1 className="text-[36px] md:text-[50px] lg:text-[60px] leading-[1.1] font-semibold tracking-tight mb-6">
            Welcome back to <br className="hidden md:block" />
            <span className="text-[#0CC8A8]">Expert level</span> Security.
          </h1>
          <p className="text-gray-400 text-base md:text-lg max-w-md mx-auto lg:mx-0">
            Enter your credentials to access your secure dashboard and managed assets.
          </p>
        </div>

        {/* Login Card */}
        <div className="w-full max-w-[460px] bg-white text-black rounded-[24px] md:rounded-[32px] p-8 md:p-12 shadow-[0_40px_100px_rgba(0,0,0,0.5)]">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-2">Log in</h2>
          <p className="text-center text-sm md:text-base text-gray-500 mb-8">
            Don't have an account?{" "}
            <span 
              className="text-[#0CC8A8] font-bold cursor-pointer hover:underline"
              onClick={() => navigate("/")}
            >
              Sign up
            </span>
          </p>

          <form className="space-y-4" onSubmit={handleLogin}>
            <div>
              <input
                type="email"
                placeholder="Email address*"
                className="w-full h-[52px] md:h-[56px] px-4 rounded-xl border border-gray-200 text-[15px] focus:outline-none focus:ring-2 focus:ring-[#0CC8A8]/20 transition-all"
                required
              />
            </div>
            
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password*"
                className="w-full h-[52px] md:h-[56px] px-4 pr-12 rounded-xl border border-gray-200 text-[15px] focus:outline-none focus:ring-2 focus:ring-[#0CC8A8]/20 transition-all"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>

            <div className="flex justify-end">
              <span className="text-xs font-medium text-blue-600 hover:underline cursor-pointer">
                Forgot password?
              </span>
            </div>

            <button
              type="submit"
              className="w-full h-[52px] md:h-[56px] bg-[#0CC8A8] hover:bg-[#0bb396] text-white font-bold rounded-full text-[16px] transition-all shadow-lg shadow-[#0CC8A8]/20 active:scale-[0.98]"
            >
              Log in
            </button>
          </form>

          {/* Social Logins */}
          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center"><span className="w-full border-t border-gray-100"></span></div>
            <div className="relative flex justify-center text-xs uppercase"><span className="bg-white px-2 text-gray-400">Or continue with</span></div>
          </div>

          <div className="flex gap-3 md:gap-4">
            <button className="flex-1 h-[48px] md:h-[52px] bg-black text-white rounded-xl flex items-center justify-center hover:opacity-90 transition-opacity">
              <svg viewBox="0 0 384 512" width="18" fill="currentColor"><path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z" /></svg>
            </button>
            <button className="flex-1 h-[48px] md:h-[52px] bg-white border border-gray-200 rounded-xl flex items-center justify-center hover:bg-gray-50 transition-colors">
               <svg width="20" height="20" viewBox="0 0 24 24">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 12-4.53z" fill="#EA4335"/>
              </svg>
            </button>
            <button className="flex-1 h-[48px] md:h-[52px] bg-[#0668E1] text-white rounded-xl flex items-center justify-center hover:opacity-90 transition-opacity">
              <ShieldCheck size={24} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
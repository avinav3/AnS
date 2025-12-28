import React, { useState } from "react";
import { Eye, EyeOff, Mail, Lock, User } from "lucide-react";
import { Link } from "react-router-dom";
import harrierImage from "../pages/images/Harrier.png";

export default function SignUpPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    rememberMe: true,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSignUp = () => {
    console.log("Sign Up submitted:", formData);
  };

  const handleGoogleSignIn = () => {
    console.log("Google sign in clicked");
  };

  return (
    <div className="min-h-screen bg-gray-200 flex">
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideUp {
          from { 
            opacity: 0;
            transform: translateY(20px);
          }
          to { 
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        @keyframes pulse-glow {
          0%, 100% { opacity: 0.1; }
          50% { opacity: 0.2; }
        }
        .animate-fade-in {
          animation: fadeIn 0.6s ease-out;
        }
        .animate-slide-up {
          animation: slideUp 0.8s ease-out;
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        .animate-pulse-glow {
          animation: pulse-glow 3s ease-in-out infinite;
        }
      `}</style>

      {/* ✅ LEFT SECTION (50%) */}
      <div className="lg:w-1/2 flex flex-col p-8 m-32 bg-gray-200 animate-fade-in">
        <div className="w-900px">
          {/* Navigation Pills */}
          <div className="flex gap-4 mb-8">
            <button className="px-6 py-2 bg-white text-gray-800 rounded-full font-medium shadow-sm transition-all duration-300 hover:scale-105">
              SIGN UP
            </button>
            <Link to="/login">
              <button className="px-6 py-2 text-gray-600 hover:bg-white hover:shadow-sm rounded-full font-medium transition-all duration-300 hover:scale-105">
                LOGIN
              </button>
            </Link>
          </div>

          {/* Form */}
          <div className="max-w-xl animate-slide-up">
            <h2 className="text-4xl font-bold text-gray-800 mb-2">
              Sign Up to your Account
            </h2>
            <p className="text-gray-600 mb-8">
              Welcome to RENTGO! Select method to Sign Up
            </p>

            <div className="space-y-4">
              {/* Full Name */}
              <div className="relative group">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 transition-colors duration-300 group-focus-within:text-amber-500" />
                <input
                  type="text"
                  name="fullName"
                  placeholder="Full Name"
                  value={formData.fullName}
                  onChange={handleChange}
                  className="w-full pl-12 pr-4 py-3 bg-white border border-gray-300 rounded-lg transition-all duration-300 focus:border-amber-500 focus:ring-2 focus:ring-amber-200 focus:outline-none hover:border-gray-400"
                />
              </div>

              {/* Email */}
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 transition-colors duration-300 group-focus-within:text-amber-500" />
                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full pl-12 pr-4 py-3 bg-white border border-gray-300 rounded-lg transition-all duration-300 focus:border-amber-500 focus:ring-2 focus:ring-amber-200 focus:outline-none hover:border-gray-400"
                />
              </div>

              {/* Password */}
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 transition-colors duration-300 group-focus-within:text-amber-500" />
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Password"
                  value={formData.password}
                  onChange={handleChange}
                  className="w-full pl-12 pr-12 py-3 bg-white border border-gray-300 rounded-lg transition-all duration-300 focus:border-amber-500 focus:ring-2 focus:ring-amber-200 focus:outline-none hover:border-gray-400"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors duration-300"
                >
                  {showPassword ? <EyeOff /> : <Eye />}
                </button>
              </div>

              {/* Remember + Forgot */}
              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 cursor-pointer group">
                  <input
                    type="checkbox"
                    name="rememberMe"
                    checked={formData.rememberMe}
                    onChange={handleChange}
                    className="w-4 h-4 accent-amber-500 cursor-pointer"
                  />
                  <span className="text-sm group-hover:text-gray-700 transition-colors">
                    Remember me
                  </span>
                </label>

                <Link
                  to="/forgotpassword"
                  className="text-sm text-gray-700 hover:text-amber-600 underline transition-colors duration-300"
                >
                  Forget Password?
                </Link>
              </div>

              {/* Sign Up Button */}
              <button
                onClick={handleSignUp}
                className="w-full py-3 bg-amber-500 hover:bg-amber-600 text-white rounded-lg transition-all duration-300 hover:shadow-lg hover:scale-[1.02] active:scale-[0.98] font-medium"
              >
                Sign Up
              </button>

              {/* Divider */}
              <div className="flex items-center gap-4 my-6">
                <div className="flex-1 h-px bg-gray-300"></div>
                <span className="text-sm text-gray-500">
                  or continue with email
                </span>
                <div className="flex-1 h-px bg-gray-300"></div>
              </div>

              {/* Google */}
              <button
                onClick={handleGoogleSignIn}
                className="w-full py-3 bg-white border border-gray-300 rounded-lg transition-all duration-300 hover:border-gray-400 hover:shadow-md hover:scale-[1.01] active:scale-[0.99] font-medium"
              >
                Google
              </button>

              {/* Login Link */}
              <p className="text-center text-sm text-gray-600 mt-6">
                Already have an account?{" "}
                <Link
                  to="/login"
                  className="text-amber-600 hover:text-amber-700 font-semibold underline transition-colors duration-300"
                >
                  Login
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ✅✅ RIGHT IMAGE SECTION - NOW MATCHES LOGIN PAGE */}
      <div className="hidden lg:flex items-center justify-center p-8 mx-4 animate-fade-in">
        <div className="relative flex items-center justify-center">
          {/* ✅ Animated Glow Effect */}
          <div className="absolute inset-0 bg-amber-500 blur-3xl rounded-full animate-pulse-glow"></div>

          {/* ✅ Floating Car Image */}
          <img
            src={harrierImage}
            alt="Tata Harrier"
            className="relative w-[900px] object-contain animate-float"
          />
        </div>
      </div>
    </div>
  );
}

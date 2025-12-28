import React, { useEffect, useState } from "react";
import {
  Eye,
  EyeOff,
  Lock,
  KeyRound,
  ShieldCheck,
  AlertCircle,
  ArrowLeft,
  Car,
} from "lucide-react";

function ChangePassword() {
  const [mydata, setData] = useState({
    password: "",
    npassword: "",
    cpassword: "",
  });
  const [id, setId] = useState("");
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState({
    old: false,
    new: false,
    confirm: false,
  });
  const [passwordStrength, setPasswordStrength] = useState(0);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    // Simulating localStorage for demo
    setId("USER123");
  }, []);

  useEffect(() => {
    // Calculate password strength
    const password = mydata.npassword;
    let strength = 0;
    if (password.length >= 8) strength += 25;
    if (password.length >= 12) strength += 25;
    if (/[a-z]/.test(password) && /[A-Z]/.test(password)) strength += 25;
    if (/[0-9]/.test(password)) strength += 12.5;
    if (/[^a-zA-Z0-9]/.test(password)) strength += 12.5;
    setPasswordStrength(strength);
  }, [mydata.npassword]);

  const onChange = (event) => {
    const { name, value } = event.target;
    setData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const togglePasswordVisibility = (field) => {
    setShowPassword((prev) => ({ ...prev, [field]: !prev[field] }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!mydata.password) {
      newErrors.password = "Old password is required";
    }

    if (!mydata.npassword) {
      newErrors.npassword = "New password is required";
    } else if (mydata.npassword.length < 8) {
      newErrors.npassword = "Password must be at least 8 characters";
    }

    if (!mydata.cpassword) {
      newErrors.cpassword = "Please confirm your password";
    } else if (mydata.npassword !== mydata.cpassword) {
      newErrors.cpassword = "Passwords do not match";
    }

    if (mydata.password === mydata.npassword && mydata.password) {
      newErrors.npassword = "New password must be different from old password";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleKeyPress = (event) => {
    if (event.key === "Enter") {
      submitValue();
    }
  };

  const handleBackToProfile = () => {
    // In real app: window.location = '/profile';
    alert("Redirecting to profile page...");
  };

  const submitValue = async () => {
    if (!validateForm()) {
      return;
    }

    setLoading(true);

    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      setData({ password: "", npassword: "", cpassword: "" });

      setTimeout(() => {
        // In real app: window.location = '/Dashboard';
        alert("Password changed successfully! Redirecting to dashboard...");
      }, 2000);
    }, 1500);

    /* Real API call (replace simulation above):
        const data = {
            id: id,
            opass: mydata.password,
            npass: mydata.npassword,
            cpass: mydata.cpassword
        };

        try {
            const response = await axios.post(`${API_BASE_URL}/change-password`, data);
            if (response.data.flag === "1") {
                setSuccess(true);
                setData({ password: '', npassword: '', cpassword: '' });
                setTimeout(() => {
                    window.location = '/Dashboard';
                }, 2000);
            } else {
                alert(response.data.message);
            }
        } catch (error) {
            console.error('Error:', error);
            alert('An error occurred. Please try again.');
        } finally {
            setLoading(false);
        }
        */
  };

  const getStrengthColor = () => {
    if (passwordStrength < 40) return "bg-red-500";
    if (passwordStrength < 70) return "bg-amber-500";
    return "bg-green-500";
  };

  const getStrengthText = () => {
    if (passwordStrength < 40) return "Weak";
    if (passwordStrength < 70) return "Medium";
    return "Strong";
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F5E6D3] px-4 py-12 relative overflow-hidden">
      {/* Decorative tire marks */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-5">
        <div className="absolute top-20 left-10 text-9xl transform -rotate-12">
          🏁
        </div>
        <div className="absolute bottom-20 right-10 text-9xl transform rotate-12">
          🏁
        </div>
      </div>

      {/* Animated car icon */}
      <div className="absolute top-8 right-8">
        <div className="relative animate-bounce">
          <Car className="w-12 h-12 text-[#FDB813] drop-shadow-lg" />
          <div className="absolute inset-0 bg-gradient-to-br from-[#FDB813] to-[#D4A023] opacity-50 blur-xl animate-pulse"></div>
        </div>
      </div>

      <div className="w-full max-w-md relative z-10">
        {/* Main card */}
        <div className="bg-white rounded-3xl shadow-2xl border-4 border-black overflow-hidden transform transition-all duration-500 hover:scale-[1.02]">
          {/* Header section with RENTGO theme */}
          <div className="bg-gradient-to-r from-[#FDB813] to-[#D4A023] p-8 text-center border-b-4 border-black relative overflow-hidden">
            {/* Decorative stripes */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute w-full h-2 bg-black top-4 transform -skew-y-2"></div>
              <div className="absolute w-full h-2 bg-black bottom-4 transform skew-y-2"></div>
            </div>

            <div className="relative z-10">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-black rounded-full mb-4 shadow-xl animate-bounce">
                <ShieldCheck className="w-10 h-10 text-[#FDB813]" />
              </div>
              <h1
                className="text-4xl font-black text-black mb-2 tracking-tight uppercase"
                style={{ fontFamily: "Impact, sans-serif" }}
              >
                Change Password
              </h1>
              <p className="text-black/80 text-sm font-bold uppercase tracking-widest">
                Secure. Safe. Go!
              </p>
            </div>
          </div>

          {/* Form section */}
          <div className="p-8 space-y-6">
            {/* Old Password */}
            <div className="space-y-2 transform transition-all duration-300">
              <label className="text-gray-800 text-sm font-bold flex items-center gap-2 uppercase tracking-wide">
                <div className="w-6 h-6 rounded-full bg-gradient-to-br from-[#FDB813] to-[#D4A023] flex items-center justify-center">
                  <Lock className="w-3.5 h-3.5 text-black" />
                </div>
                Current Password
              </label>
              <div className="relative group">
                <input
                  type={showPassword.old ? "text" : "password"}
                  name="password"
                  placeholder="Enter your current password"
                  onChange={onChange}
                  onKeyPress={handleKeyPress}
                  value={mydata.password}
                  className={`w-full px-4 py-3 bg-gradient-to-r from-[#FFF8E7] to-[#FFF4D9] border-3 ${
                    errors.password ? "border-red-500" : "border-[#D4A023]"
                  } rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:border-[#FDB813] focus:shadow-lg focus:shadow-[#FDB813]/20 transition-all duration-300 pr-12 font-medium`}
                />
                <button
                  type="button"
                  onClick={() => togglePasswordVisibility("old")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#D4A023] hover:text-[#FDB813] transition-colors"
                >
                  {showPassword.old ? (
                    <EyeOff className="w-5 h-5" />
                  ) : (
                    <Eye className="w-5 h-5" />
                  )}
                </button>
              </div>
              {errors.password && (
                <div className="flex items-center gap-2 text-red-600 text-sm animate-shake font-semibold">
                  <AlertCircle className="w-4 h-4" />
                  {errors.password}
                </div>
              )}
            </div>

            {/* New Password */}
            <div className="space-y-2">
              <label className="text-gray-800 text-sm font-bold flex items-center gap-2 uppercase tracking-wide">
                <div className="w-6 h-6 rounded-full bg-gradient-to-br from-[#FDB813] to-[#D4A023] flex items-center justify-center">
                  <KeyRound className="w-3.5 h-3.5 text-black" />
                </div>
                New Password
              </label>
              <div className="relative">
                <input
                  type={showPassword.new ? "text" : "password"}
                  name="npassword"
                  placeholder="Enter your new password"
                  onChange={onChange}
                  onKeyPress={handleKeyPress}
                  value={mydata.npassword}
                  className={`w-full px-4 py-3 bg-gradient-to-r from-[#FFF8E7] to-[#FFF4D9] border-3 ${
                    errors.npassword ? "border-red-500" : "border-[#D4A023]"
                  } rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:border-[#FDB813] focus:shadow-lg focus:shadow-[#FDB813]/20 transition-all duration-300 pr-12 font-medium`}
                />
                <button
                  type="button"
                  onClick={() => togglePasswordVisibility("new")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#D4A023] hover:text-[#FDB813] transition-colors"
                >
                  {showPassword.new ? (
                    <EyeOff className="w-5 h-5" />
                  ) : (
                    <Eye className="w-5 h-5" />
                  )}
                </button>
              </div>

              {/* Password strength indicator */}
              {mydata.npassword && (
                <div className="space-y-2 animate-fadeIn">
                  <div className="flex justify-between items-center text-xs text-gray-700 font-bold">
                    <span className="uppercase tracking-wide">Strength</span>
                    <span className="uppercase">{getStrengthText()}</span>
                  </div>
                  <div className="h-3 bg-gray-200 rounded-full overflow-hidden border-2 border-gray-300">
                    <div
                      className={`h-full ${getStrengthColor()} transition-all duration-500 rounded-full`}
                      style={{ width: `${passwordStrength}%` }}
                    ></div>
                  </div>
                </div>
              )}

              {errors.npassword && (
                <div className="flex items-center gap-2 text-red-600 text-sm animate-shake font-semibold">
                  <AlertCircle className="w-4 h-4" />
                  {errors.npassword}
                </div>
              )}
            </div>

            {/* Confirm Password */}
            <div className="space-y-2">
              <label className="text-gray-800 text-sm font-bold flex items-center gap-2 uppercase tracking-wide">
                <div className="w-6 h-6 rounded-full bg-gradient-to-br from-[#FDB813] to-[#D4A023] flex items-center justify-center">
                  <ShieldCheck className="w-3.5 h-3.5 text-black" />
                </div>
                Confirm Password
              </label>
              <div className="relative">
                <input
                  type={showPassword.confirm ? "text" : "password"}
                  name="cpassword"
                  placeholder="Confirm your new password"
                  onChange={onChange}
                  onKeyPress={handleKeyPress}
                  value={mydata.cpassword}
                  className={`w-full px-4 py-3 bg-gradient-to-r from-[#FFF8E7] to-[#FFF4D9] border-3 ${
                    errors.cpassword ? "border-red-500" : "border-[#D4A023]"
                  } rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:border-[#FDB813] focus:shadow-lg focus:shadow-[#FDB813]/20 transition-all duration-300 pr-12 font-medium`}
                />
                <button
                  type="button"
                  onClick={() => togglePasswordVisibility("confirm")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#D4A023] hover:text-[#FDB813] transition-colors"
                >
                  {showPassword.confirm ? (
                    <EyeOff className="w-5 h-5" />
                  ) : (
                    <Eye className="w-5 h-5" />
                  )}
                </button>
              </div>
              {errors.cpassword && (
                <div className="flex items-center gap-2 text-red-600 text-sm animate-shake font-semibold">
                  <AlertCircle className="w-4 h-4" />
                  {errors.cpassword}
                </div>
              )}
            </div>

            {/* Success message */}
            {success && (
              <div className="bg-green-100 border-3 border-green-500 rounded-xl p-4 text-center animate-fadeIn">
                <ShieldCheck className="w-8 h-8 mx-auto mb-2 text-green-600 animate-bounce" />
                <p className="font-black text-green-800 uppercase">
                  Password Changed!
                </p>
                <p className="text-sm text-green-700 font-semibold">
                  Ready to ride!
                </p>
              </div>
            )}

            {/* Submit button */}
            <button
              onClick={submitValue}
              disabled={loading || success}
              className="w-full bg-gradient-to-r from-[#FDB813] to-[#D4A023] text-black py-4 rounded-xl font-black text-lg uppercase tracking-wide hover:from-[#D4A023] hover:to-[#FDB813] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl transform hover:-translate-y-1 active:translate-y-0 relative overflow-hidden border-3 border-black"
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                {loading ? (
                  <>
                    <div className="w-5 h-5 border-3 border-black/30 border-t-black rounded-full animate-spin"></div>
                    Changing...
                  </>
                ) : success ? (
                  <>
                    <ShieldCheck className="w-5 h-5" />
                    Success!
                  </>
                ) : (
                  <>
                    <Lock className="w-5 h-5" />
                    Change Password
                  </>
                )}
              </span>
            </button>

            {/* Password tips */}
            <div className="bg-gray-100 rounded-xl p-4 space-y-2 border-2 border-gray-300">
              <p className="text-gray-900 text-sm font-black mb-2 uppercase tracking-wide">
                Requirements:
              </p>
              <div className="space-y-1 text-gray-700 text-xs font-semibold">
                <div className="flex items-center gap-2">
                  <div
                    className={`w-2 h-2 rounded-full ${
                      mydata.npassword.length >= 8
                        ? "bg-green-500"
                        : "bg-gray-400"
                    } border border-gray-600`}
                  ></div>
                  <span>At least 8 characters</span>
                </div>
                <div className="flex items-center gap-2">
                  <div
                    className={`w-2 h-2 rounded-full ${
                      /[A-Z]/.test(mydata.npassword) &&
                      /[a-z]/.test(mydata.npassword)
                        ? "bg-green-500"
                        : "bg-gray-400"
                    } border border-gray-600`}
                  ></div>
                  <span>Mix of uppercase and lowercase</span>
                </div>
                <div className="flex items-center gap-2">
                  <div
                    className={`w-2 h-2 rounded-full ${
                      /[0-9]/.test(mydata.npassword)
                        ? "bg-green-500"
                        : "bg-gray-400"
                    } border border-gray-600`}
                  ></div>
                  <span>Include numbers</span>
                </div>
                <div className="flex items-center gap-2">
                  <div
                    className={`w-2 h-2 rounded-full ${
                      /[^a-zA-Z0-9]/.test(mydata.npassword)
                        ? "bg-green-500"
                        : "bg-gray-400"
                    } border border-gray-600`}
                  ></div>
                  <span>Include special characters</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* RENTGO tagline */}
        <div className="text-center mt-6">
          <p className="text-gray-700 font-black text-lg uppercase tracking-widest">
            RENT. RIDE. GO!
          </p>
        </div>
      </div>

      <style>{`
                @keyframes shake {
                    0%, 100% { transform: translateX(0); }
                    25% { transform: translateX(-5px); }
                    75% { transform: translateX(5px); }
                }
                
                @keyframes fadeIn {
                    from { opacity: 0; transform: translateY(-10px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                
                .animate-shake {
                    animation: shake 0.3s ease-in-out;
                }
                
                .animate-fadeIn {
                    animation: fadeIn 0.4s ease-out;
                }
                
                .border-3 {
                    border-width: 3px;
                }
            `}</style>
    </div>
  );
}

export default ChangePassword;

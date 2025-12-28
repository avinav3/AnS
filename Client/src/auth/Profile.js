import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API_BASE_URL from "./apiConfig";
import rentgoLogo from "../main/Banner_images/RENTGO.png";

function Profile() {
  const [mydata, setData] = useState({
    name: "",
    email: "",
    mobile: "",
    createdAt: "",
    lastLogin: "",
  });
  const [id, setId] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    const storedId = localStorage.getItem("id");
    if (storedId) {
      setId(storedId);

      axios
        .get(`${API_BASE_URL}/get-profile`, {
          params: { id: storedId },
        })
        .then((response) => {
          const userData = response.data;
          console.log("Fetched user data:", userData);
          if (userData) {
            setData({
              name: userData.name || "",
              email: userData.email || "",
              mobile: userData.mobile || "",
              createdAt: userData.createdAt || "",
              lastLogin: userData.lastLogin || "",
            });
          }
          setIsLoading(false);
        })
        .catch((error) => {
          console.error("Error fetching profile data", error);
          setIsLoading(false);
        });
    } else {
      setIsLoading(false);
    }
  }, []);

  const formatDate = (dateString) => {
    if (!dateString) return "";
    const date = new Date(dateString);
    return date.toLocaleString();
  };

  const onChange = (event) => {
    setData((prevData) => ({
      ...prevData,
      [event.target.name]: event.target.value,
    }));
  };

  const submitValue = (event) => {
    event.preventDefault();
    setIsSaving(true);

    const data = {
      id: id,
      name: mydata.name,
      email: mydata.email,
      mobile: mydata.mobile,
    };

    axios
      .post(`${API_BASE_URL}/update-profile`, data)
      .then((response) => {
        console.log(response);
        setIsSaving(false);
        if (response.data.flag === "1") {
          localStorage.setItem("name", mydata.name);
          setShowSuccess(true);
          setIsEditing(false);
          setTimeout(() => {
            setShowSuccess(false);
            window.location = "/Dashboard";
          }, 2000);
        } else {
          alert(response.data.message);
        }
      })
      .catch((error) => {
        console.error("There was an error!", error);
        setIsSaving(false);
        alert("Failed to update profile. Please try again.");
      });
  };

  const handleCancel = () => {
    setIsEditing(false);
    // optionally refetch here if you want to reset the form
  };

  const handleChangePassword = () => {
    navigate("/ChangePassword");
  };

  const handleDeleteAccount = async () => {
    if (!id) {
      alert("User ID not found. Please log in again.");
      return;
    }

    const confirmed = window.confirm(
      "Are you sure you want to delete your account? This action cannot be undone."
    );

    if (!confirmed) return;

    try {
      // 🔧 Change '/delete-account' to your actual backend route if needed
      const response = await axios.delete(`${API_BASE_URL}/delete-account`, {
        data: { id },
      });

      if (response.data?.success || response.data?.flag === "1") {
        alert("Your account has been deleted successfully.");
        localStorage.clear();
        navigate("/"); // redirect to home or login
      } else {
        alert(response.data?.message || "Failed to delete account.");
      }
    } catch (error) {
      console.error("Error deleting account:", error);
      alert("There was an error deleting your account. Please try again.");
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-amber-500"></div>
          <p className="mt-4 text-gray-700 font-semibold text-lg">
            Loading your profile...
          </p>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50 py-8 px-4 sm:px-6 lg:px-8">
        {/* Success Notification */}
        {showSuccess && (
          <div className="fixed top-6 right-6 z-50 animate-slide-in">
            <div className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-6 py-4 rounded-xl shadow-2xl flex items-center space-x-3">
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M5 13l4 4L19 7"
                ></path>
              </svg>
              <span className="font-semibold">
                Profile updated successfully!
              </span>
            </div>
          </div>
        )}

        <div className="max-w-5xl mx-auto">
          {/* Header with REAL RENTGO Logo */}
          <div className="text-center mb-8">
            <div className="inline-block bg-white rounded-2xl shadow-xl p-6 mb-4 transform hover:scale-105 transition-all duration-300">
              <img
                src={rentgoLogo}
                alt="RENTGO Logo"
                className="w-40 h-auto mx-auto object-contain"
              />
              <h1
                className="text-4xl font-black text-gray-900 mt-4"
                style={{ letterSpacing: "0.1em" }}
              >
                RENTGO
              </h1>
              <p className="text-gray-600 font-semibold tracking-widest mt-2">
                RENT . RIDE . GO!
              </p>
            </div>
          </div>

          {/* Profile Card */}
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border-4 border-amber-400">
            {/* Header Banner */}
            <div className="bg-gradient-to-r from-amber-400 via-orange-400 to-yellow-400 h-40 relative">
              <div className="absolute inset-0 opacity-20">
                <svg
                  className="w-full h-full"
                  viewBox="0 0 100 100"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M0,50 Q25,40 50,50 T100,50 L100,100 L0,100 Z"
                    fill="#000"
                  />
                </svg>
              </div>
              <div className="absolute -bottom-20 left-1/2 transform -translate-x-1/2">
                <div className="w-40 h-40 rounded-full bg-white p-3 shadow-2xl border-4 border-amber-400">
                  <div className="w-full h-full rounded-full bg-gradient-to-br from-amber-400 via-orange-500 to-yellow-500 flex items-center justify-center text-white text-6xl font-black shadow-inner">
                    {mydata.name ? mydata.name.charAt(0).toUpperCase() : "U"}
                  </div>
                </div>
              </div>
            </div>

            {/* Profile Content */}
            <div className="pt-24 pb-8 px-8">
              <div className="text-center mb-8">
                <h2 className="text-4xl font-black text-gray-900 mb-2">
                  {mydata.name || "User"}
                </h2>
                <p className="text-gray-600 font-medium flex items-center justify-center">
                  <svg
                    className="w-5 h-5 mr-2 text-amber-500"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    ></path>
                  </svg>
                  {mydata.email}
                </p>
                {!isEditing && (
                  <button
                    onClick={() => setIsEditing(true)}
                    className="mt-6 inline-flex items-center space-x-2 px-8 py-3 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-full hover:from-amber-600 hover:to-orange-600 transition-all duration-300 transform hover:scale-110 shadow-lg font-bold text-lg"
                  >
                    <svg
                      className="w-6 h-6"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                      ></path>
                    </svg>
                    <span>EDIT PROFILE</span>
                  </button>
                )}
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl shadow-lg p-6 border-2 border-blue-200 transform transition-all duration-300 hover:scale-105 hover:shadow-xl">
                  <div className="flex items-center space-x-4">
                    <div className="bg-blue-500 rounded-full p-4 shadow-lg">
                      <svg
                        className="w-8 h-8 text-white"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                        ></path>
                      </svg>
                    </div>
                    <div>
                      <p className="text-gray-600 text-sm font-bold uppercase">
                        Member Since
                      </p>
                      <p className="text-gray-900 font-black text-lg">
                        {mydata.createdAt
                          ? new Date(mydata.createdAt).toLocaleDateString()
                          : "N/A"}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl shadow-lg p-6 border-2 border-green-200 transform transition-all duration-300 hover:scale-105 hover:shadow-xl">
                  <div className="flex items-center space-x-4">
                    <div className="bg-green-500 rounded-full p-4 shadow-lg">
                      <svg
                        className="w-8 h-8 text-white"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                        ></path>
                      </svg>
                    </div>
                    <div>
                      <p className="text-gray-600 text-sm font-bold uppercase">
                        Last Login
                      </p>
                      <p className="text-gray-900 font-black text-lg">
                        {mydata.lastLogin
                          ? new Date(mydata.lastLogin).toLocaleDateString()
                          : "N/A"}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl shadow-lg p-6 border-2 border-purple-200 transform transition-all duration-300 hover:scale-105 hover:shadow-xl">
                  <div className="flex items-center space-x-4">
                    <div className="bg-purple-500 rounded-full p-4 shadow-lg">
                      <svg
                        className="w-8 h-8 text-white"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                        ></path>
                      </svg>
                    </div>
                    <div>
                      <p className="text-gray-600 text-sm font-bold uppercase">
                        Status
                      </p>
                      <p className="text-green-600 font-black text-lg">
                        ACTIVE
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Profile Form */}
              <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-8 border-2 border-gray-200">
                <div className="flex items-center space-x-3 mb-6">
                  <div className="w-1 h-8 bg-gradient-to-b from-amber-500 to-orange-500 rounded-full"></div>
                  <h3 className="text-2xl font-black text-gray-900">
                    PROFILE DETAILS
                  </h3>
                </div>

                <form onSubmit={submitValue} className="space-y-6">
                  {/* ID Field */}
                  <div className="group">
                    <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wide">
                      User ID
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <svg
                          className="w-5 h-5 text-gray-400"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0a2 2 0 104 0m-5 8a2 2 0 100-4 2 2 0 000 4zm0 0c1.306 0 2.417.835 2.83 2M9 14a3.001 3.001 0 00-2.83 2M15 11h3m-3 4h2"
                          ></path>
                        </svg>
                      </div>
                      <input
                        type="text"
                        name="id"
                        value={id}
                        disabled
                        className="w-full pl-12 pr-4 py-4 border-2 border-gray-300 rounded-xl bg-gray-100 text-gray-600 cursor-not-allowed font-semibold"
                      />
                    </div>
                  </div>

                  {/* Name Field */}
                  <div className="group">
                    <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wide">
                      Full Name
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <svg
                          className={`w-5 h-5 transition-colors ${
                            isEditing ? "text-amber-500" : "text-gray-400"
                          }`}
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                          ></path>
                        </svg>
                      </div>
                      <input
                        type="text"
                        name="name"
                        placeholder="Enter your full name"
                        onChange={onChange}
                        value={mydata.name}
                        disabled={!isEditing}
                        className={`w-full pl-12 pr-4 py-4 border-2 rounded-xl font-semibold transition-all duration-300 ${
                          isEditing
                            ? "border-amber-400 focus:outline-none focus:ring-4 focus:ring-amber-200 focus:border-amber-500 bg-white"
                            : "border-gray-300 bg-gray-50 cursor-not-allowed"
                        }`}
                      />
                    </div>
                  </div>

                  {/* Email Field */}
                  <div className="group">
                    <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wide">
                      Email Address
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <svg
                          className={`w-5 h-5 transition-colors ${
                            isEditing ? "text-amber-500" : "text-gray-400"
                          }`}
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                          ></path>
                        </svg>
                      </div>
                      <input
                        type="text"
                        name="email"
                        placeholder="Enter your email address"
                        onChange={onChange}
                        value={mydata.email}
                        disabled={!isEditing}
                        className={`w-full pl-12 pr-4 py-4 border-2 rounded-xl font-semibold transition-all duration-300 ${
                          isEditing
                            ? "border-amber-400 focus:outline-none focus:ring-4 focus:ring-amber-200 focus:border-amber-500 bg-white"
                            : "border-gray-300 bg-gray-50 cursor-not-allowed"
                        }`}
                      />
                    </div>
                  </div>

                  {/* Mobile Field */}
                  <div className="group">
                    <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wide">
                      Mobile Number
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <svg
                          className={`w-5 h-5 transition-colors ${
                            isEditing ? "text-amber-500" : "text-gray-400"
                          }`}
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                          ></path>
                        </svg>
                      </div>
                      <input
                        type="number"
                        name="mobile"
                        placeholder="Enter your mobile number"
                        onChange={onChange}
                        value={mydata.mobile}
                        disabled={!isEditing}
                        className={`w-full pl-12 pr-4 py-4 border-2 rounded-xl font-semibold transition-all duration-300 ${
                          isEditing
                            ? "border-amber-400 focus:outline-none focus:ring-4 focus:ring-amber-200 focus:border-amber-500 bg-white"
                            : "border-gray-300 bg-gray-50 cursor-not-allowed"
                        }`}
                      />
                    </div>
                  </div>

                  {/* Action Buttons */}
                  {isEditing && (
                    <div className="flex space-x-4 pt-4">
                      <button
                        type="submit"
                        disabled={isSaving}
                        className="flex-1 bg-gradient-to-r from-amber-500 to-orange-500 text-white py-4 rounded-xl hover:from-amber-600 hover:to-orange-600 transition-all duration-300 transform hover:scale-105 shadow-lg font-black text-lg uppercase tracking-wide flex items-center justify-center space-x-3 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {isSaving ? (
                          <>
                            <div className="animate-spin rounded-full h-6 w-6 border-t-3 border-b-3 border-white"></div>
                            <span>SAVING...</span>
                          </>
                        ) : (
                          <>
                            <svg
                              className="w-6 h-6"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="3"
                                d="M5 13l4 4L19 7"
                              ></path>
                            </svg>
                            <span>SAVE CHANGES</span>
                          </>
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={handleCancel}
                        className="flex-1 bg-gray-300 text-gray-800 py-4 rounded-xl hover:bg-gray-400 transition-all duration-300 transform hover:scale-105 font-black text-lg uppercase tracking-wide flex items-center justify-center space-x-3"
                      >
                        <svg
                          className="w-6 h-6"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="3"
                            d="M6 18L18 6M6 6l12 12"
                          ></path>
                        </svg>
                        <span>CANCEL</span>
                      </button>
                    </div>
                  )}
                </form>
              </div>

              {/* Additional Actions */}
              {!isEditing && (
                <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <button
                    onClick={handleChangePassword}
                    className="flex items-center justify-center space-x-3 px-6 py-4 border-3 border-amber-400 rounded-xl hover:bg-amber-50 transition-all duration-300 transform hover:scale-105 shadow-md group"
                  >
                    <svg
                      className="w-6 h-6 text-amber-600"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z"
                      ></path>
                    </svg>
                    <span className="font-black text-gray-700 text-lg uppercase">
                      Change Password
                    </span>
                  </button>

                  <button
                    onClick={handleDeleteAccount}
                    className="flex items-center justify-center space-x-3 px-6 py-4 border-3 border-red-400 rounded-xl hover:bg-red-50 transition-all duration-300 transform hover:scale-105 shadow-md group"
                  >
                    <svg
                      className="w-6 h-6 text-red-600"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                      ></path>
                    </svg>
                    <span className="font-black text-gray-700 text-lg uppercase">
                      Delete Account
                    </span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        <style>{`
          @keyframes slide-in {
            from {
              transform: translateX(100%);
              opacity: 0;
            }
            to {
              transform: translateX(0);
              opacity: 1;
            }
          }
          .animate-slide-in {
            animation: slide-in 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55);
          }
        `}</style>
      </div>
    </>
  );
}

export default Profile;

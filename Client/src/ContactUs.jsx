import React, { useState } from "react";
import {
  Car,
  Mail,
  User,
  MessageSquare,
  Phone,
  MapPin,
  Clock,
  Send,
} from "lucide-react";

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [formErrors, setFormErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [validFields, setValidFields] = useState({
    name: false,
    email: false,
    subject: false,
    message: false,
  });

  const validateField = (name, value) => {
    let isValid = true;
    switch (name) {
      case "name":
        isValid = value.trim().length >= 2;
        break;
      case "email":
        isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
        break;
      case "subject":
        isValid = value.trim().length >= 3;
        break;
      case "message":
        isValid = value.trim().length >= 10;
        break;
      default:
        break;
    }
    return isValid;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });

    const isValid = validateField(name, value);
    setValidFields({ ...validFields, [name]: isValid });

    if (formErrors[name]) {
      setFormErrors({ ...formErrors, [name]: "" });
    }
  };

  const validateForm = () => {
    const errors = {};
    if (!validateField("name", formData.name)) {
      errors.name = "Please enter a valid name (at least 2 characters)";
    }
    if (!validateField("email", formData.email)) {
      errors.email = "Please enter a valid email address";
    }
    if (!validateField("subject", formData.subject)) {
      errors.subject = "Please enter a subject (at least 3 characters)";
    }
    if (!validateField("message", formData.message)) {
      errors.message = "Please enter a message (at least 10 characters)";
    }
    return errors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setIsSubmitting(true);

    // Replace this simulation with your actual emailjs code
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500));

      /* 
      // Uncomment and use your actual emailjs configuration:
      const response = await emailjs.send(
        "service_lgw35k6",
        "template_5og35je",
        formData,
        "ONjVU4JX02FTox56b"
      );
      console.log("SUCCESS!", response.status, response.text);
      */

      // Success
      setSubmitSuccess(true);
      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
      setValidFields({
        name: false,
        email: false,
        subject: false,
        message: false,
      });

      setTimeout(() => setSubmitSuccess(false), 5000);
    } catch (error) {
      console.error("Error:", error);
      setFormErrors({ submit: "Something went wrong. Please try again." });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 via-white to-amber-50 py-12 px-4">
      <div className="container mx-auto max-w-7xl">
        {/* Header Section */}
        <div className="text-center mb-12">
          <div className="inline-block p-4 bg-gradient-to-r from-amber-400 to-yellow-400 rounded-full mb-6">
            <Car className="w-12 h-12 text-white" />
          </div>
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            Get In Touch
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Have questions about our services? We're here to help you with all
            your automotive needs.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Contact Info Cards */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white rounded-2xl shadow-xl p-6 border-2 border-yellow-100 hover:shadow-2xl transition-all duration-300">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                Contact Information
              </h3>

              <div className="space-y-4">
                <div className="flex items-start space-x-4 p-4 bg-amber-50 rounded-xl hover:bg-amber-100 transition-colors">
                  <div className="p-2 bg-amber-500 rounded-lg">
                    <Phone className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Phone</p>
                    <p className="text-gray-600">+977 9861293369</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4 p-4 bg-yellow-50 rounded-xl hover:bg-yellow-100 transition-colors">
                  <div className="p-2 bg-yellow-500 rounded-lg">
                    <Mail className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Email</p>
                    <p className="text-gray-600">Riya@gmail.com</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4 p-4 bg-amber-50 rounded-xl hover:bg-amber-100 transition-colors">
                  <div className="p-2 bg-amber-500 rounded-lg">
                    <MapPin className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Address</p>
                    <p className="text-gray-600">Kathmandu, Nepal</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4 p-4 bg-yellow-50 rounded-xl hover:bg-yellow-100 transition-colors">
                  <div className="p-2 bg-yellow-500 rounded-lg">
                    <Clock className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">
                      Business Hours
                    </p>
                    <p className="text-gray-600">Mon-Fri: 9AM - 6PM</p>
                    <p className="text-gray-600">Sat-Sun: 10AM - 4PM</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-amber-500 to-yellow-500 rounded-2xl shadow-xl p-6 text-white">
              <h4 className="text-xl font-bold mb-3">Quick Response</h4>
              <p className="text-amber-50">
                We typically respond to all inquiries within 24 hours during
                business days.
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-xl p-8 border-2 border-yellow-100">
              {submitSuccess && (
                <div className="mb-6 p-4 bg-green-50 border-l-4 border-green-500 rounded-r-lg">
                  <div className="flex items-center">
                    <div className="flex-shrink-0">
                      <svg
                        className="h-5 w-5 text-green-500"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    <div className="ml-3">
                      <p className="text-green-800 font-semibold">
                        Success! Your message has been sent.
                      </p>
                      <p className="text-green-700 text-sm">
                        We'll get back to you soon!
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {formErrors.submit && (
                <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 rounded-r-lg">
                  <p className="text-red-800">{formErrors.submit}</p>
                </div>
              )}

              <div className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label
                      htmlFor="name"
                      className="text-sm font-semibold text-gray-700 flex items-center"
                    >
                      <User size={16} className="mr-2 text-amber-600" /> Your
                      Name *
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        name="name"
                        id="name"
                        placeholder="John Doe"
                        value={formData.name}
                        onChange={handleChange}
                        className={`w-full pl-11 pr-4 py-3 border-2 rounded-xl focus:outline-none focus:ring-2 transition-all ${
                          formErrors.name
                            ? "border-red-500 focus:ring-red-200"
                            : validFields.name
                            ? "border-green-500 focus:ring-green-200"
                            : "border-gray-200 focus:border-amber-400 focus:ring-amber-200"
                        }`}
                      />
                      <User
                        className={`absolute left-3 top-1/2 transform -translate-y-1/2 ${
                          formErrors.name
                            ? "text-red-500"
                            : validFields.name
                            ? "text-green-500"
                            : "text-gray-400"
                        }`}
                        size={20}
                      />
                    </div>
                    {formErrors.name && (
                      <p className="text-sm text-red-500 flex items-center mt-1">
                        <span className="mr-1">⚠</span> {formErrors.name}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <label
                      htmlFor="email"
                      className="text-sm font-semibold text-gray-700 flex items-center"
                    >
                      <Mail size={16} className="mr-2 text-amber-600" /> Email
                      Address *
                    </label>
                    <div className="relative">
                      <input
                        type="email"
                        name="email"
                        id="email"
                        placeholder="john@example.com"
                        value={formData.email}
                        onChange={handleChange}
                        className={`w-full pl-11 pr-4 py-3 border-2 rounded-xl focus:outline-none focus:ring-2 transition-all ${
                          formErrors.email
                            ? "border-red-500 focus:ring-red-200"
                            : validFields.email
                            ? "border-green-500 focus:ring-green-200"
                            : "border-gray-200 focus:border-amber-400 focus:ring-amber-200"
                        }`}
                      />
                      <Mail
                        className={`absolute left-3 top-1/2 transform -translate-y-1/2 ${
                          formErrors.email
                            ? "text-red-500"
                            : validFields.email
                            ? "text-green-500"
                            : "text-gray-400"
                        }`}
                        size={20}
                      />
                    </div>
                    {formErrors.email && (
                      <p className="text-sm text-red-500 flex items-center mt-1">
                        <span className="mr-1">⚠</span> {formErrors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="subject"
                    className="text-sm font-semibold text-gray-700 flex items-center"
                  >
                    <Car size={16} className="mr-2 text-amber-600" /> Subject *
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      name="subject"
                      id="subject"
                      placeholder="e.g., Vehicle Inquiry, Service Booking"
                      value={formData.subject}
                      onChange={handleChange}
                      className={`w-full pl-11 pr-4 py-3 border-2 rounded-xl focus:outline-none focus:ring-2 transition-all ${
                        formErrors.subject
                          ? "border-red-500 focus:ring-red-200"
                          : validFields.subject
                          ? "border-green-500 focus:ring-green-200"
                          : "border-gray-200 focus:border-amber-400 focus:ring-amber-200"
                      }`}
                    />
                    <Car
                      className={`absolute left-3 top-1/2 transform -translate-y-1/2 ${
                        formErrors.subject
                          ? "text-red-500"
                          : validFields.subject
                          ? "text-green-500"
                          : "text-gray-400"
                      }`}
                      size={20}
                    />
                  </div>
                  {formErrors.subject && (
                    <p className="text-sm text-red-500 flex items-center mt-1">
                      <span className="mr-1">⚠</span> {formErrors.subject}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="message"
                    className="text-sm font-semibold text-gray-700 flex items-center"
                  >
                    <MessageSquare size={16} className="mr-2 text-amber-600" />{" "}
                    Your Message *
                  </label>
                  <div className="relative">
                    <textarea
                      name="message"
                      id="message"
                      rows={6}
                      placeholder="Please provide details about your inquiry..."
                      value={formData.message}
                      onChange={handleChange}
                      className={`w-full pl-11 pr-4 py-3 border-2 rounded-xl focus:outline-none focus:ring-2 transition-all resize-none ${
                        formErrors.message
                          ? "border-red-500 focus:ring-red-200"
                          : validFields.message
                          ? "border-green-500 focus:ring-green-200"
                          : "border-gray-200 focus:border-amber-400 focus:ring-amber-200"
                      }`}
                    />
                    <MessageSquare
                      className={`absolute left-3 top-4 ${
                        formErrors.message
                          ? "text-red-500"
                          : validFields.message
                          ? "text-green-500"
                          : "text-gray-400"
                      }`}
                      size={20}
                    />
                  </div>
                  {formErrors.message && (
                    <p className="text-sm text-red-500 flex items-center mt-1">
                      <span className="mr-1">⚠</span> {formErrors.message}
                    </p>
                  )}
                </div>

                <div className="pt-2">
                  <button
                    onClick={handleSubmit}
                    disabled={isSubmitting}
                    className={`w-full py-4 px-6 rounded-xl font-bold text-white text-lg shadow-lg transition-all duration-300 flex items-center justify-center space-x-2 ${
                      isSubmitting
                        ? "bg-gray-400 cursor-not-allowed"
                        : "bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-600 hover:to-yellow-600 hover:shadow-xl transform hover:scale-105"
                    }`}
                  >
                    {isSubmitting ? (
                      <>
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <Send size={20} />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>
                </div>

                <p className="text-sm text-gray-500 text-center mt-4">
                  * All fields are required
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Additional Info Section */}
        <div className="mt-12 grid md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-xl shadow-lg border-2 border-yellow-100 text-center hover:shadow-xl transition-all">
            <div className="inline-block p-3 bg-amber-100 rounded-full mb-4">
              <Clock className="w-8 h-8 text-amber-600" />
            </div>
            <h3 className="font-bold text-gray-900 mb-2">Fast Response</h3>
            <p className="text-gray-600 text-sm">
              We respond to all inquiries within 24 hours
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-lg border-2 border-yellow-100 text-center hover:shadow-xl transition-all">
            <div className="inline-block p-3 bg-yellow-100 rounded-full mb-4">
              <User className="w-8 h-8 text-yellow-600" />
            </div>
            <h3 className="font-bold text-gray-900 mb-2">Expert Support</h3>
            <p className="text-gray-600 text-sm">
              Our team of automotive experts is here to help
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-lg border-2 border-yellow-100 text-center hover:shadow-xl transition-all">
            <div className="inline-block p-3 bg-amber-100 rounded-full mb-4">
              <Car className="w-8 h-8 text-amber-600" />
            </div>
            <h3 className="font-bold text-gray-900 mb-2">All Services</h3>
            <p className="text-gray-600 text-sm">
              Questions about buying, renting, or servicing? We've got you
              covered
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Home,
  Upload,
  User,
  Mail,
  Phone,
  MapPin,
  IndianRupee,
  CheckCircle,
  Loader,
  Maximize,
  ArrowLeft,
} from "lucide-react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const backendUrl = import.meta.env.VITE_API_URL;

const SellProperty = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    propertyTitle: "",
    location: "",
    expectedPrice: "",
    ownerName: "",
    email: "",
    phoneNumber: "",
    amenities: "",
    description: "",
    propertystatus: "available",
    type: "",
    area: "",
    latitude: "",
    longitude: "",
  });

  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [detecting, setDetecting] = useState(false);
  const [locationSuccess, setLocationSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);
    setImages(files);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    axios.defaults.withCredentials = true;

    const datatosubmit = new FormData();
    Object.entries(formData).forEach(([key, value]) => {
      datatosubmit.append(key, value);
    });
    images.forEach((img) => datatosubmit.append("images", img));
    setLoading(true);

    try {
      const { data } = await axios.post(
        `${backendUrl}/sellproperty/createproperty`,
        datatosubmit,
        {
          headers: { "Content-Type": "multipart/form-data" },
        }
      );
      if (data.success) {
        alert("Property submitted successfully");
        navigate("/sellproperties");
      } else {
        alert("Upload failed");
      }
    } catch (err) {
      console.log(err);
      alert("Upload failed");
    } finally {
      setLoading(false);
    }
  };

  const detectLocation = async () => {
    if (!navigator.geolocation) {
      alert("Geolocation is not supported by your browser");
      return;
    }

    setDetecting(true);
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        try {
          const response = await fetch(
            `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`
          );
          const data = await response.json();
          const fullLocation = data.display_name || "Unknown";
          setFormData((prev) => ({
            ...prev,
            location: fullLocation,
            latitude,
            longitude,
          }));
          setLocationSuccess(true);
        } catch {
          alert("Failed to fetch address");
        } finally {
          setDetecting(false);
        }
      },
      () => {
        alert("Unable to access location. Please allow GPS permission.");
        setDetecting(false);
      },
      { enableHighAccuracy: true }
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-50 to-white font-sans">
      {/* ✅ Hero Section */}
      <section
        className="relative h-[60vh] flex items-center justify-center bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://i.pinimg.com/1200x/a6/f6/d0/a6f6d078f27076881eeb09e922307d62.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-sky-900/50 backdrop-blur-sm"></div>

        {/* ✅ Only Arrow Button - padded below navbar */}
        <button
          onClick={() => navigate(-1)}
          className="absolute top-[90px] sm:top-[100px] left-6 text-white hover:text-sky-200 transition"
        >
          <ArrowLeft className="w-7 h-7" />
        </button>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 text-center text-white max-w-3xl px-4"
        >
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold mb-3 leading-snug">
            Sell or List Your Property with Ease 🏡
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-sky-100 font-normal">
            Reach verified buyers and get the best deal for your space.
          </p>
        </motion.div>
      </section>

      {/* ✅ Form Section (attached to hero) */}
      <section className="-mt-20 sm:-mt-32 md:-mt-40 flex justify-center px-4 py-10 sm:py-16">
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="relative bg-white/40 backdrop-blur-md rounded-3xl shadow-2xl border border-white/30 p-6 sm:p-8 md:p-10 w-full max-w-md sm:max-w-lg md:max-w-2xl"
        >
          <h2 className="text-2xl sm:text-3xl font-semibold text-black text-center mb-8">
            Property Information
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Property Title */}
            <div className="flex items-center bg-white/60 rounded-2xl p-3 sm:p-4 border border-sky-100">
              <Home className="text-sky-600 mr-2" />
              <input
                name="propertyTitle"
                type="text"
                placeholder="Property Title"
                value={formData.propertyTitle}
                onChange={handleChange}
                className="w-full bg-transparent outline-none placeholder-gray-500 font-normal"
                required
              />
            </div>

            {/* Location */}
            <div className="flex items-center bg-white/60 rounded-2xl p-3 sm:p-4 border border-sky-100 relative">
              <MapPin
                className="text-sky-600 mr-2 flex-shrink-0 hover:cursor-pointer"
                onClick={detectLocation}
              />
              <input
                name="location"
                type="text"
                placeholder="Address"
                value={
                  locationSuccess
                    ? formData.location
                    : detecting
                    ? "Locating..."
                    : formData.location
                }
                onChange={handleChange}
                className="flex-1 bg-transparent outline-none placeholder-gray-500 font-normal truncate"
                required
              />
            </div>

            {/* Expected Price */}
            <div className="flex items-center bg-white/60 rounded-2xl p-3 sm:p-4 border border-sky-100">
              <IndianRupee className="text-sky-600 mr-2" />
              <input
                name="expectedPrice"
                type="number"
                placeholder="Expected Price"
                value={formData.expectedPrice}
                onChange={handleChange}
                className="w-full bg-transparent outline-none placeholder-gray-500 font-normal"
                required
              />
            </div>

            {/* Area */}
            <div className="flex items-center bg-white/60 rounded-2xl p-3 sm:p-4 border border-sky-100">
              <Maximize className="text-sky-600 mr-2" />
              <input
                name="area"
                type="text"
                placeholder="Area (sq.ft)"
                value={formData.area}
                onChange={handleChange}
                className="w-full bg-transparent outline-none placeholder-gray-500 font-normal"
                required
              />
            </div>

            {/* Owner Name */}
            <div className="flex items-center bg-white/60 rounded-2xl p-3 sm:p-4 border border-sky-100">
              <User className="text-sky-600 mr-2" />
              <input
                name="ownerName"
                type="text"
                placeholder="Owner Name"
                value={formData.ownerName}
                onChange={handleChange}
                className="w-full bg-transparent outline-none placeholder-gray-500 font-normal"
                required
              />
            </div>

            {/* Email */}
            <div className="flex items-center bg-white/60 rounded-2xl p-3 sm:p-4 border border-sky-100">
              <Mail className="text-sky-600 mr-2" />
              <input
                name="email"
                type="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                className="w-full bg-transparent outline-none placeholder-gray-500 font-normal"
                required
              />
            </div>

            {/* Phone Number */}
            <div className="flex items-center bg-white/60 rounded-2xl p-3 sm:p-4 border border-sky-100 md:col-span-2">
              <Phone className="text-sky-600 mr-2" />
              <input
                name="phoneNumber"
                type="tel"
                placeholder="Phone Number"
                value={formData.phoneNumber}
                onChange={handleChange}
                className="w-full bg-transparent outline-none placeholder-gray-500 font-normal"
                required
              />
            </div>
          </div>

          {/* Amenities */}
          <div className="mt-6">
            <textarea
              name="amenities"
              placeholder="Enter amenities (comma separated)"
              value={formData.amenities}
              onChange={handleChange}
              className="w-full p-4 bg-white/60 border border-sky-100 rounded-2xl outline-none placeholder-gray-500 font-normal"
              rows="2"
            ></textarea>
          </div>

          {/* Description */}
          <div className="mt-4">
            <textarea
              name="description"
              placeholder="Property Description"
              value={formData.description}
              onChange={handleChange}
              className="w-full p-4 bg-white/60 border border-sky-100 rounded-2xl outline-none placeholder-gray-500 font-normal"
              rows="3"
            ></textarea>
          </div>

          {/* Upload Images */}
          <div className="mt-6 bg-white/60 border border-sky-100 rounded-2xl p-4 flex flex-col items-center justify-center text-center">
            <Upload className="text-sky-600 mb-2" />
            <label className="text-gray-700 cursor-pointer">
              Upload Property Images
              <input
                type="file"
                multiple
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
              />
            </label>
          </div>

          {/* Submit */}
          <motion.button
            type="submit"
            disabled={loading}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="mt-8 w-full bg-sky-600 hover:bg-sky-700 text-white font-semibold py-3 rounded-2xl flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <Loader className="animate-spin w-5 h-5" /> Submitting...
              </>
            ) : (
              <>
                <CheckCircle className="w-5 h-5" /> Submit Property
              </>
            )}
          </motion.button>
        </motion.form>
      </section>
    </div>
  );
};

export default SellProperty;

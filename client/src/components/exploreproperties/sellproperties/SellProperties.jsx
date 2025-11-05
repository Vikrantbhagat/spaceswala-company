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
    LandPlot,
    Loader2,
    Check
} from "lucide-react";
import axios from "axios";
import { useNavigate } from 'react-router-dom'


const SellProperty = () => {
    const navigate = useNavigate()
    const [formData, setFormData] = useState({
    title: "",
    location: "",
    price: "",
    owner: "",
    email: "",
    phone: "",
    amenities: "",
    description: "",
    propertystatus: "available",
    type:"",
    area: "",
    image: null
    });

    const [images, setImages] = useState([])

    const [submitted, setSubmitted] = useState(false);

    const handleChange = (e) => {
        setFormData({...formData, [e.target.name]: e.target.value})
    }

    const handleFileChange = (e) => {
        const filesArray = Array.from(e.target.files)
        setImages(filesArray)
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        axios.defaults.withCredentials = true;

        const datatosubmit = new FormData()        
        Object.entries(formData).forEach(([key, value]) => {
            datatosubmit.append(key, value)
        })
        images.forEach((img) => datatosubmit.append("images", img))

        setLoading(true)

        try {
            const {data} = await axios.post("http://localhost:5000/api/property/createproperty", datatosubmit, {
                headers: { "Content-Type": "multipart/form-data"},
            })
            if (data.success) {
                alert("Property uploaded successfully")
                setFormData({
                    title: "",
                    location: "",
                    price: "",
                    owner: "",
                    email: "",
                    phone: "",
                    amenities: "",
                    description: "",
                    propertystatus: "available",
                    type:"",
                    area:""
                });
                setImages([]);
                navigate('/sellproperties')
            }
            else {
                alert("Upload failed")
            }
        }
        catch (err) {
            console.log(err)
            alert("Upload failed")
        }
        finally {
            setLoading(false)
        }
    }

    const [loading, setLoading] = useState(false)

    const [detecting, setDetecting] = useState(false)
    const [locationSuccess, setLocationSuccess] = useState(false)
    const [detectAgain, setDetectAgain] = useState(false)
    const detectCity = async() => {
        if (!navigator.geolocation) {
            alert("Geolocation is not supported by your browser");
            setDetecting(false)
            return;
        }

        setLoading(true)
        setDetecting(true)
        setLocationSuccess(false)
        setDetectAgain(false)

        navigator.geolocation.getCurrentPosition(
        async (position) => {
            const { latitude, longitude } = position.coords;
            try {
                const response = await fetch(
                `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`
                );
                const data = await response.json();
                const cityName =
                data.address.city ||
                data.address.town ||
                data.address.village ||
                data.address.county ||
                "Unknown";

                // ✅ Update location field automatically
                setFormData((prev) => ({
                    ...prev,
                    location: cityName,
                }));

                setLocationSuccess(true)
                setDetectAgain(true)
                setTimeout(() => setLocationSuccess(false), 2000)
            }
            catch (error) {
                console.error(error);
                alert("Failed to fetch city name");
            }
            finally {
                setDetecting(false)
            }
        },
            (error) => {
            console.error(error);
            alert("Unable to access location. Please allow GPS permission.");
            setDetecting(false)
            },
            { enableHighAccuracy: true }
        );
    }

    return (
        // Use font-sans for the entire application (Tailwind default)
        <div className="min-h-screen bg-gradient-to-b from-sky-50 to-white font-sans">
            {/* ✅ Hero Section */}
            <section
                className="relative h-[60vh] flex items-center justify-center bg-cover bg-center"
                style={{
                backgroundImage:
                "url('https://i.pinimg.com/1200x/a6/f6/d0/a6f6d078f27076881eeb09e922307d62.jpg')",
                }}
                >
                <div className="absolute inset-0 bg-sky-900/50 backdrop-blur-sm">
                </div>
                <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="relative z-10 text-center text-white max-w-3xl"
                >
                    {/* FONT WEIGHT CHANGE: font-bold -> font-semibold */}
                    <h1 className="text-4xl md:text-5xl font-semibold mb-3">
                        Sell or List Your Property with Ease 🏡
                    </h1>
                    <p className="text-lg md:text-xl text-sky-100 font-normal">
                        Reach verified buyers and get the best deal for your space.
                    </p>
                </motion.div>
            </section>

            {/* ✅ Sell Property Form Section */}
            <section className="-mt-35 sm:-mt-40 flex justify-center px-4 py-16">
                <motion.form
                onSubmit={handleSubmit}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6 }}
                className="bg-white/40 backdrop-blur-md rounded-3xl shadow-2xl border border-white/30 p-8 md:p-10 w-full max-w-2xl"
                >
                    {/* FONT WEIGHT: Kept as font-semibold */}
                    <h2 className="text-3xl font-semibold text-sky-700 text-center mb-8">
                    Property Information
                    </h2>

                    {/* Inputs */}
                    <div className="grid md:grid-cols-2 gap-6">
                        <div className="flex items-center bg-white/60 rounded-2xl p-3 shadow-sm border border-sky-100">
                        <Home className="text-sky-600 mr-2" />
                        <input
                        type="text"
                        name="title"
                        placeholder="Property Title"
                        value={formData.title}
                        onChange={handleChange}
                        className="w-full bg-transparent outline-none placeholder-gray-500 font-normal"
                        required
                        />
                        </div>

                        <div className="flex items-center bg-white/60 rounded-2xl p-3 shadow-sm border border-sky-100 relative">
                            <MapPin className="text-sky-600 mr-2" />
                            <input
                            type="text"
                            name="location"
                            placeholder="Address"
                            value={formData.location}
                            onChange={handleChange}
                            className="w-full bg-transparent outline-none placeholder-gray-500 font-normal"
                            required
                            />
                            <button
                            type="button"
                            onClick={detectCity}
                            disabled={detecting}
                            className="absolute right-5 text-sky-600 text-sm hover:underline"
                            >
                                {detecting ? (
                                    <>
                                        <span className="flex items-center gap-1">
                                            <Loader2 className="animate-spin w-4 h-4 mr-1" />
                                            Locating...
                                        </span>
                                    </>
                                ) : detectAgain ? "Detect again" : "Detect"}                                
                            </button>

                            {locationSuccess && (
                                <span className="absolute right-28 text-green-600 text-sm">✓</span>
                            )}
                        </div>

                        <div className="flex items-center bg-white/60 rounded-2xl p-3 shadow-sm border border-sky-100">
                            <IndianRupee className="text-sky-600 mr-2" />
                            <input
                            type="number"
                            name="price"
                            placeholder="Expected Price"
                            value={formData.price}
                            onChange={handleChange}
                            className="w-full bg-transparent outline-none placeholder-gray-500 font-normal"
                            required
                            />
                        </div>

                        <div className="flex items-center bg-white/60 rounded-2xl p-3 shadow-sm border border-sky-100">
                            <User className="text-sky-600 mr-2" />
                            <input
                            type="text"
                            name="owner"
                            placeholder="Owner Name"
                            value={formData.owner}
                            onChange={handleChange}
                            className="w-full bg-transparent outline-none placeholder-gray-500 font-normal"
                            required
                            />
                        </div>

                        <div className="flex items-center bg-white/60 rounded-2xl p-3 shadow-sm border border-sky-100">
                            <Mail className="text-sky-600 mr-2" />
                            <input
                            type="email"
                            name="email"
                            placeholder="Email Address"
                            value={formData.email}
                            onChange={handleChange}
                            className="w-full bg-transparent outline-none placeholder-gray-500 font-normal"
                            required
                            />
                        </div>

                        <div className="flex items-center bg-white/60 rounded-2xl p-3 shadow-sm border border-sky-100">
                            <Phone className="text-sky-600 mr-2" />
                            <input
                            type="tel"
                            name="phone"
                            placeholder="Phone Number"
                            value={formData.phone}
                            onChange={handleChange}
                            className="w-full bg-transparent outline-none font-normal"
                            required
                            />
                        </div>

                        <div className="flex items-center bg-white/60 rounded-2xl p-3 shadow-sm border border-sky-100">
                            <Loader className="text-sky-600 mr-2" />
                            <select
                            type="text"
                            name="propertystatus"
                            placeholder="Status"
                            value={formData.propertystatus}
                            onChange={handleChange}
                            className="w-full bg-transparent outline-none font-normal"
                            required>
                                <option className="w-full bg-transparent outline-none font-normal" value="available">Available</option>
                                <option className="w-full bg-transparent outline-none font-normal" value="ready to move">Ready to Move</option>
                                <option className="w-full bg-transparent outline-none font-normal" value="under construction">Under Construction</option>
                            </select>
                        </div>  

                        <div className="flex items-center bg-white/60 rounded-2xl p-3 shadow-sm border border-sky-100">
                            <Home className="text-sky-600 mr-2" />
                            <input
                            type="text"
                            name="type"
                            placeholder="Type (e.g. 1BHK, 2BHK)"
                            value={formData.type}
                            onChange={handleChange}
                            className="w-full bg-transparent outline-none placeholder-gray-500 font-normal"
                            required
                            />
                        </div>

                        <div className="flex items-center bg-white/60 rounded-2xl p-3 shadow-sm border border-sky-100">
                            <LandPlot className="text-sky-600 mr-2" />
                            <input
                            type="text"
                            name="area"
                            placeholder="Area (in Sq Ft)"
                            value={formData.area}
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
                        placeholder="Enter amenities separated by commas (e.g. WiFi, Parking, Furnished)"
                        value={formData.amenities}
                        onChange={handleChange}
                        rows="3"
                        className="w-full p-4 rounded-2xl bg-white/60 border border-sky-100 outline-none placeholder-gray-500 shadow-sm font-normal"
                        required
                        ></textarea>
                    </div>

                    {/* Description */}
                    <div className="mt-6">
                        <textarea
                        name="description"
                        placeholder="Enter description about your property"
                        value={formData.description}
                        onChange={handleChange}
                        rows="3"
                        className="w-full p-4 rounded-2xl bg-white/60 border border-sky-100 outline-none placeholder-gray-500 shadow-sm font-normal"
                        required
                        ></textarea>
                    </div>

                    {/* Image Upload */}
                    <div className="mt-6 flex items-center justify-center border-2 border-dashed border-sky-300 rounded-2xl p-6 bg-white/40 hover:bg-white/60 transition">
                        <label className="cursor-pointer flex flex-col items-center text-sky-700">
                            <Upload className="mb-2" />
                            <span className="font-normal">Click to Upload Property Images</span>
                            <input
                            type="file"
                            name="image"
                            accept="image/*"
                            multiple
                            onChange={handleFileChange}
                            className="hidden"
                            required
                            />
                            {images.length > 0 && (
                                <ul className = "text-sm mt-2 text-gray-700 font-normal">
                                    {images.slice(0, 5).map((file, index) => {
                                        return <li key={index}> Uploaded: {file.name} </li>
                                    })}
                                    {images.length > 5 && (
                                        <li className="text-gray-700">
                                            and {images.length - 5} more...
                                        </li>
                                    )}
                                </ul>
                            )}
                        </label>
                    </div>

                    {/* Submit Button */}
                    <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.97 }}
                    type="submit"
                    disabled={loading}
                    // FONT WEIGHT: Kept as font-semibold
                    className={`mt-8 w-full py-3 rounded-2xl font-semibold text-white transition ${
                    loading ? "bg-sky-300 cursor-not-allowed" : "bg-gradient-to-r from-sky-500 to-sky-600 hover:shadow-sky-300"
                    }`}
                    >
                        {loading ? "Uploading..." : "Submit Property"}
                    </motion.button>

                    {/* Success Animation */}
                    {submitted && (
                    <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="mt-6 flex flex-col items-center text-sky-700"
                    >
                    <CheckCircle className="w-10 h-10 text-green-500 mb-2" />
                    {/* FONT WEIGHT CHANGE: font-medium -> font-semibold */}
                        <p className="text-lg font-semibold">
                            Property Submitted Successfully 🎉
                        </p>
                    </motion.div>
                    )}
                </motion.form>
            </section>
        </div>
    );
};

export default SellProperty;

import React, { useState, useEffect } from "react";
import API from "../../Api/axiosConfig";
import {
  MapPin,
  DollarSign,
  TrendingUp,
  Key,
  Building,
  Heart,
  Search,
  Eye,
  MoreHorizontal,
  CheckCircle,
  XCircle,
} from "lucide-react";

// ==========================
// Helper Components
// ==========================
const Card = ({ children, className = "" }) => (
  <div
    className={`bg-white rounded-xl border border-gray-200 shadow-md hover:shadow-lg hover:-translate-y-1 hover:border-blue-200 transition-all duration-300 ease-in-out ${className}`}
  >
    {children}
  </div>
);

const CardHeader = ({ children, className = "" }) => (
  <div className={`p-6 pb-4 ${className}`}>{children}</div>
);

const CardTitle = ({ children, className = "" }) => (
  <h3 className={`text-lg font-semibold text-gray-900 ${className}`}>{children}</h3>
);

const CardDescription = ({ children, className = "" }) => (
  <p className={`text-sm text-gray-600 mt-1 ${className}`}>{children}</p>
);

const CardContent = ({ children, className = "" }) => (
  <div className={`p-6 pt-0 ${className}`}>{children}</div>
);

const Button = ({
  children,
  className = "",
  variant = "default",
  size = "default",
  onClick,
  ...props
}) => {
  const baseClasses =
    "inline-flex items-center justify-center rounded-md font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2";

  const variants = {
    default: "bg-blue-600 text-white hover:bg-blue-700 shadow-sm",
    secondary: "bg-gray-100 text-gray-700 hover:bg-gray-200 border border-gray-300",
    outline: "border border-gray-300 bg-white text-gray-700 hover:bg-gray-50",
    ghost: "bg-transparent text-gray-600 hover:bg-gray-100",
  };

  const sizes = {
    default: "px-4 py-2 text-sm",
    sm: "px-3 py-1.5 text-xs",
    lg: "px-6 py-3 text-base",
  };

  return (
    <button
      onClick={onClick}
      className={`${baseClasses} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

const Badge = ({ children, className = "", variant = "default" }) => {
  const variants = {
    default: "bg-blue-100 text-blue-700",
    secondary: "bg-gray-100 text-gray-700",
    success: "bg-green-100 text-green-700",
    warning: "bg-yellow-100 text-yellow-700",
    error: "bg-red-100 text-red-700",
  };

  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${variants[variant]} ${className}`}
    >
      {children}
    </span>
  );
};

// ✅ Metric Card with smooth hover effect
const MetricCard = ({ title, value, description, icon: Icon, trend, className = "" }) => (
  <Card
    className={`transform hover:scale-[1.03] hover:shadow-xl transition-all duration-300 ${className}`}
  >
    <CardContent className="p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">{value}</p>
          {description && <p className="text-xs text-gray-500 mt-1">{description}</p>}
          {trend && (
            <div
              className={`flex items-center mt-2 text-xs ${
                trend.value > 0 ? "text-green-600" : "text-red-600"
              }`}
            >
              <TrendingUp
                className={`h-3 w-3 mr-1 ${trend.value < 0 ? "transform rotate-180" : ""}`}
              />
              {Math.abs(trend.value)}% {trend.period}
            </div>
          )}
        </div>
        <div className="p-3 bg-blue-50 rounded-lg">
          <Icon className="h-6 w-6 text-blue-600" />
        </div>
      </div>
    </CardContent>
  </Card>
);

// ==========================
// Toast Component
// ==========================
const Toast = ({ message, type, onClose }) => {
  if (!message) return null;

  return (
    <div
      className={`fixed bottom-6 right-6 flex items-center gap-3 px-5 py-3 rounded-lg shadow-lg text-white z-50 animate-fade-in ${
        type === "success" ? "bg-green-600" : "bg-red-600"
      }`}
    >
      {type === "success" ? (
        <CheckCircle className="h-5 w-5" />
      ) : (
        <XCircle className="h-5 w-5" />
      )}
      <span className="font-medium">{message}</span>
      <button onClick={onClose} className="ml-3 text-white hover:text-gray-200">
        ✕
      </button>
    </div>
  );
};

// ==========================
// Utility
// ==========================
const formatCurrency = (amount) => {
  if (!amount && amount !== 0) return "N/A";
  if (amount >= 10000000) return `₹${(amount / 10000000).toFixed(1)} Cr`;
  if (amount >= 100000) return `₹${(amount / 100000).toFixed(1)} Lac`;
  return `₹${amount.toLocaleString("en-IN")}`;
};

// ==========================
// Property Card (updated hover styles)
// ==========================
const PropertyCard = ({ property, onViewDetails, onSave, isSaved }) => {
  const isOwned = property.postedBy === "Owner";

  return (
    <Card className="overflow-hidden transform hover:scale-[1.03] hover:shadow-xl hover:brightness-105 transition-all duration-300 ease-in-out cursor-pointer">
      <div className="relative">
        <img src={property.image} alt={property.title} className="w-full h-48 object-cover" />
        <div className="absolute top-3 left-3">
          <Badge variant={isOwned ? "success" : "default"}>
            {isOwned ? "Owned" : "Available"}
          </Badge>
        </div>
        <div className="absolute top-3 right-3">
          <Button variant="ghost" size="sm" className="p-1" onClick={() => onSave(property._id)}>
            <Heart
              className={`h-5 w-5 transition-all ${
                isSaved ? "text-red-500 fill-red-500" : "text-gray-500 hover:text-red-400"
              }`}
            />
          </Button>
        </div>
      </div>

      <CardContent className="p-4">
        <div className="flex justify-between items-start mb-3">
          <div className="flex-1">
            <h3 className="font-semibold text-gray-900 text-lg mb-1">{property.title}</h3>
            <p className="text-gray-600 text-sm flex items-center">
              <MapPin className="h-3 w-3 mr-1" />
              {property.location}
            </p>
          </div>
          <Badge variant="secondary" className="ml-2">
            {property.propertyType}
          </Badge>
        </div>

        <div className="grid grid-cols-3 gap-2 mb-4 text-center">
          {property.bedrooms && (
            <div>
              <p className="font-semibold text-gray-900">{property.bedrooms}</p>
              <p className="text-xs text-gray-600">Beds</p>
            </div>
          )}
          {property.bathrooms && (
            <div>
              <p className="font-semibold text-gray-900">{property.bathrooms}</p>
              <p className="text-xs text-gray-600">Baths</p>
            </div>
          )}
          {property.area && (
            <div>
              <p className="font-semibold text-gray-900">{property.area}</p>
              <p className="text-xs text-gray-600">Area</p>
            </div>
          )}
        </div>

        <div className="flex justify-between items-center mb-4">
          <div className="text-lg font-bold text-gray-900">
            {formatCurrency(Number(property.price))}
          </div>
        </div>

        <div className="flex gap-2">
          <Button className="flex-1" size="sm" onClick={() => onViewDetails(property)}>
            <Eye className="h-4 w-4 mr-2" /> View Details
          </Button>
          <Button variant="outline" size="sm" className="p-2">
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

// ==========================
// Main Component
// ==========================
export default function Properties() {
  const [properties, setProperties] = useState([]);
  const [savedIds, setSavedIds] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");
  const [sortBy, setSortBy] = useState("date");
  const [selectedProperty, setSelectedProperty] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [toast, setToast] = useState({ message: "", type: "" });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProperties = async () => {
      try {
        const res = await API.get("/properties");
        setProperties(res.data);
      } catch (err) {
        console.error("Error fetching properties:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchProperties();
  }, []);

  useEffect(() => {
    const fetchSaved = async () => {
      try {
        const res = await API.get("/customer/saved-properties");
        const ids = res.data.data.map((item) => item._id);
        setSavedIds(ids);
      } catch (err) {
        console.error("Error fetching saved properties:", err);
      }
    };
    fetchSaved();
  }, []);

  const handleSaveProperty = async (propertyId) => {
    try {
      if (savedIds.includes(propertyId)) {
        await API.delete(`/customer/save-property/${propertyId}`);
        setSavedIds(savedIds.filter((id) => id !== propertyId));
        setToast({ message: "Property removed successfully!", type: "error" });
      } else {
        await API.post(`/customer/save-property/${propertyId}`);
        setSavedIds([...savedIds, propertyId]);
        setToast({ message: "Property saved successfully!", type: "success" });
      }

      setTimeout(() => setToast({ message: "", type: "" }), 3000);
    } catch (err) {
      console.error("Error saving/removing property:", err);
      setToast({ message: "Something went wrong!", type: "error" });
      setTimeout(() => setToast({ message: "", type: "" }), 3000);
    }
  };

  const handleViewDetails = (property) => {
    setSelectedProperty(property);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedProperty(null);
  };

  const filteredProperties = properties
    .filter((property) => {
      const matchesStatus =
        filterStatus === "All" ||
        (filterStatus === "Owned" && property.postedBy === "Owner") ||
        (filterStatus === "Available" && property.postedBy !== "Owner");
      const matchesSearch =
        property.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        property.location.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesStatus && matchesSearch;
    })
    .sort((a, b) => {
      if (sortBy === "price") return b.price - a.price;
      if (sortBy === "date") return new Date(b.createdAt) - new Date(a.createdAt);
      return 0;
    });

  const ownedProperties = properties.filter((p) => p.postedBy === "Owner");
  const totalCurrentValue = ownedProperties.reduce(
    (sum, p) => sum + Number(p.price || 0),
    0
  );

  if (loading) return <div className="p-6">Loading properties...</div>;

  return (
    <div className="min-h-screen bg-gray-50 p-6 relative">
      {/* Header */}
      <div className="mb-8 flex flex-col md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Property Portfolio</h1>
          <p className="text-gray-600 mt-1">
            Manage and track your real estate investments
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-3 mt-4 md:mt-0">
          <div className="relative">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search properties..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9 pr-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="border border-gray-300 rounded-md py-2 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="All">All</option>
            <option value="Owned">Owned</option>
            <option value="Available">Available</option>
          </select>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="border border-gray-300 rounded-md py-2 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="date">Sort by Date</option>
            <option value="price">Sort by Price</option>
          </select>
        </div>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <MetricCard
          title="Portfolio Value"
          value={formatCurrency(totalCurrentValue)}
          description="Current market value"
          icon={DollarSign}
        />
        <MetricCard
          title="Total Properties"
          value={properties.length}
          description="Across all categories"
          icon={Building}
        />
        <MetricCard
          title="Net Gain"
          value="₹0"
          description="Since acquisition"
          icon={TrendingUp}
        />
        <MetricCard
          title="Owned Properties"
          value={ownedProperties.length}
          description="In your portfolio"
          icon={Key}
        />
      </div>

      {/* Properties Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {filteredProperties.length > 0 ? (
          filteredProperties.map((property) => (
            <PropertyCard
              key={property._id}
              property={property}
              onViewDetails={handleViewDetails}
              onSave={handleSaveProperty}
              isSaved={savedIds.includes(property._id)}
            />
          ))
        ) : (
          <p className="text-gray-500 text-center col-span-full mt-10">
            No properties found matching filters.
          </p>
        )}
      </div>

      {/* Modal */}
      {showModal && selectedProperty && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <Card className="max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle>{selectedProperty.title}</CardTitle>
                  <CardDescription>{selectedProperty.location}</CardDescription>
                </div>
                <Button variant="ghost" onClick={closeModal} className="p-1">
                  ✕
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <img
                src={selectedProperty.image}
                alt={selectedProperty.title}
                className="w-full h-64 object-cover rounded-lg"
              />
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-3">
                  <div>
                    <label className="text-sm font-medium text-gray-600">
                      Property Type
                    </label>
                    <p className="text-gray-900">{selectedProperty.propertyType}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-600">Price</label>
                    <p className="text-gray-900 font-semibold">
                      {formatCurrency(Number(selectedProperty.price))}
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex gap-3">
                <Button className="flex-1">Contact Agent</Button>
                <Button variant="outline" className="flex-1">
                  Schedule Visit
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Toast Notification */}
      <Toast
        message={toast.message}
        type={toast.type}
        onClose={() => setToast({ message: "", type: "" })}
      />
    </div>
  );
}

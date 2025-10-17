import React, { useState, useEffect } from "react";
import {
  MapPin,
  DollarSign,
  Heart,
  Eye,
  MessageSquare,
  Trash2,
  Loader,
  Search,
  Filter,
  Building,
  Home,
  Calendar,
  ChevronDown,
  Plus,
} from "lucide-react";
import API from "../../Api/axiosConfig";

// Custom Components with Professional Styling
const Card = ({ children, className = "" }) => (
  <div
    className={`bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow ${className}`}
  >
    {children}
  </div>
);

const CardHeader = ({ children, className = "" }) => (
  <div className={`p-6 pb-4 ${className}`}>{children}</div>
);

const CardTitle = ({ children, className = "" }) => (
  <h3 className={`text-lg font-semibold text-gray-900 ${className}`}>
    {children}
  </h3>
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
    "inline-flex items-center justify-center rounded-lg font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2";

  const variants = {
    default: "bg-blue-600 text-white hover:bg-blue-700 shadow-sm",
    secondary:
      "bg-gray-100 text-gray-700 hover:bg-gray-200 border border-gray-300",
    outline: "border border-gray-300 bg-white text-gray-700 hover:bg-gray-50",
    ghost: "bg-transparent text-gray-600 hover:bg-gray-100",
  };

  const sizes = {
    default: "px-5 py-3 text-sm",
    sm: "px-4 py-2.5 text-xs",
    lg: "px-6 py-3.5 text-base",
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
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ${variants[variant]} ${className}`}
    >
      {children}
    </span>
  );
};

// Metric Card Component
const MetricCard = ({
  title,
  value,
  description,
  icon: Icon,
  className = "",
}) => (
  <Card className={`h-32 ${className}`}>
    <CardContent className="p-6 h-full flex items-center">
      <div className="flex items-center justify-between w-full">
        <div>
          <p className="text-sm font-medium text-gray-600 mb-2">{title}</p>
          <p className="text-2xl font-bold text-gray-900 mb-1">{value}</p>
          {description && (
            <p className="text-xs text-gray-500">{description}</p>
          )}
        </div>
        <div className="p-3 bg-blue-50 rounded-xl">
          <Icon className="h-6 w-6 text-blue-600" />
        </div>
      </div>
    </CardContent>
  </Card>
);

// Saved Property Card Component
const SavedPropertyCard = ({ property, onRemove, onContact }) => {
  const [removing, setRemoving] = useState(false);

  const handleRemove = async () => {
    setRemoving(true);
    try {
      await onRemove(property._id);
    } finally {
      setRemoving(false);
    }
  };

  const handleContact = () => {
    onContact(property._id, property.createdBy?._id);
  };

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-all duration-300 h-full flex flex-col">
      <div className="relative">
        <img
          src={
            property.images?.[0] ||
            "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=400&h=300&fit=crop"
          }
          alt={property.title}
          className="w-full h-52 object-cover"
        />
        <div className="absolute top-3 right-3">
          <Button
            variant="ghost"
            size="sm"
            className="p-2 bg-white/90 backdrop-blur-sm rounded-lg"
          >
            <Heart className="h-4 w-4 text-red-500" fill="currentColor" />
          </Button>
        </div>
        <div className="absolute top-3 left-3">
          <Badge variant="secondary">
            {property.propertyType || "Residential"}
          </Badge>
        </div>
      </div>

      <CardContent className="p-5 flex-1 flex flex-col">
        <div className="flex justify-between items-start mb-4">
          <div className="flex-1">
            <h3 className="font-semibold text-gray-900 text-lg mb-2 line-clamp-1">
              {property.title}
            </h3>
            <p className="text-gray-600 text-sm flex items-center">
              <MapPin className="h-4 w-4 mr-2" />
              <span className="line-clamp-1">{property.location}</span>
            </p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3 mb-5 text-center">
          {property.bedrooms > 0 && (
            <div className="text-sm text-gray-600">
              <div className="font-semibold text-gray-900 text-lg">
                {property.bedrooms}
              </div>
              <div className="text-xs">Beds</div>
            </div>
          )}
          {property.bathrooms > 0 && (
            <div className="text-sm text-gray-600">
              <div className="font-semibold text-gray-900 text-lg">
                {property.bathrooms}
              </div>
              <div className="text-xs">Baths</div>
            </div>
          )}
          <div className="text-sm text-gray-600">
            <div className="font-semibold text-gray-900 text-lg">
              {property.area}
            </div>
            <div className="text-xs">Area</div>
          </div>
        </div>

        <div className="flex justify-between items-center mb-5">
          <div className="text-xl font-bold text-gray-900">
            {formatCurrency(property.price)}
          </div>
          <div className="text-right">
            <div className="text-xs text-gray-500">Saved</div>
            <div className="text-xs font-medium text-gray-700">
              {formatDate(property.createdAt)}
            </div>
          </div>
        </div>

        <div className="flex gap-3 mt-auto">
          <Button
            className="flex-1"
            size="sm"
            onClick={() => window.open(`/properties/${property._id}`, "_blank")}
          >
            <Eye className="h-4 w-4 mr-2" />
            View
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="flex-1"
            onClick={handleContact}
          >
            <MessageSquare className="h-4 w-4 mr-2" />
            Contact
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleRemove}
            disabled={removing}
            className="p-2.5 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-lg"
          >
            {removing ? (
              <Loader className="h-4 w-4 animate-spin" />
            ) : (
              <Trash2 className="h-4 w-4" />
            )}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

// Utility functions
const formatCurrency = (amount) => {
  if (!amount) return "₹0";
  if (amount >= 10000000) return `₹${(amount / 10000000).toFixed(1)}Cr`;
  if (amount >= 100000) return `₹${(amount / 100000).toFixed(1)}L`;
  return `₹${amount.toLocaleString("en-IN")}`;
};

const formatDate = (dateString) => {
  const date = new Date(dateString);
  const now = new Date();
  const diffTime = Math.abs(now - date);
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  if (diffDays === 1) return "Today";
  if (diffDays === 2) return "Yesterday";
  if (diffDays < 7) return `${diffDays - 1}d ago`;
  if (diffDays < 30) return `${Math.floor(diffDays / 7)}w ago`;
  return `${Math.floor(diffDays / 30)}mo ago`;
};

// Main Saved Component
export default function Saved({ userData }) {
  const [savedProperties, setSavedProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("All");

  useEffect(() => {
    fetchSavedProperties();
  }, []);

  const fetchSavedProperties = async () => {
    try {
      const response = await API.get("/customer/saved-properties");
      setSavedProperties(response.data.data || []);
    } catch (error) {
      console.error("Error fetching saved properties:", error);
      setError("Failed to load saved properties");
      setSavedProperties([]);
    } finally {
      setLoading(false);
    }
  };

  const handleRemoveProperty = async (propertyId) => {
    try {
      await API.delete(`/customer/save-property/${propertyId}`);
      setSavedProperties((prev) => prev.filter((p) => p._id !== propertyId));
    } catch (error) {
      console.error("Error removing property:", error);
      alert("Failed to remove property. Please try again.");
    }
  };

  const handleContactBroker = async (propertyId, brokerId) => {
    try {
      await API.post("/customer/contact-broker", {
        propertyId,
        brokerId,
        message:
          "I'm interested in this property from my saved list. Please contact me.",
      });
      alert("Broker contacted successfully!");
    } catch (error) {
      console.error("Error contacting broker:", error);
      alert("Error contacting broker. Please try again.");
    }
  };

  // Filter properties based on search and filter
  const filteredProperties = savedProperties.filter((property) => {
    const matchesSearch =
      property.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      property.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType =
      filterType === "All" || property.propertyType === filterType;
    return matchesSearch && matchesType;
  });

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-3 border-blue-600 border-t-transparent mx-auto"></div>
          <p className="mt-4 text-gray-600 text-base">
            Loading saved properties...
          </p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
        <Card className="max-w-md w-full">
          <CardContent className="p-8 text-center">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Heart className="h-8 w-8 text-red-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">
              Unable to Load Properties
            </h3>
            <p className="text-gray-600 text-base mb-6">{error}</p>
            <Button onClick={fetchSavedProperties}>Try Again</Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-gray-900 mb-3">
          Saved Properties
        </h1>
        <p className="text-lg text-gray-600">
          Your favorite properties and listings
        </p>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
        <MetricCard
          title="Total Saved"
          value={savedProperties.length.toString()}
          description="Properties in your list"
          icon={Heart}
        />
        <MetricCard
          title="Residential"
          value={savedProperties
            .filter((p) => p.propertyType === "Residential")
            .length.toString()}
          description="Homes & apartments"
          icon={Home}
        />
        <MetricCard
          title="Commercial"
          value={savedProperties
            .filter((p) => p.propertyType === "Commercial")
            .length.toString()}
          description="Office spaces"
          icon={Building}
        />
        <MetricCard
          title="Recently Added"
          value={savedProperties
            .filter((p) => {
              const date = new Date(p.createdAt);
              const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
              return date > weekAgo;
            })
            .length.toString()}
          description="Last 7 days"
          icon={Calendar}
        />
      </div>

      {/* Divider */}
      <div className="border-t border-gray-200 mb-8"></div>

      {/* Controls */}
      <Card className="mb-10">
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-5 items-center">
            <div className="flex-1 w-full">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search saved properties..."
                  className="w-full pl-12 pr-4 py-3.5 border border-gray-300 rounded-xl text-base focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>

            <div className="flex gap-4 w-full md:w-auto">
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className="flex-1 md:flex-none border border-gray-300 rounded-xl px-4 py-3.5 text-base focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="All">All Types</option>
                <option value="Residential">Residential</option>
                <option value="Commercial">Commercial</option>
                <option value="Plot">Plot</option>
              </select>

              <Button className="whitespace-nowrap">
                <Plus className="h-5 w-5 mr-2" />
                Browse Properties
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Saved Properties Grid */}
      {filteredProperties.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 mb-12">
          {filteredProperties.map((property) => (
            <SavedPropertyCard
              key={property._id}
              property={property}
              onRemove={handleRemoveProperty}
              onContact={handleContactBroker}
            />
          ))}
        </div>
      )}

      {/* Empty State */}
      {filteredProperties.length === 0 && (
        <Card className="mb-12">
          <CardContent className="p-16 text-center">
            <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-8">
              <Heart className="h-10 w-10 text-blue-600" />
            </div>
            <h3 className="text-2xl font-semibold text-gray-900 mb-4">
              {savedProperties.length === 0
                ? "No Saved Properties"
                : "No Properties Found"}
            </h3>
            <p className="text-gray-600 mb-10 max-w-md mx-auto text-lg">
              {savedProperties.length === 0
                ? "Start building your property wishlist by saving properties you're interested in."
                : "No properties match your current search and filter criteria."}
            </p>
            <div className="flex gap-5 justify-center">
              <Button size="lg">
                <Plus className="h-5 w-5 mr-2" />
                Browse Properties
              </Button>
              {(searchTerm || filterType !== "All") && (
                <Button
                  variant="outline"
                  size="lg"
                  onClick={() => {
                    setSearchTerm("");
                    setFilterType("All");
                  }}
                >
                  Clear Filters
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Footer */}
      <div className="mt-12 pt-8 border-t border-gray-200">
        <p className="text-center text-gray-500 text-base">
          {savedProperties.length} properties in your saved list • Updated today
        </p>
      </div>
    </div>
  );
}

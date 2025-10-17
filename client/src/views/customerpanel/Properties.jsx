import React, { useState, useEffect } from "react";
import {
  Home,
  MapPin,
  DollarSign,
  TrendingUp,
  Calendar,
  Key,
  Trash2,
  Edit2,
  Eye,
  Zap,
  Tag,
  Clock,
  BarChart3,
  Filter,
  ChevronDown,
  Building,
  Heart,
  Search,
  Plus,
  MoreHorizontal,
} from "lucide-react";

// Custom Components with Professional Styling
const Card = ({ children, className = "" }) => (
  <div
    className={`bg-white rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition-shadow ${className}`}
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
    "inline-flex items-center justify-center rounded-md font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2";

  const variants = {
    default: "bg-blue-600 text-white hover:bg-blue-700 shadow-sm",
    secondary:
      "bg-gray-100 text-gray-700 hover:bg-gray-200 border border-gray-300",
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

// Metric Card Component
const MetricCard = ({
  title,
  value,
  description,
  icon: Icon,
  trend,
  className = "",
}) => (
  <Card className={className}>
    <CardContent className="p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">{value}</p>
          {description && (
            <p className="text-xs text-gray-500 mt-1">{description}</p>
          )}
          {trend && (
            <div
              className={`flex items-center mt-2 text-xs ${
                trend.value > 0 ? "text-green-600" : "text-red-600"
              }`}
            >
              {trend.value > 0 ? (
                <TrendingUp className="h-3 w-3 mr-1" />
              ) : (
                <TrendingUp className="h-3 w-3 mr-1 transform rotate-180" />
              )}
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

// Mock Data
const mockProperties = [
  {
    id: 1,
    title: "Luxury Sky Villa",
    location: "Mumbai, Maharashtra",
    price: 55000000,
    type: "Apartment",
    status: "Owned",
    date: "2020-03-15",
    currentValue: 62000000,
    yoyGain: 0.127,
    rentalIncome: 180000,
    priceDisplay: "₹5.5 Cr",
    currentValueDisplay: "₹6.2 Cr",
    yoyGainDisplay: "+12.7%",
    rentalIncomeDisplay: "₹1.8 Lac/Mo",
    image:
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=400&h=300&fit=crop",
    beds: 3,
    baths: 3,
    area: "2800 sq ft",
  },
  {
    id: 2,
    title: "Modern Row House",
    location: "Bangalore, Karnataka",
    price: 21000000,
    type: "Row House",
    status: "Viewing Scheduled",
    date: "2023-11-20",
    currentValue: null,
    yoyGain: null,
    rentalIncome: null,
    priceDisplay: "₹2.1 Cr",
    currentValueDisplay: "N/A",
    yoyGainDisplay: "N/A",
    rentalIncomeDisplay: "N/A",
    image:
      "https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=400&h=300&fit=crop",
    beds: 4,
    baths: 3,
    area: "3200 sq ft",
  },
  {
    id: 3,
    title: "Premium Residential Plot",
    location: "Gurgaon, Haryana",
    price: 8500000,
    type: "Plot",
    status: "Saved",
    date: "2024-01-05",
    currentValue: null,
    yoyGain: null,
    rentalIncome: null,
    priceDisplay: "₹85 Lac",
    currentValueDisplay: "N/A",
    yoyGainDisplay: "N/A",
    rentalIncomeDisplay: "N/A",
    image:
      "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=400&h=300&fit=crop",
    beds: null,
    baths: null,
    area: "2400 sq yd",
  },
  {
    id: 4,
    title: "Commercial Space",
    location: "Delhi, NCR",
    price: 32000000,
    type: "Commercial",
    status: "Owned",
    date: "2021-08-12",
    currentValue: 38000000,
    yoyGain: 0.187,
    rentalIncome: 250000,
    priceDisplay: "₹3.2 Cr",
    currentValueDisplay: "₹3.8 Cr",
    yoyGainDisplay: "+18.7%",
    rentalIncomeDisplay: "₹2.5 Lac/Mo",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=400&h=300&fit=crop",
    beds: null,
    baths: null,
    area: "5000 sq ft",
  },
];

const formatCurrency = (amount) => {
  if (!amount && amount !== 0) return "N/A";
  if (amount >= 10000000) return `₹${(amount / 10000000).toFixed(1)} Cr`;
  if (amount >= 100000) return `₹${(amount / 100000).toFixed(1)} Lac`;
  return `₹${amount.toLocaleString("en-IN")}`;
};

// Property Card Component
const PropertyCard = ({ property, onViewDetails }) => {
  const isOwned = property.status === "Owned";

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-all duration-300">
      <div className="relative">
        <img
          src={property.image}
          alt={property.title}
          className="w-full h-48 object-cover"
        />
        <div className="absolute top-3 left-3">
          <Badge
            variant={
              property.status === "Owned"
                ? "success"
                : property.status === "Viewing Scheduled"
                ? "warning"
                : "default"
            }
          >
            {property.status}
          </Badge>
        </div>
        <div className="absolute top-3 right-3">
          <Button variant="ghost" size="sm" className="p-1">
            <Heart className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <CardContent className="p-4">
        <div className="flex justify-between items-start mb-3">
          <div className="flex-1">
            <h3 className="font-semibold text-gray-900 text-lg mb-1">
              {property.title}
            </h3>
            <p className="text-gray-600 text-sm flex items-center">
              <MapPin className="h-3 w-3 mr-1" />
              {property.location}
            </p>
          </div>
          <Badge variant="secondary" className="ml-2">
            {property.type}
          </Badge>
        </div>

        <div className="grid grid-cols-3 gap-2 mb-4 text-center">
          {property.beds && (
            <div className="text-sm text-gray-600">
              <div className="font-semibold text-gray-900">{property.beds}</div>
              <div className="text-xs">Beds</div>
            </div>
          )}
          {property.baths && (
            <div className="text-sm text-gray-600">
              <div className="font-semibold text-gray-900">
                {property.baths}
              </div>
              <div className="text-xs">Baths</div>
            </div>
          )}
          <div className="text-sm text-gray-600">
            <div className="font-semibold text-gray-900">{property.area}</div>
            <div className="text-xs">Area</div>
          </div>
        </div>

        <div className="flex justify-between items-center mb-4">
          <div className="text-lg font-bold text-gray-900">
            {property.priceDisplay}
          </div>
          {isOwned && (
            <div className="text-right">
              <div className="text-sm font-semibold text-green-600">
                {property.yoyGainDisplay}
              </div>
              <div className="text-xs text-gray-500">YOY Gain</div>
            </div>
          )}
        </div>

        {!isOwned && (
          <div className="mb-4 p-3 bg-gray-50 rounded-md text-sm text-gray-600">
            {property.status === "Viewing Scheduled" ? (
              <div className="flex items-center">
                <Clock className="h-4 w-4 mr-2 text-yellow-600" />
                Viewing scheduled for {property.date}
              </div>
            ) : (
              <div className="flex items-center">
                <Zap className="h-4 w-4 mr-2 text-blue-600" />
                Saved to watchlist
              </div>
            )}
          </div>
        )}

        <div className="flex gap-2">
          <Button
            className="flex-1"
            size="sm"
            onClick={() => onViewDetails(property)}
          >
            <Eye className="h-4 w-4 mr-2" />
            View Details
          </Button>
          <Button variant="outline" size="sm" className="p-2">
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

// Main Properties Component
export default function Properties() {
  const [properties, setProperties] = useState(mockProperties);
  const [filterStatus, setFilterStatus] = useState("All");
  const [sortBy, setSortBy] = useState("date");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedProperty, setSelectedProperty] = useState(null);
  const [showModal, setShowModal] = useState(false);

  // Calculate portfolio metrics
  const ownedProperties = properties.filter((p) => p.status === "Owned");
  const totalCurrentValue = ownedProperties.reduce(
    (sum, p) => sum + (p.currentValue || 0),
    0
  );
  const totalInitialValue = ownedProperties.reduce(
    (sum, p) => sum + (p.price || 0),
    0
  );
  const totalGain = totalCurrentValue - totalInitialValue;
  const averageYoyGain =
    ownedProperties.length > 0
      ? ownedProperties.reduce((sum, p) => sum + (p.yoyGain || 0), 0) /
        ownedProperties.length
      : 0;

  // Filter and sort properties
  const filteredProperties = properties
    .filter((property) => {
      const matchesStatus =
        filterStatus === "All" || property.status === filterStatus;
      const matchesSearch =
        property.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        property.location.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesStatus && matchesSearch;
    })
    .sort((a, b) => {
      if (sortBy === "price") return b.price - a.price;
      if (sortBy === "date") return new Date(b.date) - new Date(a.date);
      if (sortBy === "value" && a.currentValue && b.currentValue) {
        return b.currentValue - a.currentValue;
      }
      return 0;
    });

  const handleViewDetails = (property) => {
    setSelectedProperty(property);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedProperty(null);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Property Portfolio</h1>
        <p className="text-gray-600 mt-1">
          Manage and track your real estate investments
        </p>
      </div>

      {/* Portfolio Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <MetricCard
          title="Portfolio Value"
          value={formatCurrency(totalCurrentValue)}
          description="Current market value"
          icon={DollarSign}
        />
        <MetricCard
          title="Total Properties"
          value={properties.length.toString()}
          description="Across all categories"
          icon={Building}
        />
        <MetricCard
          title="Net Gain"
          value={formatCurrency(totalGain)}
          description="Since acquisition"
          icon={TrendingUp}
          trend={{
            value: (averageYoyGain * 100).toFixed(1),
            period: "avg YOY",
          }}
        />
        <MetricCard
          title="Owned Properties"
          value={ownedProperties.length.toString()}
          description="In your portfolio"
          icon={Key}
        />
      </div>

      {/* Controls */}
      <Card className="mb-6">
        <CardContent className="p-4">
          <div className="flex flex-col md:flex-row gap-4 items-center">
            <div className="flex-1 w-full">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search properties..."
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>

            <div className="flex gap-3 w-full md:w-auto">
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="flex-1 md:flex-none border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="All">All Status</option>
                <option value="Owned">Owned</option>
                <option value="Viewing Scheduled">Viewing Scheduled</option>
                <option value="Saved">Saved</option>
              </select>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="flex-1 md:flex-none border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="date">Sort by Date</option>
                <option value="price">Sort by Price</option>
                <option value="value">Sort by Value</option>
              </select>

              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Add Property
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Properties Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {filteredProperties.map((property) => (
          <PropertyCard
            key={property.id}
            property={property}
            onViewDetails={handleViewDetails}
          />
        ))}
      </div>

      {filteredProperties.length === 0 && (
        <Card>
          <CardContent className="p-12 text-center">
            <Building className="h-12 w-12 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              No properties found
            </h3>
            <p className="text-gray-600 mb-4">
              {searchTerm || filterStatus !== "All"
                ? "Try adjusting your search or filter criteria"
                : "Get started by adding your first property"}
            </p>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Add Property
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Property Details Modal */}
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
                    <p className="text-gray-900">{selectedProperty.type}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-600">
                      Status
                    </label>
                    <Badge
                      variant={
                        selectedProperty.status === "Owned"
                          ? "success"
                          : selectedProperty.status === "Viewing Scheduled"
                          ? "warning"
                          : "default"
                      }
                    >
                      {selectedProperty.status}
                    </Badge>
                  </div>
                </div>
                <div className="space-y-3">
                  <div>
                    <label className="text-sm font-medium text-gray-600">
                      Purchase Price
                    </label>
                    <p className="text-gray-900 font-semibold">
                      {selectedProperty.priceDisplay}
                    </p>
                  </div>
                  {selectedProperty.currentValue && (
                    <div>
                      <label className="text-sm font-medium text-gray-600">
                        Current Value
                      </label>
                      <p className="text-gray-900 font-semibold">
                        {selectedProperty.currentValueDisplay}
                      </p>
                    </div>
                  )}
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
    </div>
  );
}

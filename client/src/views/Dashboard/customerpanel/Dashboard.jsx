import React, { useState, useMemo } from "react";
import {
  DollarSign,
  TrendingUp,
  Home,
  Search,
  MapPin,
  Phone,
  Mail,
  Calendar,
  Star,
  ArrowUpRight,
  ArrowDownRight,
  Filter,
} from "lucide-react";
import {
  LineChart,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

// --- Custom Tailwind/Shadcn-like Configuration & Styles ---
// Note: We define HSL values here to mimic Shadcn's CSS variables for Recharts colors.
// This is done via inline style block for a single-file React component environment.
const CustomStyles = () => (
    <>
        <script src="https://cdn.tailwindcss.com"></script>
        <style>
            {`
            @import url('https://fonts.googleapis.com/css2?family=Inter:wght@100..900&display=swap');
            
            :root {
                --background: 0 0% 100%;       /* White background */
                --foreground: 0 0% 0%;         /* Black text */
                --card: 0 0% 95%;              /* Light gray card bg */
                --card-foreground: 0 0% 0%;    /* Black text on card */
                --primary: 262.1 83.3% 57.8%;  /* Violet/Purple */
                --primary-foreground: 0 0% 100%;
                --secondary: 0 0% 90%;         /* Light secondary background */
                --secondary-foreground: 0 0% 0%;
                --muted: 0 0% 90%;             /* Muted gray */
                --muted-foreground: 0 0% 50%;  /* Gray text */
                --accent: 48 96.5% 40%;        /* Yellow/Gold accent for stars */
                --accent-foreground: 0 0% 0%;
                --border: 0 0% 85%;            /* Light gray border */
                --success: 142.1 76.2% 36.3%;  /* Green */
                --danger: 0 72.2% 50.6%;       /* Red */
                --info: 217.2 91.2% 59.8%;     /* Blue */

                /* Chart Colors */
                --chart-1: 262.1 83.3% 57.8%;  /* Violet (Primary) */
                --chart-2: 142.1 76.2% 36.3%;  /* Green (Success) */
                --chart-3: 48 96.5% 40%;       /* Yellow (Accent) */
                --chart-4: 0 72.2% 50.6%;      /* Red (Danger) */
            }

            .bg-background { background-color: hsl(var(--background)); }
            .text-foreground { color: hsl(var(--foreground)); }
            .bg-card { background-color: hsl(var(--card)); }
            .border-border { border-color: hsl(var(--border)); }
            .text-primary { color: hsl(var(--primary)); }
            .bg-primary { background-color: hsl(var(--primary)); }
            .text-muted-foreground { color: hsl(var(--muted-foreground)); }
            .text-success { color: hsl(var(--success)); }
            .text-info { color: hsl(var(--info)); }
            .text-accent { color: hsl(var(--accent)); }
            .bg-accent { background-color: hsl(var(--accent)); }
            
            body {
                font-family: 'Inter', sans-serif;
            }
            `}
        </style>
    </>
);


// --- Mock Data ---
const userData = {
  name: "Aditya S.",
  portfolioValue: 55000000,
  monthlyChange: 8.5,
  totalProperties: 4,
  activeListings: 2,
  savedProperties: 12,
  viewsThisMonth: 1248,
};

const portfolioData = [
  { month: "Jan", value: 48 },
  { month: "Feb", value: 49.5 },
  { month: "Mar", value: 51 },
  { month: "Apr", value: 52.2 },
  { month: "May", value: 53.8 },
  { month: "Jun", value: 55 },
];

const propertyTypeData = [
  { name: "Residential", value: 45, color: `hsl(var(--chart-1))` },
  { name: "Commercial", value: 30, color: `hsl(var(--chart-2))` },
  { name: "Land", value: 15, color: `hsl(var(--chart-3))` },
  { name: "Industrial", value: 10, color: `hsl(var(--chart-4))` },
];

const marketTrends = [
  { area: "Mumbai", avgPrice: 18500, growth: 12.5 },
  { area: "Bangalore", avgPrice: 9200, growth: 15.8 },
  { area: "Gurgaon", avgPrice: 11000, growth: 8.2 },
  { area: "Pune", avgPrice: 7800, growth: 11.3 },
  { area: "Goa", avgPrice: 14200, growth: 9.7 },
];

const properties = [
  { id: 1, title: "Luxury Sky Villa", location: "Bandra West, Mumbai", price: 55000000, type: "Buy", status: "Owned", bedrooms: 4, bathrooms: 3, area: 2850, image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80" },
  { id: 2, title: "Modern Row House", location: "Whitefield, Bangalore", price: 21000000, type: "Buy", status: "Viewing", bedrooms: 3, bathrooms: 2, area: 1850, image: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=800&q=80" },
  { id: 3, title: "Premium Residential Plot", location: "Sector 42, Gurgaon", price: 8500000, type: "Sell", status: "Listed", bedrooms: null, bathrooms: null, area: 3600, image: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=800&q=80" },
  { id: 4, title: "Beachfront Villa", location: "Candolim, Goa", price: 68000000, type: "Buy", status: "Owned", bedrooms: 5, bathrooms: 4, area: 4200, image: "https://images.unsplash.com/photo-1618221610026-57b6d12c6e9d?auto=format&fit=crop&w=800&q=80" },
  { id: 5, title: "Downtown Apartment", location: "Koramangala, Bangalore", price: 12500000, type: "Rent", status: "Available", bedrooms: 2, bathrooms: 2, area: 1200, image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80" },
  { id: 6, title: "Penthouse Suite", location: "Lower Parel, Mumbai", price: 85000000, type: "Buy", status: "Negotiating", bedrooms: 4, bathrooms: 4, area: 3500, image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80" },
];

const brokers = [
  { id: 1, name: "Rajesh Kumar", specialty: "Luxury Residential", rating: 4.8, deals: 127, phone: "+91 98765 43210", email: "rajesh.k@realty.com", image: "https://randomuser.me/api/portraits/men/45.jpg" },
  { id: 2, name: "Priya Sharma", specialty: "Commercial Properties", rating: 4.9, deals: 94, phone: "+91 98765 43211", email: "priya.s@realty.com", image: "https://randomuser.me/api/portraits/women/68.jpg" },
  { id: 3, name: "Amit Patel", specialty: "Land & Plots", rating: 4.7, deals: 156, phone: "+91 98765 43212", email: "amit.p@realty.com", image: "https://randomuser.me/api/portraits/men/62.jpg" },
];

const recentActivities = [
  { id: 1, type: "viewing", property: "Modern Row House", date: "2 hours ago", status: "scheduled" },
  { id: 2, type: "offer", property: "Penthouse Suite", date: "5 hours ago", status: "pending" },
  { id: 3, type: "saved", property: "Downtown Apartment", date: "1 day ago", status: "completed" },
  { id: 4, type: "contact", broker: "Rajesh Kumar", date: "2 days ago", status: "completed" },
];

// --- Custom Components (Shadcn Replacements) ---

const Card = ({ children, className = "" }) => (
  <div className={`bg-card text-card-foreground rounded-xl border border-border shadow-sm ${className}`}>
    {children}
  </div>
);

const CardHeader = ({ children, className = "" }) => <div className={`flex flex-col space-y-1.5 p-6 ${className}`}>{children}</div>;
const CardTitle = ({ children, className = "" }) => <h3 className={`text-2xl font-semibold leading-none tracking-tight ${className}`}>{children}</h3>;
const CardDescription = ({ children, className = "" }) => <p className={`text-sm text-muted-foreground ${className}`}>{children}</p>;
const CardContent = ({ children, className = "" }) => <div className={`p-6 pt-0 ${className}`}>{children}</div>;

const Input = ({ className = "", ...props }) => (
  <input
    className={`flex h-10 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
    {...props}
  />
);

const Button = ({ children, className = "", variant = "default", size = "default", onClick, ...props }) => {
  let baseClasses = "inline-flex items-center justify-center whitespace-nowrap rounded-lg text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50";
  let sizeClasses = {
    default: "h-10 px-4 py-2",
    sm: "h-9 rounded-lg px-3",
    lg: "h-11 rounded-lg px-8",
    icon: "h-10 w-10",
  }[size] || "h-10 px-4 py-2";

  let variantClasses = {
    default: "bg-primary text-primary-foreground shadow hover:bg-primary/90",
    secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
    outline: "border border-border bg-background hover:bg-muted/50 hover:text-foreground",
    ghost: "hover:bg-accent hover:text-accent-foreground",
  }[variant] || "bg-primary text-primary-foreground shadow hover:bg-primary/90";

  return (
    <button onClick={onClick} className={`${baseClasses} ${sizeClasses} ${variantClasses} ${className}`} {...props}>
      {children}
    </button>
  );
};

const Badge = ({ children, className = "", variant = "default" }) => {
  let variantClasses = {
    default: "bg-primary text-primary-foreground hover:bg-primary/80 border-transparent",
    secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80 border-transparent",
    outline: "text-foreground border border-border",
    accent: "bg-accent text-accent-foreground border-transparent",
  }[variant] || "bg-primary text-primary-foreground border-transparent";

  return (
    <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 ${variantClasses} ${className}`}>
      {children}
    </span>
  );
};

// Simplified Tabs implementation
const TabsList = ({ children, className = "" }) => <div className={`inline-flex h-10 items-center justify-center rounded-lg bg-muted p-1 text-muted-foreground ${className}`}>{children}</div>;
const TabsTrigger = ({ children, className = "", active, onClick, value }) => (
    <button
        onClick={() => onClick(value)}
        className={`inline-flex items-center justify-center whitespace-nowrap rounded-md px-3 py-1.5 text-sm font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 ${
            active ? "bg-background text-foreground shadow-sm" : "hover:text-foreground/80"
        } ${className}`}
    >
        {children}
    </button>
);
const TabsContent = ({ children, className = "", active }) => (
    <div className={`mt-2 ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${className}`} style={{ display: active ? 'block' : 'none' }}>
        {children}
    </div>
);

// Simplified Avatar
const Avatar = ({ children, className = "" }) => <div className={`relative flex h-10 w-10 shrink-0 overflow-hidden rounded-full ${className}`}>{children}</div>;
const AvatarImage = ({ src, alt, className = "", ...props }) => <img src={src} alt={alt} className={`aspect-square h-full w-full ${className}`} onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/40x40/27272a/9CA3AF?text=AS"; }} {...props} />;
const AvatarFallback = ({ children, className = "" }) => <div className={`flex h-full w-full items-center justify-center rounded-full bg-muted ${className}`}>{children}</div>;


// --- Main Dashboard Component ---

const PropertyDashboard = () => {
  const [activeTab, setActiveTab] = useState("properties");
  const [filterType, setFilterType] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");

  const formatCurrency = (amount) => {
    if (amount >= 10000000) return `₹${(amount / 10000000).toFixed(1)} Cr`;
    if (amount >= 100000) return `₹${(amount / 100000).toFixed(1)} Lac`;
    return `₹${amount.toLocaleString("en-IN")}`;
  };

  const filteredProperties = useMemo(() => {
    return properties
      .filter((p) => filterType === "All" || p.type === filterType)
      .filter((p) =>
        p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.location.toLowerCase().includes(searchTerm.toLowerCase())
      );
  }, [filterType, searchTerm]);

  return (
    <div className="min-h-screen bg-background p-4 md:p-6 lg:p-8">
        <CustomStyles />
        
        {/* Header */}
        <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
                Welcome back, <span className="text-primary">{userData.name}</span>
            </h1>
            <p className="text-muted-foreground">Track and manage your property portfolio</p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-8">
            {/* Portfolio Value Card */}
            <Card className="hover:shadow-lg transition-shadow">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <p className="text-sm font-medium text-muted-foreground">Portfolio Value</p>
                    <DollarSign className="h-4 w-4 text-primary" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold text-foreground">{formatCurrency(userData.portfolioValue)}</div>
                    <p className="text-xs text-success flex items-center mt-1">
                        <ArrowUpRight className="h-3 w-3 mr-1" />
                        +{userData.monthlyChange}% from last month
                    </p>
                </CardContent>
            </Card>

            {/* Total Properties Card */}
            <Card className="hover:shadow-lg transition-shadow">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <p className="text-sm font-medium text-muted-foreground">Total Properties</p>
                    <Home className="h-4 w-4 text-info" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold text-foreground">{userData.totalProperties}</div>
                    <p className="text-xs text-muted-foreground mt-1">{userData.activeListings} active listings</p>
                </CardContent>
            </Card>

            {/* Saved Properties Card */}
            <Card className="hover:shadow-lg transition-shadow">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <p className="text-sm font-medium text-muted-foreground">Saved Properties</p>
                    <Star className="h-4 w-4 text-accent" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold text-foreground">{userData.savedProperties}</div>
                    <p className="text-xs text-muted-foreground mt-1">Across all categories</p>
                </CardContent>
            </Card>

            {/* Profile Views Card */}
            <Card className="hover:shadow-lg transition-shadow">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <p className="text-sm font-medium text-muted-foreground">Profile Views</p>
                    <TrendingUp className="h-4 w-4 text-success" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold text-foreground">{userData.viewsThisMonth.toLocaleString()}</div>
                    <p className="text-xs text-muted-foreground mt-1">This month</p>
                </CardContent>
            </Card>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            <Card>
                <CardHeader>
                    <CardTitle>Portfolio Growth</CardTitle>
                    <CardDescription>Last 6 months performance</CardDescription>
                </CardHeader>
                <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                        <AreaChart data={portfolioData} margin={{ top: 10, right: 30, left: -20, bottom: 0 }}>
                            <defs>
                                <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.4}/>
                                    <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                            <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" tickLine={false} />
                            <YAxis stroke="hsl(var(--muted-foreground))" tickLine={false} />
                            <Tooltip
                                contentStyle={{
                                    backgroundColor: "hsl(var(--card))",
                                    border: "1px solid hsl(var(--border))",
                                    borderRadius: "8px",
                                    padding: "8px",
                                    fontSize: "12px",
                                    color: "hsl(var(--foreground))"
                                }}
                                formatter={(value) => [`${value} Cr`, "Value (₹)"]}
                            />
                            <Area type="monotone" dataKey="value" stroke="hsl(var(--primary))" fillOpacity={1} fill="url(#colorValue)" strokeWidth={2} />
                        </AreaChart>
                    </ResponsiveContainer>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Property Distribution</CardTitle>
                    <CardDescription>By property type</CardDescription>
                </CardHeader>
                <CardContent className="flex items-center justify-center">
                    <ResponsiveContainer width="100%" height={300}>
                        <PieChart>
                            <Pie
                                data={propertyTypeData}
                                cx="50%"
                                cy="50%"
                                labelLine={false}
                                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                                outerRadius={100}
                                dataKey="value"
                            >
                                {propertyTypeData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={entry.color} />
                                ))}
                            </Pie>
                            <Tooltip
                                contentStyle={{
                                    backgroundColor: "hsl(var(--card))",
                                    border: "1px solid hsl(var(--border))",
                                    borderRadius: "8px",
                                    padding: "8px",
                                    fontSize: "12px",
                                    color: "hsl(var(--foreground))"
                                }}
                                formatter={(value, name, props) => [`${value}%`, props.payload.name]}
                            />
                            <Legend layout="vertical" align="right" verticalAlign="middle" wrapperStyle={{ fontSize: '12px', color: 'hsl(var(--muted-foreground))' }} />
                        </PieChart>
                    </ResponsiveContainer>
                </CardContent>
            </Card>
        </div>

        {/* Market Trends */}
        <Card className="mb-8">
            <CardHeader>
                <CardTitle>Market Trends</CardTitle>
                <CardDescription>Average price per sq.ft and growth rate by area</CardDescription>
            </CardHeader>
            <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={marketTrends} margin={{ top: 5, right: 30, left: -20, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                        <XAxis dataKey="area" stroke="hsl(var(--muted-foreground))" tickLine={false} />
                        <YAxis yAxisId="left" stroke="hsl(var(--muted-foreground))" tickLine={false} />
                        <YAxis yAxisId="right" orientation="right" stroke="hsl(var(--muted-foreground))" tickLine={false} />
                        <Tooltip
                            contentStyle={{
                                backgroundColor: "hsl(var(--card))",
                                border: "1px solid hsl(var(--border))",
                                borderRadius: "8px",
                                padding: "8px",
                                fontSize: "12px",
                                color: "hsl(var(--foreground))"
                            }}
                            formatter={(value, name) => {
                                if (name === "Avg Price/sq.ft (₹)") return [`₹${value.toLocaleString()}`, name];
                                return [`${value}%`, name];
                            }}
                        />
                        <Legend wrapperStyle={{ fontSize: '12px', color: 'hsl(var(--muted-foreground))' }} />
                        <Bar yAxisId="left" dataKey="avgPrice" fill="hsl(var(--chart-1))" name="Avg Price/sq.ft (₹)" radius={[6, 6, 0, 0]} />
                        <Bar yAxisId="right" dataKey="growth" fill="hsl(var(--chart-2))" name="Growth (%)" radius={[6, 6, 0, 0]} />
                    </BarChart>
                </ResponsiveContainer>
            </CardContent>
        </Card>

        {/* Main Content Tabs */}
        <div className="space-y-6">
            <TabsList className="grid w-full grid-cols-3 lg:w-auto">
                <TabsTrigger value="properties" active={activeTab === "properties"} onClick={setActiveTab}>Properties</TabsTrigger>
                <TabsTrigger value="brokers" active={activeTab === "brokers"} onClick={setActiveTab}>Brokers</TabsTrigger>
                <TabsTrigger value="activity" active={activeTab === "activity"} onClick={setActiveTab}>Activity</TabsTrigger>
            </TabsList>

            {/* Properties Tab Content */}
            <TabsContent value="properties" active={activeTab === "properties"} className="space-y-6">
                {/* Search and Filters */}
                <div className="flex flex-col md:flex-row gap-4">
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                            placeholder="Search properties by name or location..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="pl-10"
                        />
                    </div>
                    <div className="flex gap-2 overflow-x-auto pb-2">
                        {["All", "Buy", "Sell", "Rent"].map((type) => (
                            <Button
                                key={type}
                                variant={filterType === type ? "default" : "outline"}
                                onClick={() => setFilterType(type)}
                                size="sm"
                                className="whitespace-nowrap"
                            >
                                {type}
                            </Button>
                        ))}
                    </div>
                </div>

                {/* Property Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredProperties.map((property) => (
                        <Card key={property.id} className="overflow-hidden hover:shadow-xl transition-all duration-300 group">
                            <div className="relative h-48 overflow-hidden">
                                <img
                                    src={property.image}
                                    alt={property.title}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                                    onError={(e) => { e.target.onerror = null; e.target.src = `https://placehold.co/800x400/27272a/9CA3AF?text=${property.type}`; }}
                                />
                                <Badge
                                    className="absolute top-3 right-3"
                                    variant={
                                        property.status === "Owned" ? "default" :
                                        property.status === "Viewing" ? "secondary" :
                                        property.status === "Listed" ? "outline" :
                                        "secondary"
                                    }
                                >
                                    {property.status}
                                </Badge>
                                <Badge className="absolute top-3 left-3" variant="accent">
                                    {property.type}
                                </Badge>
                            </div>
                            <CardContent className="p-5">
                                <h3 className="font-bold text-lg mb-2 text-foreground">{property.title}</h3>
                                <p className="text-sm text-muted-foreground flex items-center mb-3">
                                    <MapPin className="h-4 w-4 mr-1 text-primary" />
                                    {property.location}
                                </p>
                                <div className="flex items-center justify-between mb-3">
                                    <span className="text-2xl font-bold text-primary">{formatCurrency(property.price)}</span>
                                </div>
                                {property.bedrooms && (
                                    <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                                        <span>{property.bedrooms} BHK</span>
                                        <span>•</span>
                                        <span>{property.bathrooms} Bath</span>
                                        <span>•</span>
                                        <span>{property.area} sq.ft</span>
                                    </div>
                                )}
                                <Button variant="outline" className="w-full">
                                    View Details
                                </Button>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </TabsContent>

            {/* Brokers Tab Content */}
            <TabsContent value="brokers" active={activeTab === "brokers"} className="space-y-6">
                <Card>
                    <CardHeader>
                        <CardTitle>Connect with Top Brokers</CardTitle>
                        <CardDescription>Verified real estate professionals to help you</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {brokers.map((broker) => (
                                <Card key={broker.id} className="hover:shadow-lg transition-shadow">
                                    <CardContent className="p-6">
                                        <div className="flex flex-col items-center text-center">
                                            <Avatar className="h-20 w-20 mb-4">
                                                <AvatarImage src={broker.image} alt={broker.name} />
                                                <AvatarFallback>{broker.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                                            </Avatar>
                                            <h3 className="font-bold text-lg mb-1">{broker.name}</h3>
                                            <p className="text-sm text-muted-foreground mb-2">{broker.specialty}</p>
                                            <div className="flex items-center gap-1 mb-3">
                                                <Star className="h-4 w-4 fill-accent text-accent" />
                                                <span className="font-semibold text-foreground">{broker.rating}</span>
                                                <span className="text-sm text-muted-foreground">({broker.deals} deals)</span>
                                            </div>
                                            <div className="space-y-2 w-full mb-4">
                                                <div className="flex items-center gap-2 text-sm text-muted-foreground justify-center">
                                                    <Phone className="h-4 w-4" />
                                                    <span>{broker.phone}</span>
                                                </div>
                                                <div className="flex items-center gap-2 text-sm text-muted-foreground justify-center">
                                                    <Mail className="h-4 w-4" />
                                                    <span className="truncate">{broker.email}</span>
                                                </div>
                                            </div>
                                            <div className="flex gap-2 w-full">
                                                <Button variant="default" className="flex-1" size="sm">
                                                    <Phone className="h-4 w-4 mr-1" />
                                                    Call
                                                </Button>
                                                <Button variant="outline" className="flex-1" size="sm">
                                                    <Mail className="h-4 w-4 mr-1" />
                                                    Email
                                                </Button>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </TabsContent>

            {/* Activity Tab Content */}
            <TabsContent value="activity" active={activeTab === "activity"} className="space-y-6">
                <Card>
                    <CardHeader>
                        <CardTitle>Recent Activity</CardTitle>
                        <CardDescription>Your latest interactions and updates</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {recentActivities.map((activity) => (
                                <div 
                                    key={activity.id} 
                                    className="flex items-center justify-between p-4 border-b border-border last:border-b-0 hover:bg-muted/50 rounded-xl transition-colors"
                                >
                                    <div className="flex items-center space-x-4">
                                        {/* Icon based on activity type */}
                                        <div className={`p-2 rounded-full ${activity.type === 'offer' ? 'bg-primary/10 text-primary' : activity.type === 'viewing' ? 'bg-info/10 text-info' : activity.type === 'saved' ? 'bg-accent/10 text-accent' : 'bg-success/10 text-success'}`}>
                                            {activity.type === 'offer' && <DollarSign className="h-5 w-5" />}
                                            {activity.type === 'viewing' && <Calendar className="h-5 w-5" />}
                                            {activity.type === 'saved' && <Star className="h-5 w-5" />}
                                            {activity.type === 'contact' && <Phone className="h-5 w-5" />}
                                        </div>
                                        {/* Description */}
                                        <div>
                                            <p className="font-semibold text-foreground capitalize">
                                                {activity.type} {activity.property ? "on property" : "with broker"}
                                            </p>
                                            <p className="text-sm text-muted-foreground">
                                                {activity.property || activity.broker}
                                            </p>
                                        </div>
                                    </div>
                                    {/* Status and Date */}
                                    <div className="text-right">
                                        <Badge 
                                            variant={activity.status === 'scheduled' || activity.status === 'pending' ? 'secondary' : 'default'}
                                            className="mb-1"
                                        >
                                            {activity.status}
                                        </Badge>
                                        <p className="text-xs text-muted-foreground">{activity.date}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </TabsContent>
        </div>
    </div>
  );
};

// Rename and export the main component as App for compliance
const App = PropertyDashboard;

export default App;

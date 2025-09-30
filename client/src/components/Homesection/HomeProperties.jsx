import React from "react";
import {
  BedDouble,
  Bath,
  Ruler,
  MapPin,
  ArrowRight,
  UserCheck, // New icon for the agent feature
} from "lucide-react";

// Mock data with new, high-quality image concepts
const mockProperties = [
  {
    id: 1,
    title: "The Zenith Penthouse",
    location: "Mumbai, Bandra West",
    price: "₹ 7.8 Cr",
    type: "Premium Apt",
    // Image URL maintained for high quality visual concept
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w0NTUyNTZ8MHwxfHNlYXJjaHwxfHxmdXJuaXNoZWQlMjBhcGFydG1lbnR8ZW58MHx8fHwxNzEyNzQ4MzE3fDA&ixlib=rb-4.0.3&q=80&w=1080", 
    beds: 4, baths: 4, area: "4500 sqft",
  },
  {
    id: 2,
    title: "Lakeside Eco Retreat",
    location: "Bangalore, Sarjapur Road",
    price: "₹ 3.1 Cr",
    type: "Farm Villa",
    // Image URL maintained for high quality visual concept
    image: "https://images.unsplash.com/photo-1570129477487-41481d69d187?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w0NTUyNTZ8MHwxfHNlYXJjaHwxfHxleHRlcmlvciUyMGhvdXNlfGVufDB8fHx8MTcxMjc0ODM1OXww&ixlib=rb-4.0.3&q=80&w=1080", 
    beds: 5, baths: 5, area: "6200 sqft",
  },
  {
    id: 3,
    title: "Prime Commercial Land",
    location: "Gurgaon, Cyber Hub Zone",
    price: "₹ 15.0 Cr",
    type: "Investment",
    // Image URL maintained for high quality visual concept
    image: "https://images.unsplash.com/photo-1549419149-a2e6f4a8e244?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w0NTUyNTZ8MHwxfHNlYXJjaHwxfHxkZXNlcnQlMjB2aWV3fGVufDB8fHx8MTcxMjc0ODQyNnww&ixlib=rb-4.0.3&q=80&w=1080", 
    beds: 0, baths: 0, area: "10,000 sqft",
  },
];

// New color palette: Warm Gold/Orange for a luxurious feel
const PRIMARY_COLOR_CLASSES = "text-amber-500";
const PRIMARY_BG_CLASSES = "bg-amber-500 hover:bg-amber-600";

/**
 * PropertyCard component with innovative details overlay on hover.
 */
const PropertyCard = ({ property, index }) => (
  <div
    key={property.id}
    style={{ transitionDelay: `${index * 75}ms` }}
    // Card styling: Increased shadow, dark mode details
    className="bg-gray-100 rounded-3xl overflow-hidden shadow-2xl group 
               hover:shadow-amber-500/50 hover:scale-[1.02] 
               transition-all duration-700 cursor-pointer 
               opacity-0 animate-fadeIn relative"
  >
    {/* Property Image Container */}
    <div className="relative overflow-hidden">
        <img 
            src={property.image} 
            alt={property.title} 
            // Image scales up on hover for a dynamic effect
            className="w-full h-96 object-cover group-hover:scale-110 transition-transform duration-700" 
            onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/400x300/1F2937/FCD34D?text=Image+Unavailable"; }}
        />
        
        {/* Always Visible Price & Type Badge */}
        <div className="absolute top-0 inset-x-0 flex justify-between p-6">
            <span className="text-4xl font-extrabold text-white drop-shadow-lg">{property.price}</span>
            <span className={`text-sm font-semibold px-4 py-1 rounded-full ${PRIMARY_BG_CLASSES} text-white shadow-md`}>{property.type}</span>
        </div>

        {/* DETAILS OVERLAY (The Animation) */}
        <div 
          // Changed background to light gray/transparent and updated internal text colors
          className="absolute inset-x-0 bottom-0 bg-gray-100/90 backdrop-blur-sm p-6 
                     transform translate-y-full group-hover:translate-y-0 
                     transition-transform duration-500 ease-in-out"
        >
          <h3 className="text-3xl font-bold text-gray-900 mb-2">{property.title}</h3>
          <p className="text-md text-gray-600 flex items-center mb-4">
            <MapPin size={18} className="mr-2 text-amber-500" />
            {property.location}
          </p>
          
          {/* Specs */}
          <div className="flex items-center gap-6 text-base text-gray-800 pt-4 border-t border-gray-300">
            {property.beds > 0 && (
                <span className="flex items-center gap-2">
                    <BedDouble size={20} className={PRIMARY_COLOR_CLASSES} /> {property.beds} Beds
                </span>
            )}
            {property.baths > 0 && (
                <span className="flex items-center gap-2">
                    <Bath size={20} className={PRIMARY_COLOR_CLASSES} /> {property.baths} Baths
                </span>
            )}
            <span className="flex items-center gap-2 text-gray-600">
                <Ruler size={20} className="text-gray-500" /> {property.area}
            </span>
          </div>
          
          <button 
            onClick={() => console.log(`Viewing details for ${property.title}`)}
            className={`mt-6 w-full py-3 rounded-xl font-bold text-lg text-gray-900 ${PRIMARY_BG_CLASSES} transition duration-300`}
          >
            Request Brochure
          </button>
        </div>
    </div>
  </div>
);

// Main Component
const HomeProperties = React.forwardRef((props, ref) => {
  return (
    <section
      ref={ref}
      // Dark background for a premium, contrasting look
      className="w-full min-h-screen bg-gray-900 py-24 scroll-mt-20 flex flex-col justify-center items-center relative"
    >
        {/* Custom keyframes for load animation */}
        <style jsx="true">{`
            @keyframes fadeIn {
                from { opacity: 0; transform: translateY(20px); }
                to { opacity: 1; transform: translateY(0); }
            }
            .animate-fadeIn {
                animation: fadeIn 0.8s ease-out forwards;
            }
        `}</style>
      
      {/* Added md:pl-28 for sidebar clearance */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full md:pl-28 transition-all">
        
        {/* Header Section */}
        <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-extrabold mb-3 text-white">
                Signature <span className={PRIMARY_COLOR_CLASSES}>Portfolio</span>
            </h2>
            <p className="text-lg text-gray-400 mb-12 text-center max-w-4xl mx-auto">
                Discover our hand-picked selection of luxury estates, investment plots, and commercial opportunities with integrated expert support.
            </p>
        </div>
        
        {/* Main Content Grid: Properties (3 columns) and Agent Feature (1 column) */}
        <div className="grid lg:grid-cols-4 gap-10">
            {/* 3/4 Width for Property Cards */}
            <div className="lg:col-span-3 grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                {mockProperties.map((property, index) => (
                    <PropertyCard key={property.id} property={property} index={index} />
                ))}
            </div>

            {/* 1/4 Width for Merged Feature: Featured Agent */}
            <div className="lg:col-span-1 bg-amber-500/10 rounded-3xl p-8 flex flex-col justify-between shadow-xl border border-amber-500/20">
                <div className="text-center">
                    <UserCheck size={48} className="text-amber-500 mx-auto mb-6" />
                    <h3 className="text-2xl font-bold text-white mb-2">
                        Meet Your Expert
                    </h3>
                    <p className="text-gray-400 text-sm">
                        Connect with **Anya Sharma**, our top luxury advisor, for personalized insights and exclusive off-market listings.
                    </p>
                    <div className="mt-6">
                        {/* Agent Profile Mock */}
                        <div className="w-20 h-20 bg-gray-700 rounded-full mx-auto mb-3 border-4 border-amber-500/50" 
                             style={{backgroundImage: "url(https://placehold.co/80x80/292524/ffffff?text=AS)", backgroundSize: 'cover'}}>
                        </div>
                        <p className="text-white font-semibold">Anya Sharma</p>
                        <p className="text-amber-500 text-xs">Principal Broker</p>
                    </div>
                </div>
                
                <button 
                    onClick={() => console.log('CTA: Connect with Agent')}
                    className={`mt-8 w-full py-3 rounded-full font-bold text-gray-900 ${PRIMARY_BG_CLASSES} transition duration-300`}
                >
                    Book Consultation
                </button>
            </div>
        </div>
        
        {/* Central CTA Area */}
        <div className="text-center mt-20 pt-10 border-t border-gray-700">
            <button 
                onClick={() => console.log('CTA: View All Listings')}
                className={`inline-flex items-center gap-3 px-12 py-4 rounded-full font-bold text-gray-900 text-xl 
                            ${PRIMARY_BG_CLASSES} shadow-xl shadow-amber-500/40 
                            transform hover:scale-[1.03] transition-all duration-300`}
            >
                View All Listings <ArrowRight size={24} />
            </button>
        </div>
      </div>
    </section>
  );
});

export default HomeProperties;

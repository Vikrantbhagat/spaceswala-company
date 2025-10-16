import React from 'react';
import { Bed, Bath, LayoutGrid, Building2, Calendar, MapPin, Loader, TrendingUp } from 'lucide-react'; // Example icons

const PropertyListingCard = ({ data }) => {
    // Destructure data for easy access, using default values where possible
    const {
        rent = '₹15,000',
        bhk = 3,
        bath = 3,
        balconies = 2,
        furnishing = 'Unfurnished',
        developer = 'Jhala Group',
        project = 'Jhala Manjri Green Annexe',
        address = '3 BHK Flat 1300 Sq-ft For Rent in Jhala Manjri Green Annexe, Manjri, Pune',
        carpetArea = 900,
        carpetAreaRate = 17,
        floor = '3(Out of 4 Floors)',
        status = 'Immediately',
        age = 'Less than 5 years',
        lastContact = '1 day ago',
        imageUrl = 'path-to-main-image.jpg', // Replace with a specific image from your project
    } = data;

    return (
        <div className="max-w-4xl mx-auto p-4 bg-white rounded-lg shadow-lg border border-gray-200">
            {/* TOP HEADER SECTION */}
            <div className="flex justify-between items-center mb-4">
                <div className="flex flex-col">
                    <h1 className="text-3xl font-bold text-black">{rent}</h1>
                    <div className="flex items-center text-sm">
                        <span className="text-red-500 mr-1">Validate Market Price with</span>
                        <TrendingUp className="w-4 h-4 text-red-500 mr-1" />
                        <span className="text-red-500 font-medium">PropWorth</span>
                    </div>
                </div>
                <button className="text-gray-400 hover:text-gray-600">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h.01M12 12h.01M19 12h.01" />
                    </svg>
                </button>
            </div>

            {/* ADDRESS AND MAP LINK */}
            <div className="text-md text-gray-700 mb-4">
                <span className="font-semibold">{address.split(',')[0]}</span>,
                <span className="text-blue-600 hover:underline cursor-pointer ml-1">{address.split(',').slice(1).join(',').trim()}</span>
                <span className="text-blue-600 hover:underline cursor-pointer ml-4">View on map</span>
            </div>

            {/* MAIN CONTENT GRID */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                
                {/* 1. IMAGE GALLERY */}
                <div className="md:col-span-1">
                    <img 
                        src={imageUrl} 
                        alt="Property Main View" 
                        className="w-full h-auto object-cover rounded-md mb-2" 
                    />
                    <div className="flex space-x-2">
                        {/* Thumbnails (Placeholder structure) */}
                        <img src="path-to-thumb1.jpg" alt="Thumb 1" className="w-1/3 h-16 object-cover rounded-md border border-gray-300" />
                        <img src="path-to-thumb2.jpg" alt="Thumb 2" className="w-1/3 h-16 object-cover rounded-md border border-gray-300" />
                        <div className="w-1/3 h-16 flex items-center justify-center bg-gray-100 rounded-md text-sm text-gray-500 border border-gray-300 cursor-pointer">
                            +42 Photos
                        </div>
                    </div>
                </div>

                {/* 2. SPECIFICATION DETAILS */}
                <div className="md:col-span-2 space-y-4">
                    
                    {/* TOP FEATURE BADGES */}
                    <div className="flex space-x-3 p-3 bg-gray-50 rounded-md border border-gray-200">
                        <div className="flex items-center space-x-1 p-2 bg-white rounded-md border border-gray-300">
                            <Bed className="w-4 h-4 text-gray-700" />
                            <span className="text-sm text-gray-700">{bhk} Beds</span>
                        </div>
                        <div className="flex items-center space-x-1 p-2 bg-white rounded-md border border-gray-300">
                            <Bath className="w-4 h-4 text-gray-700" />
                            <span className="text-sm text-gray-700">{bath} Baths</span>
                        </div>
                        <div className="flex items-center space-x-1 p-2 bg-white rounded-md border border-gray-300">
                            <LayoutGrid className="w-4 h-4 text-gray-700" />
                            <span className="text-sm text-gray-700">{balconies} Balconies</span>
                        </div>
                        <div className="flex items-center space-x-1 p-2 bg-white rounded-md border border-gray-300">
                            <span className="text-sm text-gray-700">{furnishing}</span>
                        </div>
                    </div>

                    {/* DETAILED SPECS GRID */}
                    <div className="grid grid-cols-3 gap-4 text-sm">
                        {/* Helper function to render a spec item */}
                        {({ label, value, subtext }) => (
                            <div className="flex flex-col">
                                <span className="text-gray-500">{label}</span>
                                <span className="font-semibold text-gray-900">{value}</span>
                                {subtext && <span className="text-xs text-gray-500">{subtext}</span>}
                            </div>
                        )}

                        {/* Row 1 */}
                        <div className="flex flex-col">
                            <span className="text-gray-500">Carpet Area</span>
                            <span className="font-semibold text-gray-900">{carpetArea} sqft</span>
                            <span className="text-xs text-gray-500">₹{carpetAreaRate}/sqft</span>
                        </div>
                        <div className="flex flex-col">
                            <span className="text-gray-500">Developer</span>
                            <span className="font-semibold text-blue-600 hover:underline cursor-pointer">{developer}</span>
                        </div>
                        <div className="flex flex-col">
                            <span className="text-gray-500">Project</span>
                            <span className="font-semibold text-blue-600 hover:underline cursor-pointer">{project}</span>
                        </div>

                        {/* Row 2 */}
                        <div className="flex flex-col">
                            <span className="text-gray-500">Floor</span>
                            <span className="font-semibold text-gray-900">{floor}</span>
                        </div>
                        <div className="flex flex-col">
                            <span className="text-gray-500">Status</span>
                            <span className="font-semibold text-gray-900">{status}</span>
                        </div>
                        <div className="flex flex-col">
                            <span className="text-gray-500">Furnished Status</span>
                            <span className="font-semibold text-gray-900">{furnishing}</span>
                        </div>

                        {/* Row 3 */}
                        <div className="flex flex-col">
                            <span className="text-gray-500">Age of Construction</span>
                            <span className="font-semibold text-gray-900">{age}</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* BOTTOM ACTION BAR */}
            <div className="flex justify-between items-center mt-6 pt-4 border-t border-gray-200">
                <div className="flex space-x-4">
                    <button className="bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-6 rounded-md shadow-md transition-colors">
                        Contact Owner
                    </button>
                    <button className="border border-red-600 text-red-600 hover:bg-red-50 font-semibold py-2 px-6 rounded-md transition-colors">
                        Check Availability
                    </button>
                </div>
                <div className="flex items-center text-sm text-gray-500">
                    <Calendar className="w-4 h-4 mr-1" />
                    <span>Last contact made {lastContact}</span>
                </div>
            </div>
        </div>
    );
};

// Example usage in your main application
const App = () => {
    const listingData = {
        rent: '₹15,000',
        bhk: 3,
        bath: 3,
        balconies: 2,
        furnishing: 'Unfurnished',
        developer: 'Jhala Group',
        project: 'Jhala Manjri Green Annexe',
        address: '3 BHK Flat 1300 Sq-ft For Rent in Jhala Manjri Green Annexe, Manjri, Pune',
        carpetArea: 900,
        carpetAreaRate: 17,
        floor: '3(Out of 4 Floors)',
        status: 'Immediately',
        age: 'Less than 5 years',
        lastContact: '1 day ago',
        imageUrl: 'https://via.placeholder.com/600x400.png?text=Property+Main+View', // Placeholder
    };

    return (
        <div className="bg-gray-100 min-h-screen p-8">
            <PropertyListingCard data={listingData} />
        </div>
    );
};

export default App;
import React, { useState, useEffect, useCallback } from 'react';

// Mock the useNavigate hook since this component is standalone
const mockNavigate = (path) => console.log(`Navigating to: ${path}`);
const useNavigate = () => mockNavigate;

// Utility hook to detect if the screen is large (lg) or greater
const useIsLargeScreen = () => {
    // We assume the use of standard Tailwind breakpoints (lg: 1024px)
    const checkIsLarge = useCallback(() => typeof window !== 'undefined' && window.innerWidth >= 1024, []);
    const [isLarge, setIsLarge] = useState(checkIsLarge());

    useEffect(() => {
        if (typeof window === 'undefined') return; // Skip if window is not defined (e.g., SSR)
        const handleResize = () => setIsLarge(checkIsLarge());
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, [checkIsLarge]);

    return isLarge;
};

// --- New: Thin-Line Geometric Background Pattern Component (Infosys Style) ---
const BackgroundPattern = () => (
  <div className="absolute inset-0 z-0 pointer-events-none">
    <svg
      width="100%"
      height="100%"
      xmlns="http://www.w3.org/2000/svg"
      className="text-gray-200" // Subtle light color for thin lines
    >
      <defs>
        {/* Simple thin grid */}
        <pattern
          id="thin-grid"
          width="20"
          height="20"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M20 0 L0 0 0 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.3"
          />
        </pattern>

        {/* Optional diagonal lines for texture */}
        <pattern
          id="thin-diagonal"
          width="40"
          height="40"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M0 40 L40 0"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.3"
          />
        </pattern>
      </defs>

      {/* Apply the grid pattern */}
      <rect width="100%" height="100%" fill="url(#thin-grid)" />
      {/* Apply diagonal pattern for extra texture */}
      <rect width="100%" height="100%" fill="url(#thin-diagonal)" />
    </svg>
  </div>
);



// --- Unique & Modern Line-Art SVG Icons (kept for completeness) ---

const TimesIcon = (props) => (<svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>);
const ChevronRightIcon = (props) => (<svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6" /></svg>);
const ChevronLeftIcon = (props) => (<svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6" /></svg>);
const LinkIcon = (props) => (<svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" /><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" /></svg>);
const HomeModernIcon = (props) => (<svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><polyline points="9 22 9 12 15 12 15 22" /></svg>);
const DollarSignIcon = (props) => (<svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" x2="12" y1="2" y2="22" /><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" /></svg>);
const MessageSquareIcon = (props) => (<svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg>);
const ZapIcon = (props) => (<svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" /></svg>);
const BookmarkIcon = (props) => (<svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m19 21-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z" /></svg>);
const WalletIcon = (props) => (<svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1" /><path d="M3 5v14a2 2 0 0 0 2 2h15" /></svg>);
const PackageCheckIcon = (props) => (<svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v20" /><path d="m18 7 3-3" /><path d="M18 13.5V10a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h5" /><path d="M16 19.5 18 21l3.5-3.5" /><path d="M8 8.4V7.5C8 6.67 8.67 6 9.5 6h5" /></svg>);
const ShieldIcon = (props) => (<svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>);
const WrenchIcon = (props) => (<svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" /></svg>);
const LightbulbIcon = (props) => (<svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18h6" /><path d="M10 22h4" /><path d="M12 2a7 7 0 0 0-7 7c0 5.5-3 8-3 8h10l-1-4.5h5.5c.5-1 1-1.5 1-2.5 0-3.5-3.5-5-5-5-1.5 0-4 1.5-4 4Z" /></svg>);
const BellOffIcon = (props) => (<svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M13.73 21a2 2 0 0 1-3.46 0" /><path d="M18.63 13.09A17.92 17.92 0 0 0 12 5a17.92 17.92 0 0 0-1.89-.26M6.26 7.42a10 10 0 0 1 11.28 11.29" /><path d="M4 4l16 16" /></svg>);
const FlagIcon = (props) => (<svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" /><line x1="4" x2="4" y1="22" y2="15" /></svg>);


// --- Data Structure for Multi-Column Link Panel (Remaining the same) ---
const secondaryPanelLinks = {
    "Zero Brokerage Properties": {
        title: "Zero Brokerage Properties",
        columns: [
            { title: "Residential Listings", links: ["Flats & Apartments", "Villas & Houses", "Studio Apartments", "PG & Co-Living"] },
            { title: "Commercial Spaces", links: ["Office Spaces", "Shops & Showrooms", "Warehouse & Industrial", "Commercial Lands"] },
            { title: "Legal & Documentation", links: ["Agreement Generator", "Tenant Verification", "Property Valuation", "Legal Consultation"] },
            { title: "Explore More", links: ["Project Listings", "New Builders", "Area Guides"] },
        ]
    },
    "My Transactions": {
        title: "My Transactions",
        columns: [
            { title: "Payments & Dues", links: ["View All Payments", "Pending Dues", "Security Deposit Status"] },
            { title: "Receipts & Tax", links: ["Download Tax Receipts", "View E-Statements", "Manage Deposits"] },
            { title: "Account Management", links: ["Update Payment Methods", "Dispute a Charge", "Subscription Details"] },
            { title: "Rewards & Offers", links: ["View Cashback", "Referral Bonuses", "Promotional Vouchers"] },
        ]
    },
    "My Reviews": {
        title: "My Reviews",
        columns: [
            { title: "Your Contributions", links: ["Properties Reviewed", "Write a New Review", "View Seller Ratings"] },
            { title: "Profile Management", links: ["Check User Trust Score", "Improve Your Profile", "Verification Status"] },
            { title: "Service Feedback", links: ["Rate Services Used", "Suggest Feature", "Platform Guidelines"] },
            { title: "Community", links: ["Forum Discussions", "Top Reviewers", "Report Issues"] },
        ]
    },
    "Quick Links": {
        title: "Quick Links",
        columns: [
            { title: "Search Tools", links: ["Advanced Filters", "Search by Landmark", "Nearby Amenities"] },
            { title: "Market Data", links: ["Local Area Reports", "Price Trend Analysis", "Affordability Check"] },
            { title: "Calculators", links: ["Mortgage Calculator", "Stamp Duty Calculator", "EMI Calculator"] },
            { title: "Help & Support", links: ["FAQ", "Contact Customer Service", "System Status"] },
        ]
    },
    "Saved": {
        title: "Saved",
        columns: [
            { title: "Saved Properties", links: ["Saved Searches"] },
            { title: "Recommendations", links: ["Suggested Properties", "Similar Searches"] },
            { title: "Sharing", links: ["Share Saved List", "Export to PDF"] },
            { title: "Notifications", links: ["Price Drop Alerts", "New Listing Alerts"] },
        ]
    },
    "Pay Rent": {
        title: "Pay Rent",
        columns: [
            { title: "Payments", links: ["Pay Using UPI", "Credit/Debit Card", "Net Banking"] },
            { title: "History", links: ["Transaction History", "Generate Invoice"] },
            { title: "Security", links: ["Verify Landlord Account", "Fraud Protection"] },
            { title: "Offers", links: ["Cashback Offers", "Discount Vouchers"] },
        ]
    },
    "Residential Packages": {
        title: "Residential Packages",
        columns: [
            { title: "Owner Plans", links: ["Basic Listing", "Premium Listing", "Featured Property"] },
            { title: "Broker Plans", links: ["Broker Basic", "Broker Premium", "Unlimited Listings"] },
            { title: "Subscription", links: ["Monthly Plan", "Annual Plan", "Custom Package"] },
            { title: "Benefits", links: ["Ad Boost", "Top Visibility", "Priority Support"] },
        ]
    },
    "Housing Edge": {
        title: "Housing Edge",
        columns: [
            { title: "Financial", links: ["Home Loan Assistance", "Insurance Plans"] },
            { title: "Legal", links: ["Tenant Verification", "Rental Agreement"] },
            { title: "Value Add", links: ["Property Valuation", "Price Trends"] },
            { title: "Support", links: ["Help Desk", "Consult Experts"] },
        ]
    },
    "Services": {
        title: "Services",
        columns: [
            { title: "Home Needs", links: ["Interior Designers", "Packers & Movers", "Cleaning Services"] },
            { title: "Utility", links: ["Electricians", "Plumbers", "Carpenters"] },
            { title: "Security", links: ["CCTV Installation", "Smart Locks"] },
            { title: "Other", links: ["Painting Services", "Renovation Contractors"] },
        ]
    },
    "Housing Advice": {
        title: "Housing Advice",
        columns: [
            { title: "Guides", links: ["Buying Guide", "Renting Guide", "Investment Guide"] },
            { title: "Tips", links: ["Negotiation Tips", "Loan Tips", "Legal Tips"] },
            { title: "Trending", links: ["Hot Locations", "Market Insights"] },
            { title: "FAQs", links: ["General Queries", "User Questions", "Expert Answers"] },
        ]
    },
    "Unsubscribe Alerts": {
        title: "Unsubscribe Alerts",
        columns: [
            { title: "Email Alerts", links: ["Property Alerts", "Price Drop Alerts"] },
            { title: "SMS Alerts", links: ["Rental Alerts", "Builder Offers"] },
            { title: "App Alerts", links: ["Push Notifications", "Reminder Settings"] },
            { title: "Preferences", links: ["Manage Subscriptions", "Stop All Alerts"] },
        ]
    },
    "Report a Fraud": {
        title: "Report Fraud",
        columns: [
            { title: "Fraud Types", links: ["Fake Listings", "Payment Fraud", "Scam Alerts"] },
            { title: "Report", links: ["Report a Property", "Report a User", "Submit Complaint"] },
            { title: "Safety", links: ["Safety Tips", "Do’s & Don’ts"] },
            { title: "Support", links: ["Fraud Helpline", "Customer Support"] },
        ]
    },
    
    "default": {
        title: "Platform Menu", // Changed from 'default' title for a better default header
        columns: [
            { title: "Platform Overview", links: ["Home Page", "About Us", "Careers", "Investors"] },
            { title: "Quick Access", links: ["Rentals", "Buy Property", "New Projects", "Commercial"] },
            { title: "Policies", links: ["Terms of Service", "Privacy Policy", "Sitemap", "Legal Notice"] },
            { title: "Mobile Apps", links: ["iOS App Download", "Android App Download"] },
        ]
    }
};

const getPanelContent = (item) => {
    if (secondaryPanelLinks[item]) {
        return secondaryPanelLinks[item];
    }
    // Fallback logic for items without dedicated content
    switch (item) {
        case 'Saved':
        case 'Housing Edge':
        case 'Residential Packages':
            return secondaryPanelLinks["Quick Links"];
        case 'Pay Rent':
            return secondaryPanelLinks["My Transactions"];
        default:
            return secondaryPanelLinks.default;
    }
};

// --- Link Column Renderer (Infosys Look) ---
const SecondaryLinkPanel = ({ content, onClose, navigate, isMobileOverlay = false }) => (
    <div className={`p-6 ${isMobileOverlay ? 'h-full flex flex-col bg-white' : 'h-full bg-white'}`}>
        {/* Mega Menu Header */}
        <h1 className={`text-2xl lg:text-3xl font-extrabold text-blue-700 mb-6 lg:mb-8 pb-3 tracking-tight border-b ${isMobileOverlay ? 'border-gray-300' : 'border-gray-200'}`}>
            {content.title}
            {/* Infosys-style bold underline accent */}
            <span className="block h-1 w-1/4 bg-blue-700 mt-2 rounded-full"></span> 
        </h1>

        {/* Link Columns Grid - Responsive grid layout */}
        <div className={`grid gap-x-10 gap-y-6 ${isMobileOverlay ? 'grid-cols-2 flex-1 overflow-y-auto' : 'grid-cols-4'}`}>
            {content.columns.map((column, colIndex) => (
                <div key={colIndex} className="space-y-3">
                    {/* Column Title */}
                    <h3 className="text-sm font-bold text-gray-700 uppercase pb-1 mb-3 tracking-wider border-b-2 border-cyan-500/50">
                        {column.title}
                    </h3>
                    {/* Links */}
                    <ul className="space-y-1">
                        {column.links.map((link, linkIndex) => (
                            <li
                                key={linkIndex}
                                className="flex items-center text-sm lg:text-base font-medium text-gray-700 hover:text-cyan-600 cursor-pointer transition-transform duration-200 hover:translate-x-1 p-1 -ml-1 rounded-sm hover:bg-cyan-50/70" // Subtle accent hover
                                onClick={() => {navigate(`/${link.toLowerCase().replace(/\s/g, '-')}`); onClose();}}
                            >
                                <LinkIcon className="mr-3 text-blue-500 w-4 h-4 opacity-80 flex-shrink-0" /> {/* Accent color for icon */}
                                <span>{link}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            ))}
        </div>
    </div>
);


// --- Enhanced Menu Item component with Animated Underline (Infosys Look) ---
const MenuItem = ({ icon, text, onAction, isCurrent, isLargeScreen }) => {
    const isMobile = !isLargeScreen;
    
    // Determine the action: click for mobile, hover for desktop
    const props = isMobile
        ? { onClick: () => onAction(text) }
        : { onMouseEnter: () => onAction(text) };

    
    return (
        <div
            className={`relative flex items-center justify-between space-x-4 p-4 transition-all duration-300 cursor-pointer group rounded-xl ${isMobile ? 'mx-4' : 'mx-4'} hover:bg-blue-50/70`} // Light blue hover
            {...props}
        >
            <div className="flex items-center space-x-4">
                {/* Text and Icon colors change to primary blue on current */}
                <div className={`text-xl w-6 h-6 ${isCurrent ? 'text-blue-700 font-bold' : 'text-gray-700'}`}>{icon}</div>
                <span className={`font-semibold ${isCurrent ? 'text-blue-800' : 'text-gray-800'}`}>{text}</span>
            </div>
            
            {/* Desktop Hover Underline - Accent Cyan */}
            {isLargeScreen && (
                <div
                    className={`absolute bottom-0 left-0 h-1 bg-cyan-500 transition-all duration-300 ease-out
                        ${isCurrent ? 'w-full shadow-lg shadow-cyan-400/50' : 'w-0 group-hover:w-full'}
                    `}
                    style={{ borderRadius: '0 0 4px 4px' }}
                ></div>
            )}

            {/* Arrow */}
            <ChevronRightIcon className={`w-4 h-4 transition-transform ${isCurrent ? 'text-blue-700 rotate-90' : 'text-gray-500 opacity-60 group-hover:text-blue-500'}`} />
        </div>
    );
};

/**
 * App Component (Sidebar) - Implements a Responsive Mega-Menu Drawer/Sidebar with Infosys visual style.
 */
export default function App({ isOpen = true, onClose = () => {}, userImageUrl = "https://randomuser.me/api/portraits/men/1.jpg" }) {
    const navigate = useNavigate();
    const isLargeScreen = useIsLargeScreen();

    // State for Desktop Hover behavior
    const [isHovering, setIsHovering] = useState(false);
    // Initialize with a default or a non-null item so the content panel isn't empty on hover
    const [hoveredItem, setHoveredItem] = useState('Quick Links');

    // State for Mobile Click/Drill-down behavior
    const [activeItem, setActiveItem] = useState(null); // The item whose secondary panel is currently displayed on mobile

    const currentContentItem = isLargeScreen ? hoveredItem : (activeItem || 'default');
    const content = getPanelContent(currentContentItem);
    
    const actionItems = [
        { icon: <HomeModernIcon />, text: "Zero Brokerage Properties" },
        { icon: <DollarSignIcon />, text: "My Transactions" },
        { icon: <MessageSquareIcon />, text: "My Reviews" },
        { icon: <ZapIcon />, text: "Quick Links" },
        { icon: <BookmarkIcon />, text: "Saved" },
        { icon: <WalletIcon />, text: "Pay Rent" },
        { icon: <PackageCheckIcon />, text: "Residential Packages" },
        { icon: <ShieldIcon />, text: "Housing Edge" },
        { icon: <WrenchIcon />, text: "Services" },
        { icon: <LightbulbIcon />, text: "Housing Advice" },
        { icon: <BellOffIcon />, text: "Unsubscribe Alerts" },
        { icon: <FlagIcon />, text: "Report a Fraud" },
    ];

    // Unified action handler for both hover (desktop) and click (mobile)
    const handleAction = (itemText) => {
        if (isLargeScreen) {
            setHoveredItem(itemText);
            setIsHovering(true); // Keep secondary panel open
        } else {
            setActiveItem(itemText);
        }
    };
    
    const handleBack = () => setActiveItem(null);

    // --- RENDER SECTIONS ---

    const renderHeader = () => (
        // Clean white header with subtle shadow
        <div className="flex items-center justify-between bg-white text-gray-900 px-6 py-4 shadow-sm border-b border-gray-100 relative z-10"> {/* Added relative z-10 to keep header above pattern */}
            {activeItem && !isLargeScreen ? (
                // Mobile Back Button
                <button
                    onClick={handleBack}
                    className="text-blue-700 hover:text-cyan-500 transition-colors p-2 rounded-full mr-4 hover:bg-blue-50"
                    aria-label="Go back to main menu"
                >
                    <ChevronLeftIcon className="w-6 h-6" />
                </button>
            ) : (
                // Title/Branding text
                <div className="flex items-center space-x-3">
                    <div className="w-1 h-8 bg-blue-700 rounded-full"></div> {/* Infosys-style vertical accent */}
                    <h2 className="text-xl font-extrabold tracking-wide text-blue-700">Spaceswala</h2>
                </div>
            )}
            
            {/* Close Button (Always present) */}
            <button
                onClick={onClose}
                className="text-gray-700 hover:text-blue-700 transition-colors p-2 rounded-full hover:bg-blue-50 ml-auto"
                aria-label="Close menu"
            >
                <TimesIcon className="w-6 h-6" />
            </button>
        </div>
    );

    const renderMobileContent = () => {
        if (activeItem) {
            // Mobile: Nested secondary panel view
            return (
                <SecondaryLinkPanel
                    content={content}
                    onClose={onClose}
                    navigate={navigate}
                    isMobileOverlay={true}
                />
            );
        }

        // Mobile: Main menu list view
        // ----------------------------------------------------------------------------------------------------------------------
        // **MODIFICATION:** Added BackgroundPattern for the main menu content area on mobile
        return (
            <div className="flex-1 overflow-y-auto bg-white relative">
                <BackgroundPattern /> {/* The attractive background pattern */}
                <div className="py-6 space-y-2 relative z-10 bg-white/90 backdrop-blur-[1px] h-full"> {/* Added relative z-10 and a slight translucent background for readability */}
                    <h3 className="text-xs font-bold uppercase text-gray-500 px-6 mb-4 pt-1 border-b-2 border-cyan-500/30 pb-3 tracking-widest">
                        PLATFORM NAVIGATION
                    </h3>
                    
                    {actionItems.map((item) => (
                        <MenuItem
                            key={item.text}
                            icon={item.icon}
                            text={item.text}
                            onAction={handleAction}
                            isCurrent={false}
                            isLargeScreen={false}
                        />
                    ))}
                </div>
            </div>
        );
        // ----------------------------------------------------------------------------------------------------------------------
    };

    const renderDesktopMainPanel = () => (
        // Main panel is scrollable and shows the list of top-level links
        // ----------------------------------------------------------------------------------------------------------------------
        // **MODIFICATION:** Added BackgroundPattern for the main menu content area on desktop
        <div className="flex-1 overflow-y-auto bg-white relative">
            <BackgroundPattern /> {/* The attractive background pattern */}
            <div className="py-6 space-y-2 relative z-10 bg-white/90 backdrop-blur-[1px] h-full"> {/* Added relative z-10 and a slight translucent background for readability */}
                <h3 className="text-xs font-bold uppercase text-gray-500 px-6 mb-4 pt-1 border-b-2 border-cyan-500/30 pb-3 tracking-widest">
                    PLATFORM NAVIGATION
                </h3>
                
                {actionItems.map((item) => (
                    <MenuItem
                        key={item.text}
                        icon={item.icon}
                        text={item.text}
                        onAction={handleAction}
                        isCurrent={hoveredItem === item.text}
                        isLargeScreen={true}
                    />
                ))}
            </div>
        </div>
        // ----------------------------------------------------------------------------------------------------------------------
    );

    return (
        <>
            {/* Backdrop: Fully responsive, covers entire viewport */}
            {isOpen && (
                <div
                    className="fixed inset-0 bg-black/70 z-40 transition-opacity duration-300"
                    onClick={onClose}
                ></div>
            )}

            {/* // --- DESKTOP HOVER STATE CONTAINER (Dual Panel Mega-Menu) --- */}
            {isLargeScreen && isOpen && (
                <div
                    className="fixed top-0 right-0 h-full z-50 pointer-events-none transition-transform duration-300 ease-in-out"
                    style={{ width: `calc(384px + 100vw - 384px)` }}
                    onMouseEnter={() => setIsHovering(true)}
                    onMouseLeave={() => setIsHovering(false)}
                >
                    <div className="flex h-full w-full justify-end">
                        {/* --- DESKTOP SECONDARY MEGA MENU PANEL --- */}
                        <div
                            className={`h-full bg-white z-50 transform transition-all duration-300 ease-in-out shadow-2xl overflow-hidden
                                w-[calc(100vw-384px)] pointer-events-auto
                                ${isHovering ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-[-100%]'}
                            `}
                            style={{ maxWidth: `calc(100vw - 384px)` }}
                        >
                            <div className="p-12 h-full bg-white relative">
                                <SecondaryLinkPanel
                                    content={content}
                                    onClose={onClose}
                                    navigate={navigate}
                                />
                            </div>
                        </div>

                        {/* --- MAIN SIDEBAR (Fixed Right Panel) --- */}
                        <div
                            className={`h-full w-[384px] bg-white text-gray-800 shadow-2xl overflow-hidden pointer-events-auto border-l border-gray-100`}
                        >
                            <div className="flex flex-col h-full bg-white">
                                {renderHeader()}
                                <div className="flex-1 overflow-y-auto">
                                    {renderDesktopMainPanel()}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* --- MOBILE/SMALL SCREEN SIDEBAR (Single Panel Drawer) --- */}
            {!isLargeScreen && (
                <div
                    className={`fixed top-0 right-0 h-full w-full bg-white text-gray-800 z-50 transform transition-transform duration-300 ease-in-out shadow-2xl overflow-hidden
                        ${isOpen ? 'translate-x-0' : 'translate-x-full'}
                    `}
                >
                    <div className="flex flex-col h-full bg-white">
                        {renderHeader()}
                        <div className="flex-1 overflow-y-auto">
                            {renderMobileContent()}
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
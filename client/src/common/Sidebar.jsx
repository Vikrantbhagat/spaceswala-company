import React, { useState, useEffect, useCallback } from 'react';

// Mock the useNavigate hook since this component is standalone
const mockNavigate = (path) => console.log(`Navigating to: ${path}`);
const useNavigate = () => mockNavigate;

// Utility hook to detect if the screen is large (lg) or greater
const useIsLargeScreen = () => {
    const checkIsLarge = useCallback(() => typeof window !== 'undefined' && window.innerWidth >= 1024, []);
    const [isLarge, setIsLarge] = useState(checkIsLarge());

    useEffect(() => {
        if (typeof window === 'undefined') return;
        const handleResize = () => setIsLarge(checkIsLarge());
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, [checkIsLarge]);

    return isLarge;
};

// Background pattern component
const BackgroundPattern = () => (
  <div className="absolute inset-0 z-0 pointer-events-none">
    <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" className="text-gray-200">
      <defs>
        <pattern id="thin-grid" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M20 0 L0 0 0 20" fill="none" stroke="currentColor" strokeWidth="0.3" />
        </pattern>
        <pattern id="thin-diagonal" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M0 40 L40 0" fill="none" stroke="currentColor" strokeWidth="0.3" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#thin-grid)" />
      <rect width="100%" height="100%" fill="url(#thin-diagonal)" />
    </svg>
  </div>
);

// --- SVG Icons ---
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

// --- Multi-column link data (unchanged except "Zero Brokerage Properties" replaced below) ---
const secondaryPanelLinks = {
    "My Transactions": {
        title: "My Transactions",
        columns: [
            { title: "Payments & Dues", links: ["View All Payments", "Pending Dues", "Security Deposit Status"] },
            { title: "Receipts & Tax", links: ["Download Tax Receipts", "View E-Statements", "Manage Deposits"] },
            { title: "Account Management", links: ["Update Payment Methods", "Dispute a Charge", "Subscription Details"] },
            { title: "Rewards & Offers", links: ["View Cashback", "Referral Bonuses", "Promotional Vouchers"] },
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
    "default": {
        title: "Platform Menu",
        columns: [
            { title: "Platform Overview", links: ["Home Page", "About Us", "Careers", "Investors"] },
            { title: "Quick Access", links: ["Rentals", "Buy Property", "New Projects", "Commercial"] },
            { title: "Policies", links: ["Terms of Service", "Privacy Policy", "Sitemap", "Legal Notice"] },
            { title: "Mobile Apps", links: ["iOS App Download", "Android App Download"] },
        ]
    }
};

const getPanelContent = (item) => {
    if (secondaryPanelLinks[item]) return secondaryPanelLinks[item];
    return secondaryPanelLinks.default;
};

// --- Link Column Renderer ---
const SecondaryLinkPanel = ({ content, onClose, navigate, isMobileOverlay = false }) => (
    <div className={`p-6 ${isMobileOverlay ? 'h-full flex flex-col bg-white' : 'h-full bg-white'}`}>
        <h1 className={`text-2xl lg:text-3xl font-extrabold text-blue-700 mb-6 lg:mb-8 pb-3 tracking-tight border-b ${isMobileOverlay ? 'border-gray-300' : 'border-gray-200'}`}>
            {content.title}
            <span className="block h-1 w-1/4 bg-blue-700 mt-2 rounded-full"></span>
        </h1>
        <div className={`grid gap-x-10 gap-y-6 ${isMobileOverlay ? 'grid-cols-2 flex-1 overflow-y-auto' : 'grid-cols-4'}`}>
            {content.columns.map((column, colIndex) => (
                <div key={colIndex} className="space-y-3">
                    <h3 className="text-sm font-bold text-gray-700 uppercase pb-1 mb-3 tracking-wider border-b-2 border-cyan-500/50">
                        {column.title}
                    </h3>
                    <ul className="space-y-1">
                        {column.links.map((link, linkIndex) => (
                            <li
                                key={linkIndex}
                                className="flex items-center text-sm lg:text-base font-medium text-gray-700 hover:text-cyan-600 cursor-pointer transition-transform duration-200 hover:translate-x-1 p-1 -ml-1 rounded-sm hover:bg-cyan-50/70"
                                onClick={() => {navigate(`/${link.toLowerCase().replace(/\s/g, '-')}`); onClose();}}
                            >
                                <LinkIcon className="mr-3 text-blue-500 w-4 h-4 opacity-80 flex-shrink-0" />
                                <span>{link}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            ))}
        </div>
    </div>
);

// --- Menu Item ---
const MenuItem = ({ icon, text, onAction, isCurrent, isLargeScreen }) => {
    const isMobile = !isLargeScreen;
    const props = isMobile ? { onClick: () => onAction(text) } : { onMouseEnter: () => onAction(text) };

    return (
        <div className={`relative flex items-center justify-between space-x-4 p-4 transition-all duration-300 cursor-pointer group rounded-xl ${isMobile ? 'mx-4' : 'mx-4'} hover:bg-blue-50/70`} {...props}>
            <div className="flex items-center space-x-4">
                <div className={`text-xl w-6 h-6 ${isCurrent ? 'text-blue-700 font-bold' : 'text-gray-700'}`}>{icon}</div>
                <span className={`font-semibold ${isCurrent ? 'text-blue-800' : 'text-gray-800'}`}>{text}</span>
            </div>
            {isLargeScreen && (
                <div className={`absolute bottom-0 left-0 h-1 bg-cyan-500 transition-all duration-300 ease-out
                    ${isCurrent ? 'w-full shadow-lg shadow-cyan-400/50' : 'w-0 group-hover:w-full'}`} style={{ borderRadius: '0 0 4px 4px' }}></div>
            )}
            <ChevronRightIcon className={`w-4 h-4 transition-transform ${isCurrent ? 'text-blue-700 rotate-90' : 'text-gray-500 opacity-60 group-hover:text-blue-500'}`} />
        </div>
    );
};

/**
 * App Component - Sidebar / Mega Menu
 */
export default function App({ isOpen = true, onClose = () => {} }) {
    const navigate = useNavigate();
    const isLargeScreen = useIsLargeScreen();
    const [isHovering, setIsHovering] = useState(false);
    const [hoveredItem, setHoveredItem] = useState('Quick Links');
    const [activeItem, setActiveItem] = useState(null);

    const currentContentItem = isLargeScreen ? hoveredItem : (activeItem || 'default');
    const content = getPanelContent(currentContentItem);

    const actionItems = [
        { icon: <HomeModernIcon />, text: "Login" ,path:"/login"},
     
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
        // --- REPLACEMENT: Login / Sign Up ---
       
    ];

    const handleAction = (itemText) => {
        if (isLargeScreen) {
            setHoveredItem(itemText);
            setIsHovering(true);
        } else {
            setActiveItem(itemText);
        }
    };

    const handleBack = () => setActiveItem(null);

    const renderHeader = () => (
        <div className="flex items-center justify-between bg-white text-gray-900 px-6 py-4 shadow-sm border-b border-gray-100 relative z-10">
            {activeItem && !isLargeScreen ? (
                <button onClick={handleBack} className="text-blue-700 hover:text-cyan-500 transition-colors p-2 rounded-full mr-4 hover:bg-blue-50" aria-label="Go back to main menu">
                    <ChevronLeftIcon className="w-6 h-6" />
                </button>
            ) : (
                <div className="flex items-center space-x-3">
                    <div className="w-1 h-8 bg-blue-700 rounded-full"></div>
                    <h2 className="text-xl font-extrabold tracking-wide text-blue-700">Spaceswala</h2>
                </div>
            )}
            <button onClick={onClose} className="text-gray-700 hover:text-blue-700 transition-colors p-2 rounded-full hover:bg-blue-50 ml-auto" aria-label="Close menu">
                <TimesIcon className="w-6 h-6" />
            </button>
        </div>
    );

    const renderMobileContent = () => {
        if (activeItem) {
            return <SecondaryLinkPanel content={content} onClose={onClose} navigate={navigate} isMobileOverlay={true} />;
        }
        return (
            <div className="flex-1 overflow-y-auto bg-white relative">
                <BackgroundPattern />
                <div className="py-6 space-y-2 relative z-10 bg-white/90 backdrop-blur-[1px] h-full">
                    <h3 className="text-xs font-bold uppercase text-gray-500 px-6 mb-4 pt-1 border-b-2 border-cyan-500/30 pb-3 tracking-widest">
                        PLATFORM NAVIGATION
                    </h3>
                    {actionItems.map((item) => (
                        <MenuItem key={item.text} icon={item.icon} text={item.text} onAction={handleAction} isCurrent={false} isLargeScreen={false} />
                    ))}
                </div>
            </div>
        );
    };

    const renderDesktopMainPanel = () => (
        <div className="flex-1 overflow-y-auto bg-white relative">
            <BackgroundPattern />
            <div className="py-6 space-y-2 relative z-10 bg-white/90 backdrop-blur-[1px] h-full">
                <h3 className="text-xs font-bold uppercase text-gray-500 px-6 mb-4 pt-1 border-b-2 border-cyan-500/30 pb-3 tracking-widest">
                    PLATFORM NAVIGATION
                </h3>
                {actionItems.map((item) => (
                    <MenuItem key={item.text} icon={item.icon} text={item.text} onAction={handleAction} isCurrent={hoveredItem === item.text} isLargeScreen={true} />
                ))}
            </div>
        </div>
    );

    return (
        <>
            {isOpen && <div className="fixed inset-0 bg-black/70 z-40 transition-opacity duration-300" onClick={onClose}></div>}

            {isLargeScreen && isOpen && (
                <div className="fixed top-0 right-0 h-full z-50 pointer-events-none transition-transform duration-300 ease-in-out" style={{ width: `calc(384px + 100vw - 384px)` }} onMouseEnter={() => setIsHovering(true)} onMouseLeave={() => setIsHovering(false)}>
                    <div className="flex h-full w-full justify-end">
                        <div className={`h-full bg-white z-50 transform transition-all duration-300 ease-in-out shadow-2xl overflow-hidden w-[calc(100vw-384px)] pointer-events-auto ${isHovering ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-[-100%]'}`} style={{ maxWidth: `calc(100vw - 384px)` }}>
                            <div className="p-12 h-full bg-white relative">
                                <SecondaryLinkPanel content={content} onClose={onClose} navigate={navigate} />
                            </div>
                        </div>
                        <div className="h-full w-[384px] bg-white text-gray-800 shadow-2xl overflow-hidden pointer-events-auto border-l border-gray-100">
                            <div className="flex flex-col h-full bg-white">
                                {renderHeader()}
                                <div className="flex-1 overflow-y-auto">{renderDesktopMainPanel()}</div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {!isLargeScreen && (
                <div className={`fixed top-0 right-0 h-full w-full bg-white text-gray-800 z-50 transform transition-transform duration-300 ease-in-out shadow-2xl overflow-hidden ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
                    <div className="flex flex-col h-full bg-white">
                        {renderHeader()}
                        <div className="flex-1 overflow-y-auto">{renderMobileContent()}</div>
                    </div>
                </div>
            )}
        </>
    );
}

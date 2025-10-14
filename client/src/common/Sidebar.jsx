import React from "react";
import {
  MapPin,
  DollarSign,
  Zap,
  PackageCheck,
  X as TimesIcon,
  ChevronRight,
  Link2 as LinkIcon,
  Home,
  User,
  Users,
  Star,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

// Menu Item Component
const MenuItem = ({ icon, text, children, megaContent, onClick }) => {
  const [openDropdown, setOpenDropdown] = React.useState(false);

  return (
    <div className="relative">
      <div
        className="flex items-center justify-between space-x-4 p-4 cursor-pointer group rounded-xl hover:bg-gray-700/50 transition-all"
        onClick={() => {
          if (children || megaContent) setOpenDropdown(!openDropdown);
          else onClick(text);
        }}
      >
        <div className="flex items-center space-x-4">
          <div className="w-6 h-6 text-amber-400">{icon}</div>
          <span className="font-semibold text-gray-100">{text}</span>
        </div>
        {(children || megaContent) && (
          <ChevronRight
            className={`w-4 h-4 transition-transform ${
              openDropdown
                ? "rotate-90 text-amber-400"
                : "text-gray-400 opacity-60 group-hover:text-amber-400"
            }`}
          />
        )}
      </div>

      {openDropdown && children && (
        <div className="ml-6 mt-1 space-y-1 p-2 bg-gray-800 rounded-lg border border-gray-700">
          {children.map((child) => (
            <div
              key={child}
              className="flex items-center space-x-3 p-2 text-sm font-medium text-gray-300 hover:text-amber-400 cursor-pointer rounded-md hover:bg-gray-700 transition-all"
              onClick={() => onClick(child)}
            >
              <LinkIcon className="w-3 h-3 text-amber-500" />
              <span>{child}</span>
            </div>
          ))}
        </div>
      )}

      {openDropdown && megaContent && (
        <div className="ml-6 mt-2 grid grid-cols-2 gap-4 bg-gray-800 p-4 rounded-xl border border-gray-700 shadow-xl">
          {megaContent.map((col, idx) => (
            <div key={idx}>
              <h3 className="font-bold text-amber-400 mb-2 border-b border-gray-700/50 pb-1">
                {col.title}
              </h3>
              <ul className="space-y-1">
                {col.links.map((link, i) => (
                  <li
                    key={i}
                    className="p-1 rounded-md hover:bg-gray-700 cursor-pointer text-sm text-gray-300 font-medium transition-colors duration-200"
                    onClick={() => onClick(link)}
                  >
                    {link}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

// Sidebar Component
export default function RealEstateSidebar({ isOpen = false, onClose = () => {} }) {
  const navigate = useNavigate();

  const propertyMegaContent = [
    {
      title: "Residential",
      links: ["Apartments", "Villas & Houses", "Luxury Penthouses"],
    },
    {
      title: "Commercial",
      links: ["Office Spaces", "Retail & Shops", "Industrial"],
    },
    {
      title: "Land & Plots",
      links: ["Farm Land", "Residential Plots", "Development Sites"],
    },
  ];

  const packageOptions = [
    "Owner Plan",
    "Broker Pro",
    "Developer Enterprise",
    "Spaceswala Premium",
  ];

  const handleClick = (item) => {
    switch (item) {
      case "Login":
        navigate("/login");
        break;
      case "Signup":
        navigate("/register");
        break;
      case "Valuation & Finance":
        navigate("/valuation");
        break;
      case "Explore Property":
        navigate("/explore");
        break;
      case "Subscription Packages":
        navigate("/packages");
        break;
      case "Investor Portal":
        navigate("/investor");
        break;
      default:
        console.log("Clicked:", item);
        break;
    }
    onClose();
  };

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-20 backdrop-blur-sm"
          onClick={onClose}
        ></div>
      )}

      <div
        className={`fixed right-0 z-30 w-[320px] bg-gradient-to-b from-cyan-800 to-blue-900 text-gray-100 shadow-2xl transition-transform duration-500 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
        style={{ top: "64px", height: "calc(100% - 64px)" }} // Start below navbar
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-700">
          <h2 className="font-bold text-2xl text-amber-400 tracking-wider">
            PORTAL
          </h2>
          <button
            onClick={onClose}
            className="ml-auto p-2 rounded-full hover:bg-gray-700 transition-all"
            aria-label="Close menu"
          >
            <TimesIcon className="w-6 h-6 text-gray-300 hover:text-amber-400" />
          </button>
        </div>

        {/* Menu Items */}
        <div className="flex-1 overflow-y-auto h-[calc(100%-64px)] py-4">
          <MenuItem icon={<Home />} text="Login" onClick={handleClick} />
          <MenuItem icon={<User />} text="Signup" onClick={handleClick} />
          <MenuItem
            icon={<DollarSign />}
            text="Valuation & Finance"
            onClick={handleClick}
          />
          <MenuItem
            icon={<MapPin />}
            text="Explore Property"
            megaContent={propertyMegaContent}
            onClick={handleClick}
          />
          <MenuItem
            icon={<PackageCheck />}
            text="Subscription Packages"
            children={packageOptions}
            onClick={handleClick}
          />
          <MenuItem
            icon={<Zap />}
            text="Investor Portal"
            onClick={handleClick}
          />
        </div>
      </div>
    </>
  );
}

import React, { useState } from "react";
import { User, Mail, Phone, Lock, Edit2, CheckCircle, XCircle } from "lucide-react";

// --- Reusable Component for Account Details ---
const DetailItem = ({ label, value, icon: Icon, isEditable = false, onClick }) => (
  <div>
    <label className="block text-sm font-medium text-gray-700">{label}</label>
    <div className="flex items-center justify-between border border-gray-300 rounded-lg px-4 py-2 mt-1 bg-white transition duration-150 ease-in-out hover:border-blue-500">
      <span className="text-gray-900 font-semibold truncate">{value}</span>
      {Icon && (
        <Icon 
          size={18} 
          className={`
            ${isEditable ? 'text-blue-600 hover:text-blue-800 cursor-pointer' : 'text-gray-400'} 
            transition duration-150
          `} 
          onClick={isEditable ? onClick : undefined}
          aria-label={isEditable ? `Edit ${label}` : label}
        />
      )}
    </div>
  </div>
);

export default function Account() {
  // 1. Professional State Management (Placeholder)
  const [is2faEnabled, setIs2faEnabled] = useState(false);
  const [isLoginAlertsEnabled, setIsLoginAlertsEnabled] = useState(true);

  // 2. Data Structure (Placeholder)
  const userData = {
    fullName: "Aditya S.",
    email: "aditya@professional.com",
    phone: "+91 98765 43210",
  };

  return (
    <div className="p-6 md:p-10 bg-gray-100 min-h-screen">
      {/* Page Title */}
      <h1 className="text-4xl font-extrabold text-gray-900 mb-10 border-b pb-2">
        User Account Management
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* L1: Profile Card (1/4 Column) */}
        <div className="lg:col-span-1 bg-white shadow-xl rounded-2xl p-6 flex flex-col items-center border-t-4 border-blue-600">
          <img
            src="https://i.pravatar.cc/150?img=3"
            alt="User Profile Avatar"
            className="w-28 h-28 rounded-full mb-4 border-4 border-blue-200 object-cover"
          />
          <h2 className="text-2xl font-bold text-gray-900">{userData.fullName}</h2>
          <p className="text-md text-gray-500 mb-4">Senior Customer</p>
          <button 
            className="w-full mt-2 px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-xl hover:bg-blue-700 transition duration-200 shadow-md"
            onClick={() => alert('Opening Edit Profile Modal...')}
          >
            Update Profile Photo
          </button>
        </div>

        {/* R1: Account Details (3/4 Columns) */}
        <div className="lg:col-span-3 bg-white shadow-xl rounded-2xl p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
            <User className="text-blue-600" size={24} /> Personal Information
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <DetailItem 
              label="Full Name" 
              value={userData.fullName} 
              icon={Edit2} 
              isEditable={true} 
              onClick={() => alert('Edit Full Name')}
            />
            <DetailItem 
              label="Email Address" 
              value={userData.email} 
              icon={Mail} 
              isEditable={false} // Email typically requires verification process
            />
            <DetailItem 
              label="Phone Number" 
              value={userData.phone} 
              icon={Phone} 
              isEditable={true} 
              onClick={() => alert('Edit Phone Number')}
            />
            <DetailItem 
              label="Password" 
              value="••••••••" 
              icon={Lock} 
              isEditable={true} 
              onClick={() => alert('Open Change Password Form')}
            />
          </div>
        </div>
      </div>

      {/* Security Settings Section */}
      <div className="mt-8 bg-white shadow-xl rounded-2xl p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
          <Lock className="text-blue-600" size={24} /> Security & Preferences
        </h2>
        
        <div className="space-y-6">
          
          {/* 2FA Setting */}
          <div className="flex justify-between items-center pb-4 border-b border-gray-200">
            <div className="flex flex-col">
              <span className="text-lg font-medium text-gray-800">Two-Factor Authentication (2FA)</span>
              <span className="text-sm text-gray-500">Requires a secondary code to log in for enhanced security.</span>
            </div>
            <button 
              className={`px-4 py-2 text-sm font-medium rounded-lg transition duration-200 shadow-sm flex items-center gap-1 
                ${is2faEnabled ? 'bg-green-500 text-white hover:bg-green-600' : 'bg-red-500 text-white hover:bg-red-600'}
              `}
              onClick={() => setIs2faEnabled(!is2faEnabled)}
            >
              {is2faEnabled ? <CheckCircle size={16} /> : <XCircle size={16} />}
              {is2faEnabled ? "Enabled" : "Disabled"}
            </button>
          </div>
          
          {/* Login Alerts Setting */}
          <div className="flex justify-between items-center">
            <div className="flex flex-col">
              <span className="text-lg font-medium text-gray-800">Email Login Alerts</span>
              <span className="text-sm text-gray-500">Receive an email notification whenever your account is accessed from a new device.</span>
            </div>
            <button 
              className={`px-4 py-2 text-sm font-medium rounded-lg transition duration-200 shadow-sm 
                ${isLoginAlertsEnabled ? 'bg-gray-200 text-gray-800 hover:bg-gray-300' : 'bg-blue-600 text-white hover:bg-blue-700'}
              `}
              onClick={() => setIsLoginAlertsEnabled(!isLoginAlertsEnabled)}
            >
              {isLoginAlertsEnabled ? "Turn Off" : "Turn On"}
            </button>
          </div>
          
        </div>
      </div>
    </div>
  );
}
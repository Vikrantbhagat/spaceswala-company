import React, { useState } from "react";

const CustemorForm = ({ onClose }) => {
  // State to manage the form inputs
  const [role, setRole] = useState('broker');
  const [isSeller, setIsSeller] = useState(false);
  const [contactConsent, setContactConsent] = useState(true);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Replace this alert with your actual API submission logic
    alert(`Form submitted as ${role}. Thank you!`); 
    onClose(); // Close the modal after submission
  };

  return (
    // Backdrop and Modal Container (fixed position with dark overlay)
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-gray-900 bg-opacity-70 backdrop-blur-sm">
      <div className="w-full max-w-md rounded-lg bg-white shadow-2xl overflow-hidden">
        
        {/* Modal Content Area */}
        <div className="p-6 sm:p-8 relative">
            
          {/* Close Button (the 'X') */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-3xl text-gray-500 hover:text-gray-900 leading-none"
            aria-label="Close"
          >
            &times;
          </button>

          <h2 className="mb-6 text-xl font-bold text-gray-900">Please provide your details below</h2>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            
            {/* Role Selection (Broker/Developer Toggle) */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700 block">I am</label>
              <div className="flex space-x-2">
                {['Broker', 'Developer'].map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setRole(r.toLowerCase())}
                    className={`
                      px-4 py-1 rounded-full text-sm font-medium border transition duration-150
                      ${
                        role === r.toLowerCase()
                          ? 'bg-gray-800 border-gray-800 text-white shadow-md'
                          : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'
                      }
                    `}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>

            {/* Input Fields */}
            <input type="text" placeholder="Name" className="w-full rounded border border-gray-300 p-3 focus:border-indigo-500 focus:ring-indigo-500 text-sm text-gray-800" required />
            <input type="email" placeholder="Email ID (optional)" className="w-full rounded border border-gray-300 p-3 focus:border-indigo-500 focus:ring-indigo-500 text-sm text-gray-800" />
            <input type="tel" placeholder="Phone number" className="w-full rounded border border-gray-300 p-3 focus:border-indigo-500 focus:ring-indigo-500 text-sm text-gray-800" required />
            <input type="text" placeholder="City" className="w-full rounded border border-gray-300 p-3 focus:border-indigo-500 focus:ring-indigo-500 text-sm text-gray-800" required />
            <input type="text" placeholder="Work Locality" className="w-full rounded border border-gray-300 p-3 focus:border-indigo-500 focus:ring-indigo-500 text-sm text-gray-800" required />

            {/* Consent Checkboxes */}
            <div className="pt-2 space-y-3">
              <label className="flex items-start cursor-pointer">
                <input type="checkbox" checked={contactConsent} onChange={(e) => setContactConsent(e.target.checked)} className="mt-1 h-5 w-5 rounded text-indigo-600 focus:ring-indigo-500 border-gray-300" />
                <span className="ml-3 text-sm text-gray-700">I agree to be contacted by Housing and agents via WhatsApp, SMS, phone, email etc.</span>
              </label>
              
              <label className="flex items-start cursor-pointer">
                <input type="checkbox" checked={isSeller} onChange={(e) => setIsSeller(e.target.checked)} className="mt-1 h-5 w-5 rounded text-indigo-600 focus:ring-indigo-500 border-gray-300" />
                <span className="ml-3 text-sm text-gray-700">Do you wish to proceed as a Seller?</span>
              </label>
            </div>

            {/* Submit Button */}
            <button type="submit" className="w-full rounded bg-gray-300 py-3 text-lg font-semibold text-gray-800 transition duration-200 hover:bg-gray-400 mt-6">
              Submit
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CustemorForm;
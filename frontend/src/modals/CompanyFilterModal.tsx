import React, { useState } from 'react';

interface FilterModalProps {
  open: boolean;
  onClose: () => void;
  onApply: (filters: { location: string[]; industry: string[] }) => void;
}

const CompanyFilterModal: React.FC<FilterModalProps> = ({ open, onClose, onApply }) => {
  const [location, setLocation] = useState<string[]>([]);
  const [industry, setIndustry] = useState<string[]>([]);

  const locations = ['Mumbai', 'Bangalore', 'Gurgaon', 'Delhi', 'Noida', 'Pune', 'Hyderabad'];
  const industries = ['FinTech', 'EdTech', 'E-commerce', 'Food Tech', 'Logistics', 'IT Services', 'Banking'];

  const toggle = (_arr: string[], item: string, setter: React.Dispatch<React.SetStateAction<string[]>>) => {
    setter(prev => prev.includes(item) ? prev.filter(i => i !== item) : [...prev, item]);
  };

  const handleApply = () => {
    onApply({ location, industry });
    onClose();
  };

  const handleClear = () => {
    setLocation([]);
    setIndustry([]);
  };

  if (!open) return null;

  return (
    
   <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[9999] flex items-center justify-center p-4">
      
      <div className="
        bg-white rounded-3xl shadow-2xl 
        w-full max-w-4xl 
        max-h-[92vh] 
        overflow-hidden 
        animate-in fade-in zoom-in duration-200
      ">
        
        <div className="bg-gradient-to-r from-[#17428E] to-[#0f346d] text-white px-5 py-4 md:px-7 md:py-6 relative">
          <div className="flex justify-between items-center">
            <h2 className="text-lg md:text-2xl font-bold font-poppins pr-10">
              Filter Companies
            </h2>
           
            <button 
              onClick={onClose}
              className="
                absolute right-4 top-1/2 -translate-y-1/2
                w-9 h-9 md:w-11 md:h-11 
                rounded-full bg-white/20 hover:bg-white/30 
                flex items-center justify-center 
                transition-all duration-200
                backdrop-blur-sm
              "
            >
              <span className="text-2xl md:text-3xl text-white font-light">×</span>
            </button>
          </div>
        </div>
        <div className="p-5 md:p-8 overflow-y-auto max-h-[55vh] md:max-h-[60vh]">
    
          <div className="mb-8">
            <h3 className="text-base md:text-lg font-semibold text-gray-800 mb-4">Location</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
              {locations.map(loc => (
                <label key={loc} className="flex items-center gap-3 cursor-pointer group">
                  <input
                    type="checkbox"
                    checked={location.includes(loc)}
                    onChange={() => toggle(location, loc, setLocation)}
                    className="sr-only peer"
                  />
                  <div className="
                    w-5 h-5 md:w-6 md:h-6 rounded-lg border-2 flex items-center justify-center transition-all
                    peer-checked:bg-[#17428E] peer-checked:border-[#17428E]
                    border-gray-300 group-hover:border-[#17428E]
                  ">
                    {location.includes(loc) && (
                      <svg className="w-3 h-3 md:w-4 md:h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={4} d="M5 13l4 4L19 7" />
                      </svg>
                    )}
                  </div>
                  <span className="text-xs md:text-sm font-medium text-gray-700 select-none">
                    {loc}
                  </span>
                </label>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-base md:text-lg font-semibold text-gray-800 mb-4">Industry</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
              {industries.map(ind => (
                <label key={ind} className="flex items-center gap-3 cursor-pointer group">
                  <input
                    type="checkbox"
                    checked={industry.includes(ind)}
                    onChange={() => toggle(industry, ind, setIndustry)}
                    className="sr-only peer"
                  />
                  <div className="
                    w-5 h-5 md:w-6 md:h-6 rounded-lg border-2 flex items-center justify-center transition-all
                    peer-checked:bg-[#17428E] peer-checked:border-[#17428E]
                    border-gray-300 group-hover:border-[#17428E]
                  ">
                    {industry.includes(ind) && (
                      <svg className="w-3 h-3 md:w-4 md:h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={4} d="M5 13l4 4L19 7" />
                      </svg>
                    )}
                  </div>
                  <span className="text-xs md:text-sm font-medium text-gray-700 select-none">
                    {ind}
                  </span>
                </label>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-gray-50 px-5 py-4 md:px-8 md:py-6 border-t border-gray-200">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-3">
            
            <button 
              onClick={handleClear}
              className="text-[#17428E] font-poppins bg-white font-medium text-sm md:text-base hover:ring-blue-600 focus:outline-none"
            >
              Clear All
            </button>

            <div className="flex gap-3 w-full sm:w-auto">
              <button 
                onClick={onClose}
                className="
                  flex-1 sm:flex-initial 
                  px-5 py-2.5 md:px-6 md:py-3 
                  text-sm md:text-base
                  bg-gray-200 text-gray-700 rounded-xl font-medium 
                  hover:bg-gray-300 transition
                "
              >
                Cancel
              </button>
              <button
                onClick={handleApply}
                className="
                  flex-1 sm:flex-initial 
                  px-6 py-2.5 md:px-8 md:py-3 
                  text-sm md:text-base
                  bg-gradient-to-r from-[#17428E] to-[#123670] 
                  text-white rounded-xl font-bold 
                  shadow-lg hover:shadow-xl hover:scale-105 
                  transition-all duration-300
                "
              >
                Apply Filters
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompanyFilterModal;
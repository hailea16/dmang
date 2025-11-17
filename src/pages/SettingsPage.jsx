import React, { useState, useEffect } from "react";
import { Sun, Moon, Save } from "lucide-react";

export const SettingsPage = () => {
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");
  const [company, setCompany] = useState(() => {
    // Load company data from localStorage or use defaults
    const savedCompany = localStorage.getItem("companySettings");
    return savedCompany 
      ? JSON.parse(savedCompany)
      : { 
          name: "My Company", 
          email: "hello@company.com" 
        };
  });
  
  const [isSaved, setIsSaved] = useState(false);
  const [hasChanges, setHasChanges] = useState(false);

  useEffect(() => {
    // Apply theme to document
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    // Save theme to localStorage
    localStorage.setItem("theme", theme);
  }, [theme]);

  // Check if there are unsaved changes
  useEffect(() => {
    const savedCompany = localStorage.getItem("companySettings");
    const originalCompany = savedCompany 
      ? JSON.parse(savedCompany)
      : { name: "My Company", email: "hello@company.com" };
    
    setHasChanges(
      company.name !== originalCompany.name || 
      company.email !== originalCompany.email
    );
  }, [company]);

  const toggleTheme = () => {
    setTheme(prevTheme => prevTheme === "light" ? "dark" : "light");
  };

  const saveChanges = () => {
    // Save company settings to localStorage
    localStorage.setItem("companySettings", JSON.stringify(company));
    
    // Show saved confirmation
    setIsSaved(true);
    
    // Hide confirmation after 2 seconds
    setTimeout(() => {
      setIsSaved(false);
    }, 2000);
    
    // Reset changes flag
    setHasChanges(false);
    
    // You can also add API call here to save to backend
    console.log("Settings saved:", { theme, company });
  };

  const handleCompanyChange = (field, value) => {
    setCompany(prev => ({
      ...prev,
      [field]: value
    }));
  };

  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm p-4">
        <h3 className="font-bold mb-4 text-slate-900 dark:text-white">Appearance</h3>
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setTheme("light")}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg border transition-colors ${
              theme === "light" 
                ? "bg-blue-100 border-blue-300 text-blue-700 dark:bg-blue-900 dark:border-blue-700 dark:text-blue-200" 
                : "bg-white border-slate-300 text-slate-700 hover:bg-slate-50 dark:bg-slate-700 dark:border-slate-600 dark:text-slate-300 dark:hover:bg-slate-600"
            }`}
          >
            <Sun className="w-4 h-4" /> Light
          </button>
          <button 
            onClick={() => setTheme("dark")}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg border transition-colors ${
              theme === "dark" 
                ? "bg-slate-800 border-slate-600 text-white dark:bg-slate-700 dark:border-slate-500" 
                : "bg-white border-slate-300 text-slate-700 hover:bg-slate-50 dark:bg-slate-700 dark:border-slate-600 dark:text-slate-300 dark:hover:bg-slate-600"
            }`}
          >
            <Moon className="w-4 h-4" /> Dark
          </button>
        </div>
        
        {/* Quick toggle switch */}
        <div className="mt-4 flex items-center gap-3">
          <span className="text-sm text-slate-600 dark:text-slate-400">Quick Toggle:</span>
          <button
            onClick={toggleTheme}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
              theme === "dark" ? "bg-blue-600" : "bg-slate-300"
            }`}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                theme === "dark" ? "translate-x-6" : "translate-x-1"
              }`}
            />
          </button>
          <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
            {theme === "dark" ? "Dark" : "Light"} Mode
          </span>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm p-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-slate-900 dark:text-white">Company</h3>
          {isSaved && (
            <div className="flex items-center gap-2 text-green-600 dark:text-green-400 text-sm">
              <span>✓ Settings saved successfully!</span>
            </div>
          )}
        </div>
        
        <div className="space-y-3">
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
              Company Name
            </label>
            <input
              value={company.name}
              onChange={(e) => handleCompanyChange("name", e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Enter company name"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
              Company Email
            </label>
            <input
              value={company.email}
              onChange={(e) => handleCompanyChange("email", e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Enter company email"
            />
          </div>
        </div>

        <div className="flex items-center justify-between mt-4">
          {hasChanges && (
            <span className="text-sm text-amber-600 dark:text-amber-400">
              You have unsaved changes
            </span>
          )}
          
          <button 
            onClick={saveChanges}
            disabled={!hasChanges}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
              hasChanges
                ? "bg-blue-600 hover:bg-blue-700 text-white cursor-pointer"
                : "bg-slate-300 dark:bg-slate-600 text-slate-500 dark:text-slate-400 cursor-not-allowed"
            }`}
          >
            <Save className="w-4 h-4" />
            Save Changes
          </button>
        </div>
      </div>

      {/* Current Settings Display */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm p-4">
        <h3 className="font-bold mb-3 text-slate-900 dark:text-white">Current Settings</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div>
            <span className="text-slate-500 dark:text-slate-400">Theme:</span>
            <span className="ml-2 text-slate-900 dark:text-white capitalize">{theme} mode</span>
          </div>
          <div>
            <span className="text-slate-500 dark:text-slate-400">Company Name:</span>
            <span className="ml-2 text-slate-900 dark:text-white">{company.name}</span>
          </div>
          <div>
            <span className="text-slate-500 dark:text-slate-400">Company Email:</span>
            <span className="ml-2 text-slate-900 dark:text-white">{company.email}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
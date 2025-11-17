// src/components/KPI.jsx
import React from "react";

export const IconWrapper = ({ children, className = "" }) => (
  <div className={`w-10 h-10 rounded-lg bg-white/20 flex items-center justify-center ${className}`}>
    {children}
  </div>
);

export const KPI = ({ title, value, delta, children, className = "" }) => (
  <div className={`p-4 bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 ${className}`}>
    <div className="flex items-start justify-between">
      <div>
        <div className="text-sm text-slate-400 dark:text-slate-500">{title}</div>
        <div className="text-2xl font-bold mt-1 text-slate-900 dark:text-white">{value}</div>
        {delta && (
          <div className={`text-xs mt-1 ${
            delta.startsWith('-') ? 'text-red-600 dark:text-red-400' : 'text-green-600 dark:text-green-400'
          }`}>
            {delta} since last month
          </div>
        )}
      </div>
      <div>{children}</div>
    </div>
  </div>
);
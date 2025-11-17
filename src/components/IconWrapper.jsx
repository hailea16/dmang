// src/components/IconWrapper.jsx
import React from "react";

const IconWrapper = ({ children, className = "" }) => (
  <div className={`w-10 h-10 rounded-lg bg-white/20 flex items-center justify-center ${className}`}>
    {children}
  </div>
);

export default IconWrapper;
import React, { useState } from "react";
import { Menu, Search } from "lucide-react";

export const Header = ({ isOpen, setIsOpen, setCurrentPage }) => {
  const [q, setQ] = useState("");
  return (
    <header className="fixed left-0 right-0 top-0 h-16 bg-white shadow-sm flex items-center px-4 z-20">
      <div className="flex items-center gap-2">
        <button onClick={() => setIsOpen((s) => !s)} className="p-2 rounded-lg hover:bg-slate-100"><Menu className="w-5 h-5" /></button>
        <div className="text-lg font-bold">Admin Panel</div>
      </div>

      <div className="flex-1 flex items-center justify-center">
        <div className="w-full max-w-2xl flex items-center gap-2 px-3 py-1 rounded-lg border">
          <Search className="w-4 h-4 text-slate-400" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search..." className="flex-1 outline-none" />
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button onClick={() => setCurrentPage('settings')} className="px-3 py-2 rounded-lg hover:bg-slate-100">Settings</button>
      </div>
    </header>
  );
};

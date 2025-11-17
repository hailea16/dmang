import React, { useState } from "react";
import { LayoutDashboard, BarChart3, Users, ShoppingBag, Package, CreditCard, MessageSquare, Calendar as CalendarIcon, FileText, Settings, ChevronDown } from "lucide-react";
// Remove the unused 'User' import from above

export const Sidebar = ({ isOpen, setCurrentPage, currentPage }) => {
  const [openMenu, setOpenMenu] = useState(null);

  const items = [
    { id: "dashboard", icon: LayoutDashboard, label: "Dashboard" },
    { id: "analytics", icon: BarChart3, label: "Analytics", submenu: ["overview", "reports", "insights"] },
    { id: "users", icon: Users, label: "Users", submenu: ["all-users", "roles", "activity"] },
    { id: "commerce", icon: ShoppingBag, label: "Commerce", submenu: ["products", "orders", "customers"] },
    { id: "inventory", icon: Package, label: "Inventory" },
    { id: "transactions", icon: CreditCard, label: "Transactions" },
    { id: "messages", icon: MessageSquare, label: "Messages" },
    { id: "calendar", icon: CalendarIcon, label: "Calendar" },
    { id: "reports", icon: FileText, label: "Reports" },
    { id: "settings", icon: Settings, label: "Settings" },
  ];

  return (
    <aside className={`${isOpen ? "w-72" : "w-20"} transition-all duration-300 bg-slate-800 text-white h-screen p-3 flex flex-col`}>
      <div className="flex items-center gap-3 px-2 py-3">
        <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-blue-500 to-green-400 flex items-center justify-center text-white">AD</div>
        {isOpen && <div className="font-bold">Admin</div>}
      </div>

      <nav className="mt-4 flex-1 overflow-auto">
        <ul className="space-y-2">
          {items.map((it) => (
            <li key={it.id}>
              <button
                onClick={() => {
                  setCurrentPage(it.id);
                  if (it.submenu) setOpenMenu(openMenu === it.id ? null : it.id);
                }}
                className={`w-full flex items-center justify-between gap-3 px-3 py-2 rounded-lg ${currentPage === it.id ? "bg-slate-700" : "hover:bg-slate-700/40"}`}
              >
                <div className="flex items-center gap-3">
                  <it.icon className="w-5 h-5" />
                  {isOpen && <span>{it.label}</span>}
                </div>
                {isOpen && it.submenu && <ChevronDown className={`${openMenu === it.id ? "rotate-180" : ""} transition-transform`} />}
              </button>

              {it.submenu && openMenu === it.id && isOpen && (
                <div className="ml-8 mt-2 space-y-1">
                  {it.submenu.map((s) => (
                    <button key={s} onClick={() => setCurrentPage(s)} className="block w-full text-left px-3 py-2 rounded-lg hover:bg-slate-700/40">{s.replace(/-/g, " ")}</button>
                  ))}
                </div>
              )}
            </li>
          ))}
        </ul>
      </nav>

      <div className="mt-auto px-2 py-3">
        <div className="flex items-center gap-3 bg-slate-700/30 px-2 py-2 rounded-lg">
          <img 
            src="/react.jpg" 
            alt="User profile" 
            className="w-8 h-8 rounded-full object-cover border-2 border-slate-600"
          />
          {isOpen && <div className="text-sm">Hailemichael</div>}
        </div>
      </div>
    </aside>
  );
};
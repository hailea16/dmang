import React, { useState, useEffect } from "react";

// Components
import { Sidebar } from "./components/Sidebar";
import { Header } from "./components/Header";

// Pages
import { DashboardPage } from "./pages/DashboardPage";
import { AnalyticsPage } from "./pages/AnalyticsPage";
import { UsersPage } from "./pages/UsersPage";
import { InventoryPage } from "./pages/InventoryPage";
import { MessagesPage } from "./pages/MessagesPage";
import { CalendarPage } from "./pages/CalendarPage";
import { SettingsPage } from "./pages/SettingsPage";
import { TransactionsPage } from "./pages/TransactionsPage";

// Seed Data
import { usersSeed, inventorySeed, messagesSeed, calendarSeed, kpiData } from "./data/seeds";

export default function App() {
  const [isOpen, setIsOpen] = useState(true);
  const [currentPage, setCurrentPage] = useState("dashboard");

  const [users, setUsers] = useState(usersSeed);
  const [inventory] = useState(inventorySeed); // Remove setInventory since it's not used
  const [messages, setMessages] = useState(messagesSeed);
  const [events, setEvents] = useState(calendarSeed);

  useEffect(() => {
    // Example: simulate periodic refresh
    const tid = setInterval(() => {}, 1000 * 60 * 5);
    return () => clearInterval(tid);
  }, []);

  const renderContent = () => {
    switch (currentPage) {
      case "dashboard":
        return <DashboardPage data={kpiData} />;
      case "analytics":
      case "overview":
      case "insights":
        return <AnalyticsPage />;
      case "users":
      case "all-users":
        return <UsersPage users={users} setUsers={setUsers} />;
      case "roles":
        return <div className="p-6 bg-white dark:bg-slate-800 rounded-2xl shadow-sm">Roles & Permissions (placeholder)</div>;
      case "activity":
        return <div className="p-6 bg-white dark:bg-slate-800 rounded-2xl shadow-sm">User Activity Logs (placeholder)</div>;
      case "commerce":
      case "products":
        return <div className="p-6 bg-white dark:bg-slate-800 rounded-2xl shadow-sm">Products management (placeholder)</div>;
      case "orders":
        return <div className="p-6 bg-white dark:bg-slate-800 rounded-2xl shadow-sm">Orders table (placeholder)</div>;
      case "customers":
        return <div className="p-6 bg-white dark:bg-slate-800 rounded-2xl shadow-sm">Customers (placeholder)</div>;
      case "inventory":
        return <InventoryPage inventory={inventory} />;
      case "transactions":
        return <TransactionsPage />;
      case "messages":
        return <MessagesPage messages={messages} setMessages={setMessages} />;
      case "calendar":
        return <CalendarPage events={events} setEvents={setEvents} />;
      case "reports":
        return <div className="p-6 bg-white dark:bg-slate-800 rounded-2xl shadow-sm">Reports (placeholder)</div>;
      case "settings":
        return <SettingsPage />;
      default:
        return <DashboardPage data={kpiData} />;
    }
  };

  return (
    <div className="flex bg-gray-100 dark:bg-slate-900 min-h-screen">
      <Sidebar isOpen={isOpen} setCurrentPage={setCurrentPage} currentPage={currentPage} />

      <div className="flex-1 ml-0">
        <Header isOpen={isOpen} setIsOpen={setIsOpen} setCurrentPage={setCurrentPage} />

        <main className="pt-20 p-6">{renderContent()}</main>
      </div>
    </div>
  );
}
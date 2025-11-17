import React, { useState, useEffect } from "react";
import { KPI } from "../components/KPI.jsx";
import { Users, ShoppingBag, CreditCard, Package, TrendingUp, TrendingDown } from "lucide-react";
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts";
import IconWrapper from "../components/IconWrapper.jsx";

export const DashboardPage = ({ data }) => {
  const [dashboardData, setDashboardData] = useState({
    users: "1,234",
    orders: "543",
    revenue: 45250,
    inventory: "2,143"
  });

  const [trends, setTrends] = useState({
    users: "4.2%",
    orders: "1.8%", 
    revenue: "7.4%",
    inventory: "-0.8%"
  });

  // Simulate real-time data updates
  useEffect(() => {
    const interval = setInterval(() => {
      // Generate random fluctuations
      const randomChange = (min, max) => (Math.random() * (max - min) + min).toFixed(1);
      
      setDashboardData(prev => {
        const currentUsers = parseInt(prev.users.replace(/,/g, ''));
        const currentOrders = parseInt(prev.orders.replace(/,/g, ''));
        const currentRevenue = prev.revenue;
        const currentInventory = parseInt(prev.inventory.replace(/,/g, ''));
        
        // Calculate new values with small random changes
        const newUsers = Math.max(1000, currentUsers + Math.floor(Math.random() * 20 - 10));
        const newOrders = Math.max(100, currentOrders + Math.floor(Math.random() * 15 - 7));
        const newRevenue = Math.max(30000, currentRevenue + Math.floor(Math.random() * 2000 - 1000));
        const newInventory = Math.max(2000, currentInventory + Math.floor(Math.random() * 30 - 15));
        
        // Update trends based on changes
        setTrends({
          users: `${randomChange(2, 6)}%`,
          orders: `${randomChange(1, 4)}%`,
          revenue: `${randomChange(5, 12)}%`,
          inventory: `${randomChange(-2, 2)}%`
        });

        return {
          users: newUsers.toLocaleString(),
          orders: newOrders.toLocaleString(),
          revenue: newRevenue,
          inventory: newInventory.toLocaleString()
        };
      });
    }, 5000); // Update every 5 seconds

    return () => clearInterval(interval);
  }, []);

  const revenueSeries = [
    { month: "Jan", revenue: 42000, previous: 38000 },
    { month: "Feb", revenue: 51000, previous: 45000 },
    { month: "Mar", revenue: 48000, previous: 42000 },
    { month: "Apr", revenue: 62000, previous: 58000 },
    { month: "May", revenue: 58000, previous: 52000 },
    { month: "Jun", revenue: 71000, previous: 65000 },
    { month: "Jul", revenue: 68000, previous: 62000 },
    { month: "Aug", revenue: 75000, previous: 69000 },
    { month: "Sep", revenue: 82000, previous: 76000 },
    { month: "Oct", revenue: 78000, previous: 72000 },
    { month: "Nov", revenue: 89000, previous: 83000 },
    { month: "Dec", revenue: 95000, previous: 89000 },
  ];

  const topProducts = [
    { name: "Smartphone", sold: 1250, price: 599, trend: "up" },
    { name: "Headphones", sold: 843, price: 199, trend: "up" },
    { name: "Laptop", sold: 467, price: 1199, trend: "up" },
    { name: "Smart Watch", sold: 321, price: 299, trend: "down" },
    { name: "Tablet", sold: 278, price: 449, trend: "up" }
  ];

  // Custom tooltip for the chart
  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white dark:bg-slate-800 p-3 rounded-lg shadow-lg border border-slate-200 dark:border-slate-700">
          <p className="font-semibold text-slate-900 dark:text-white">{label}</p>
          <p className="text-sm text-blue-600 dark:text-blue-400">
            Revenue: <span className="font-semibold">${payload[0].value.toLocaleString()}</span>
          </p>
          <p className="text-sm text-green-600 dark:text-green-400">
            Growth: <span className="font-semibold">
              {(((payload[0].value - revenueSeries.find(item => item.month === label)?.previous) / 
                revenueSeries.find(item => item.month === label)?.previous) * 100).toFixed(1)}%
            </span>
          </p>
        </div>
      );
    }
    return null;
  };

  const getTrendIcon = (trend) => {
    if (trend.startsWith('-')) {
      return <TrendingDown className="w-4 h-4 text-red-500" />;
    }
    return <TrendingUp className="w-4 h-4 text-green-500" />;
  };

  const getTrendColor = (trend) => {
    if (trend.startsWith('-')) {
      return "text-red-600 dark:text-red-400";
    }
    return "text-green-600 dark:text-green-400";
  };

  return (
    <div className="space-y-6">
      {/* Real-time Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <KPI title="Users" value={dashboardData.users} delta={trends.users}>
          <IconWrapper>
            <Users className="w-5 h-5" />
          </IconWrapper>
        </KPI>
        <KPI title="Orders" value={dashboardData.orders} delta={trends.orders}>
          <IconWrapper>
            <ShoppingBag className="w-5 h-5" />
          </IconWrapper>
        </KPI>
        <KPI title="Revenue" value={`$${dashboardData.revenue.toLocaleString()}`} delta={trends.revenue}>
          <IconWrapper>
            <CreditCard className="w-5 h-5" />
          </IconWrapper>
        </KPI>
        <KPI title="Inventory" value={dashboardData.inventory} delta={trends.inventory}>
          <IconWrapper>
            <Package className="w-5 h-5" />
          </IconWrapper>
        </KPI>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Revenue Chart */}
        <div className="lg:col-span-2 p-4 bg-white dark:bg-slate-800 rounded-2xl shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-bold text-lg text-slate-900 dark:text-white">Revenue Analytics</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">Last 12 months performance</p>
            </div>
            <div className="text-right">
              <div className="text-sm text-slate-500 dark:text-slate-400">USD</div>
              <div className="text-lg font-bold text-green-600 dark:text-green-400">
                +{trends.revenue}
              </div>
            </div>
          </div>
          <div style={{ width: "100%", height: 260 }}>
            <ResponsiveContainer>
              <AreaChart data={revenueSeries} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                <defs>
                  <linearGradient id="revenueGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.05} />
                  </linearGradient>
                </defs>
                <XAxis 
                  dataKey="month" 
                  stroke="#64748b"
                  fontSize={12}
                />
                <YAxis 
                  stroke="#64748b"
                  fontSize={12}
                  tickFormatter={(value) => `$${(value / 1000)}k`}
                />
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <Tooltip content={<CustomTooltip />} />
                <Area 
                  type="monotone" 
                  dataKey="revenue" 
                  stroke="#3b82f6" 
                  fill="url(#revenueGrad)" 
                  strokeWidth={2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="flex items-center justify-between mt-4 text-sm">
            <div className="text-slate-600 dark:text-slate-400">
              Total Revenue: <span className="font-semibold text-slate-900 dark:text-white">
                ${revenueSeries.reduce((sum, item) => sum + item.revenue, 0).toLocaleString()}
              </span>
            </div>
            <div className="text-slate-600 dark:text-slate-400">
              Avg. Monthly: <span className="font-semibold text-slate-900 dark:text-white">
                ${Math.round(revenueSeries.reduce((sum, item) => sum + item.revenue, 0) / revenueSeries.length).toLocaleString()}
              </span>
            </div>
          </div>
        </div>

        {/* Top Products */}
        <div className="p-4 bg-white dark:bg-slate-800 rounded-2xl shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-lg text-slate-900 dark:text-white">Top Products</h3>
            <span className="text-xs bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 px-2 py-1 rounded-full">
              Live
            </span>
          </div>
          <div className="space-y-4">
            {topProducts.map((product, index) => (
              <div key={product.name} className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-blue-100 dark:bg-blue-900 flex items-center justify-center text-blue-600 dark:text-blue-400 font-semibold text-sm">
                    {index + 1}
                  </div>
                  <div>
                    <div className="font-medium text-slate-900 dark:text-white">{product.name}</div>
                    <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                      <span>{product.sold.toLocaleString()} sold</span>
                      <div className="flex items-center gap-1">
                        {getTrendIcon(product.trend)}
                        <span className={getTrendColor(product.trend)}>
                          {product.trend === 'up' ? '+12%' : '-3%'}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-semibold text-slate-900 dark:text-white">${product.price}</div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    ${(product.price * product.sold).toLocaleString()}
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 pt-4 border-t border-slate-200 dark:border-slate-700">
            <div className="flex justify-between text-sm">
              <span className="text-slate-600 dark:text-slate-400">Total Sales</span>
              <span className="font-semibold text-slate-900 dark:text-white">
                ${topProducts.reduce((sum, product) => sum + (product.price * product.sold), 0).toLocaleString()}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 bg-white dark:bg-slate-800 rounded-2xl shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-semibold text-slate-900 dark:text-white">Conversion Rate</h4>
              <p className="text-2xl font-bold text-green-600 dark:text-green-400">3.24%</p>
            </div>
            <div className="w-12 h-12 rounded-full bg-green-100 dark:bg-green-900 flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-green-600 dark:text-green-400" />
            </div>
          </div>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">+0.5% from last month</p>
        </div>

        <div className="p-4 bg-white dark:bg-slate-800 rounded-2xl shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-semibold text-slate-900 dark:text-white">Avg. Order Value</h4>
              <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">$156.80</p>
            </div>
            <div className="w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center">
              <CreditCard className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
          </div>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">+$12.30 from last month</p>
        </div>

        <div className="p-4 bg-white dark:bg-slate-800 rounded-2xl shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-semibold text-slate-900 dark:text-white">Customer Satisfaction</h4>
              <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">94.2%</p>
            </div>
            <div className="w-12 h-12 rounded-full bg-purple-100 dark:bg-purple-900 flex items-center justify-center">
              <Users className="w-6 h-6 text-purple-600 dark:text-purple-400" />
            </div>
          </div>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">+2.1% from last month</p>
        </div>
      </div>
    </div>
  );
};
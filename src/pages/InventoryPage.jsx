import React, { useState } from "react";
import { Search } from "lucide-react";

export const InventoryPage = ({ inventory }) => {
  const [q, setQ] = useState("");
  const filtered = inventory.filter(
    (it) => it.name.toLowerCase().includes(q.toLowerCase()) || it.sku.toLowerCase().includes(q.toLowerCase())
  );

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <Search className="w-5 h-5 text-slate-400" />
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search inventory..."
          className="px-3 py-2 rounded-lg border"
        />
      </div>

      <div className="bg-white rounded-2xl shadow-sm p-4 overflow-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="text-sm text-slate-500">
              <th className="p-3">SKU</th>
              <th className="p-3">Name</th>
              <th className="p-3">Qty</th>
              <th className="p-3">Price</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((it) => (
              <tr key={it.id} className="border-t">
                <td className="p-3">{it.sku}</td>
                <td className="p-3">{it.name}</td>
                <td className="p-3">{it.qty}</td>
                <td className="p-3">${it.price}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

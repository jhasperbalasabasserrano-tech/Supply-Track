import { useState } from 'react';
import { TrendingUp, TrendingDown, Search, Filter } from 'lucide-react';
import { useStockMovements } from '../context/StockMovementContext';
import { useInventory } from '../context/InventoryContext';

export function StockMovements() {
  const { movements } = useStockMovements();
  const { items } = useInventory();
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');

  // Ensure arrays are safe
  const safeMovements = movements || [];
  const safeItems = items || [];

  const filteredMovements = safeMovements.filter(movement => {
    const item = safeItems.find(i => i.id === movement.itemId);
    const matchesSearch = item?.name.toLowerCase().includes(search.toLowerCase()) ||
      movement.reason.toLowerCase().includes(search.toLowerCase()) ||
      movement.performedBy.toLowerCase().includes(search.toLowerCase());
    const matchesType = typeFilter === 'all' || movement.type === typeFilter;
    return matchesSearch && matchesType;
  });

  const formatDate = (date: Date | string) => {
    const d = new Date(date);
    return d.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric',
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-800">Stock Movements</h1>
        <p className="text-slate-500 mt-1">Complete history of all stock transactions</p>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-4">
        <div className="flex flex-col md:flex-row gap-4">
          {/* Search */}
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input
              type="text"
              placeholder="Search by item, reason, or person..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
            />
          </div>

          {/* Type Filter */}
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="pl-10 pr-8 py-2.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent appearance-none bg-white min-w-[150px]"
            >
              <option value="all">All Types</option>
              <option value="in">Stock In</option>
              <option value="out">Stock Out</option>
            </select>
          </div>
        </div>
      </div>

      {/* Movements Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="text-left px-6 py-4 text-sm font-semibold text-slate-600">Type</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-slate-600">Item</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-slate-600">Quantity</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-slate-600">Reason</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-slate-600">Performed By</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-slate-600">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredMovements.map(movement => {
                const item = safeItems.find(i => i.id === movement.itemId);
                return (
                  <tr key={movement.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                          movement.type === 'in' ? 'bg-emerald-100' : 'bg-red-100'
                        }`}>
                          {movement.type === 'in' ? (
                            <TrendingUp size={16} className="text-emerald-600" />
                          ) : (
                            <TrendingDown size={16} className="text-red-600" />
                          )}
                        </div>
                        <span className={`font-medium ${movement.type === 'in' ? 'text-emerald-600' : 'text-red-600'}`}>
                          {movement.type === 'in' ? 'Stock In' : 'Stock Out'}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 font-medium text-slate-800">
                      {item?.name || 'Unknown Item'}
                    </td>
                    <td className="px-6 py-4">
                      <span className="font-semibold text-slate-800">{movement.quantity}</span>
                      <span className="text-slate-500 text-sm ml-1">{item?.unit || 'units'}</span>
                    </td>
                    <td className="px-6 py-4 text-slate-600">{movement.reason}</td>
                    <td className="px-6 py-4 text-slate-600">{movement.performedBy}</td>
                    <td className="px-6 py-4 text-slate-500 text-sm">{formatDate(movement.date)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {filteredMovements.length === 0 && (
          <div className="text-center py-12">
            <TrendingUp size={48} className="mx-auto text-slate-300 mb-4" />
            <p className="text-slate-500">No movements found</p>
          </div>
        )}
      </div>
    </div>
  );
}
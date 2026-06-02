import { useInventory } from '../context/InventoryContext';
import { useStockMovements } from '../context/StockMovementContext';
import { categories } from '../data/mockData';
import { Package, AlertTriangle, XCircle, FolderOpen, TrendingUp, TrendingDown, Clock } from 'lucide-react';

interface DashboardProps {
  onNavigate: (page: string) => void;
}

export function Dashboard({ onNavigate }: DashboardProps) {
  const { items } = useInventory();
  const { movements } = useStockMovements();

  // Ensure arrays are safe
  const safeItems = items || [];
  const safeMovements = movements || [];

  // Calculate stats from live data
  const totalItems = safeItems.length;
  const lowStockCount = safeItems.filter(item => item.status === 'low-stock').length;
  const outOfStockCount = safeItems.filter(item => item.status === 'out-of-stock').length;
  const totalCategories = categories.length;

  // Get low stock items
  const lowStockItems = safeItems.filter(item => item.status === 'low-stock' || item.status === 'out-of-stock');

  // Get recent activity (last 10 movements, sorted by date descending)
  const recentActivity = [...safeMovements]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 10);

  const formatDate = (date: Date | string) => {
    const d = new Date(date);
    const now = new Date();
    const diffMs = now.getTime() - d.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    // Show relative time for recent movements
    if (diffMins < 1) {
      return 'Just now';
    } else if (diffMins < 60) {
      return `${diffMins} min ago`;
    } else if (diffHours < 24) {
      return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`;
    } else if (diffDays < 7) {
      return `${diffDays} day${diffDays > 1 ? 's' : ''} ago`;
    } else {
      return d.toLocaleDateString('en-US', { 
        month: 'short', 
        day: 'numeric',
        year: d.getFullYear() !== now.getFullYear() ? 'numeric' : undefined
      });
    }
  };

  const formatFullDate = (date: Date | string) => {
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
        <h1 className="text-2xl font-bold text-slate-800">Dashboard</h1>
        <p className="text-slate-500 mt-1">Overview of your inventory status</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Total Items</p>
              <p className="text-3xl font-bold text-slate-800 mt-1">{totalItems}</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
              <Package size={24} className="text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Low Stock</p>
              <p className="text-3xl font-bold text-amber-600 mt-1">{lowStockCount}</p>
            </div>
            <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center">
              <AlertTriangle size={24} className="text-amber-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Out of Stock</p>
              <p className="text-3xl font-bold text-red-600 mt-1">{outOfStockCount}</p>
            </div>
            <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center">
              <XCircle size={24} className="text-red-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Categories</p>
              <p className="text-3xl font-bold text-slate-800 mt-1">{totalCategories}</p>
            </div>
            <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
              <FolderOpen size={24} className="text-purple-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Low Stock Alerts */}
      {lowStockItems.length > 0 && (
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-200 bg-amber-50">
            <div className="flex items-center gap-2">
              <AlertTriangle size={20} className="text-amber-600" />
              <h2 className="font-semibold text-slate-800">Low Stock Alerts</h2>
            </div>
          </div>
          <div className="divide-y divide-slate-100">
            {lowStockItems.slice(0, 5).map(item => {
              const category = categories.find(c => c.id === item.categoryId);
              const stockPercentage = item.quantity === 0 ? 0 : Math.min((item.quantity / (item.minStock * 2)) * 100, 100);
              
              return (
                <div key={item.id} className="px-5 py-4 flex items-center justify-between">
                  <div className="flex-1">
                    <p className="font-medium text-slate-800">{item.name}</p>
                    <p className="text-sm text-slate-500">{category?.name} • {item.location}</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-32">
                      <div className="flex items-center justify-between text-xs mb-1">
                        <span className="text-slate-500">Stock</span>
                        <span className={`font-medium ${item.quantity === 0 ? 'text-red-600' : 'text-amber-600'}`}>
                          {item.quantity} {item.unit}
                        </span>
                      </div>
                      <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div 
                          className={`h-full rounded-full ${item.quantity === 0 ? 'bg-red-500' : 'bg-amber-500'}`}
                          style={{ width: `${stockPercentage}%` }}
                        />
                      </div>
                    </div>
                    <button 
                      onClick={() => onNavigate('inventory')}
                      className="text-sm text-amber-600 hover:text-amber-700 font-medium"
                    >
                      View
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Recent Activity */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Clock size={20} className="text-slate-500" />
            <h2 className="font-semibold text-slate-800">Recent Activity</h2>
          </div>
          <button 
            onClick={() => onNavigate('movements')}
            className="text-sm text-amber-600 hover:text-amber-700 font-medium"
          >
            View All
          </button>
        </div>
        
        {recentActivity.length > 0 ? (
          <div className="divide-y divide-slate-100">
            {recentActivity.map(movement => {
              const item = safeItems.find(i => i.id === movement.itemId);
              return (
                <div key={movement.id} className="px-5 py-4 flex items-center gap-4 hover:bg-slate-50 transition-colors">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    movement.type === 'in' ? 'bg-emerald-100' : 'bg-red-100'
                  }`}>
                    {movement.type === 'in' ? (
                      <TrendingUp size={18} className="text-emerald-600" />
                    ) : (
                      <TrendingDown size={18} className="text-red-600" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-slate-800 truncate">
                      {movement.type === 'in' ? 'Stock In' : 'Stock Out'}: {item?.name || 'Unknown Item'}
                    </p>
                    <p className="text-sm text-slate-500 truncate">
                      <span className="font-medium">{movement.quantity}</span> {item?.unit || 'units'} • {movement.reason} • by <span className="font-medium">{movement.performedBy}</span>
                    </p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p className="text-sm font-medium text-slate-600">{formatDate(movement.date)}</p>
                    <p className="text-xs text-slate-400">{formatFullDate(movement.date)}</p>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="px-5 py-12 text-center">
            <Clock size={48} className="mx-auto text-slate-300 mb-3" />
            <p className="text-slate-500">No recent activity</p>
            <p className="text-sm text-slate-400 mt-1">Activity will appear here when you add or remove stock</p>
          </div>
        )}
      </div>
    </div>
  );
}
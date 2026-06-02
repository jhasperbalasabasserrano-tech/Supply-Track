import { useState } from 'react';
import { FolderOpen, Package, AlertTriangle, ChevronDown, ChevronRight } from 'lucide-react';
import { useInventory } from '../context/InventoryContext';
import { categories } from '../data/mockData';

export function Categories() {
  const { items } = useInventory();
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null);

  // Ensure items is always an array
  const safeItems = items || [];

  // Calculate category stats from live data
  const categoryStats = categories.map(category => {
    const categoryItems = safeItems.filter(item => item.categoryId === category.id);
    const itemCount = categoryItems.length;
    const lowStockCount = categoryItems.filter(item => item.status === 'low-stock' || item.status === 'out-of-stock').length;
    const totalQuantity = categoryItems.reduce((sum, item) => sum + item.quantity, 0);
    
    return {
      ...category,
      itemCount,
      lowStockCount,
      totalQuantity,
      items: categoryItems,
    };
  });

  const toggleCategory = (categoryId: string) => {
    setExpandedCategory(expandedCategory === categoryId ? null : categoryId);
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-800">Categories</h1>
        <p className="text-slate-500 mt-1">Organize your inventory by category</p>
      </div>

      {/* Category Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {categoryStats.map(category => (
          <div key={category.id} className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            {/* Category Header */}
            <button
              onClick={() => toggleCategory(category.id)}
              className="w-full px-5 py-4 flex items-center justify-between hover:bg-slate-50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div 
                  className="w-12 h-12 rounded-xl flex items-center justify-center"
                  style={{ backgroundColor: `${category.color}20` }}
                >
                  <FolderOpen size={24} style={{ color: category.color }} />
                </div>
                <div className="text-left">
                  <h3 className="font-semibold text-slate-800">{category.name}</h3>
                  <p className="text-sm text-slate-500">{category.itemCount} items</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {category.lowStockCount > 0 && (
                  <span className="flex items-center gap-1 px-2 py-1 bg-amber-100 text-amber-700 rounded-full text-xs font-medium">
                    <AlertTriangle size={12} />
                    {category.lowStockCount}
                  </span>
                )}
                {expandedCategory === category.id ? (
                  <ChevronDown size={20} className="text-slate-400" />
                ) : (
                  <ChevronRight size={20} className="text-slate-400" />
                )}
              </div>
            </button>

            {/* Expanded Items */}
            {expandedCategory === category.id && category.items.length > 0 && (
              <div className="border-t border-slate-100 divide-y divide-slate-100">
                {category.items.slice(0, 5).map(item => (
                  <div key={item.id} className="px-5 py-3 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Package size={16} className="text-slate-400" />
                      <span className="text-sm text-slate-700">{item.name}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-slate-800">{item.quantity} {item.unit}</span>
                      {item.status === 'low-stock' && (
                        <span className="w-2 h-2 rounded-full bg-amber-500" />
                      )}
                      {item.status === 'out-of-stock' && (
                        <span className="w-2 h-2 rounded-full bg-red-500" />
                      )}
                    </div>
                  </div>
                ))}
                {category.items.length > 5 && (
                  <div className="px-5 py-2 text-sm text-slate-500 text-center">
                    +{category.items.length - 5} more items
                  </div>
                )}
              </div>
            )}

            {expandedCategory === category.id && category.items.length === 0 && (
              <div className="border-t border-slate-100 px-5 py-4 text-center text-slate-400 text-sm">
                No items in this category
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
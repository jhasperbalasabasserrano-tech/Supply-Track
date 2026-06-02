import { useState, type ReactElement } from 'react';
import { ArrowLeft, Package, MapPin, TrendingUp, TrendingDown, Clock, AlertTriangle, Printer, Barcode } from 'lucide-react';
import { useInventory } from '../context/InventoryContext';
import { useStockMovements } from '../context/StockMovementContext';
import { categories } from '../data/mockData';
import { getStatusColor, getStatusLabel } from '../utils/helpers';

interface ItemDetailProps {
  itemId: string;
  onBack: () => void;
}

export function ItemDetail({ itemId, onBack }: ItemDetailProps) {
  const { items, updateItem } = useInventory();
  const { movements, addMovement } = useStockMovements();
  const [showModal, setShowModal] = useState(false);
  const [movementType, setMovementType] = useState<'in' | 'out'>('in');
  const [quantity, setQuantity] = useState('');
  const [reason, setReason] = useState('');
  const [showPrintView, setShowPrintView] = useState(false);

  // Find the item - add null check
  const item = items?.find(i => i.id === itemId);

  // Get movements for this item - add null checks
  const itemMovements = (movements || []).filter(m => m.itemId === itemId);

  // Show loading or not found state
  if (!item) {
    return (
      <div className="p-6">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-slate-600 hover:text-slate-800 mb-6"
        >
          <ArrowLeft size={20} />
          Back to Inventory
        </button>
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-12 text-center">
          <Package size={48} className="mx-auto text-slate-300 mb-4" />
          <h2 className="text-xl font-semibold text-slate-800 mb-2">Item Not Found</h2>
          <p className="text-slate-500">The item you're looking for doesn't exist or has been deleted.</p>
        </div>
      </div>
    );
  }

  const category = categories.find(c => c.id === item.categoryId);

  // Ensure barcode exists
  const barcode = item.barcode || 'N/A';
  const sku = item.sku || 'N/A';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const qty = parseInt(quantity);
    if (isNaN(qty) || qty <= 0) {
      alert('Please enter a valid quantity');
      return;
    }

    if (movementType === 'out' && qty > item.quantity) {
      alert('Cannot remove more than available stock');
      return;
    }

    // Update item quantity
    const newQuantity = movementType === 'in' 
      ? item.quantity + qty 
      : item.quantity - qty;

    const newStatus = newQuantity === 0 ? 'out-of-stock' : 
                      newQuantity <= item.minStock ? 'low-stock' : 'in-stock';

    updateItem(item.id, {
      quantity: newQuantity,
      status: newStatus,
    });

    // Add movement record
    addMovement({
      itemId: item.id,
      type: movementType,
      quantity: qty,
      reason: reason || (movementType === 'in' ? 'Stock replenishment' : 'Stock removal'),
      performedBy: 'Admin',
      date: new Date(),
    });

    // Reset and close modal
    setQuantity('');
    setReason('');
    setShowModal(false);
  };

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

  const handlePrint = () => {
    setShowPrintView(true);
    setTimeout(() => {
      window.print();
    }, 100);
  };

  // Generate barcode pattern (visual representation)
  const generateBarcodePattern = (code: string) => {
    // Safety check - if code is undefined/null/empty, return placeholder
    if (!code || code === 'N/A') {
      return (
        <div className="text-center py-4">
          <p className="text-slate-400">No barcode available</p>
        </div>
      );
    }

    const bars: ReactElement[] = [];
    const barWidth = 2;
    
    for (let i = 0; i < code.length; i++) {
      const charCode = code.charCodeAt(i);
      const pattern = charCode.toString(2).padStart(8, '0');
      
      for (let j = 0; j < pattern.length; j++) {
        const isBar = pattern[j] === '1';
        bars.push(
          <div
            key={`${i}-${j}`}
            style={{
              width: barWidth,
              backgroundColor: isBar ? '#000' : '#fff',
              height: 60,
            }}
          />
        );
      }
      // Add gap between characters
      bars.push(
        <div
          key={`gap-${i}`}
          style={{
            width: barWidth,
            backgroundColor: '#fff',
            height: 60,
          }}
        />
      );
    }
    return bars;
  };

  return (
    <>
      {/* Print View */}
      {showPrintView && (
        <div className="fixed inset-0 bg-white z-50 print:block" id="print-view">
          <div className="max-w-md mx-auto p-8">
            {/* Print Header */}
            <div className="text-center mb-6">
              <h1 className="text-2xl font-bold text-slate-800">SupplyTrack</h1>
              <p className="text-sm text-slate-500">Inventory Management System</p>
            </div>

            {/* Barcode Card */}
            <div className="border-2 border-slate-300 rounded-xl p-6 text-center">
              <div className="mb-4">
                <h2 className="text-xl font-bold text-slate-800">{item.name}</h2>
                <p className="text-sm text-slate-500">{category?.name}</p>
              </div>

              {/* Barcode Visual */}
              <div className="bg-white py-4 px-2 mb-4">
                <div className="flex justify-center">
                  {generateBarcodePattern(barcode)}
                </div>
                <p className="font-mono text-lg mt-2 tracking-widest">{barcode}</p>
              </div>

              {/* Item Info */}
              <div className="grid grid-cols-2 gap-4 text-left border-t border-slate-200 pt-4">
                <div>
                  <p className="text-xs text-slate-500">SKU</p>
                  <p className="font-mono font-semibold">{sku}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">Location</p>
                  <p className="font-semibold">{item.location}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">Unit</p>
                  <p className="font-semibold">{item.unit}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">Min Stock</p>
                  <p className="font-semibold">{item.minStock}</p>
                </div>
              </div>
            </div>

            {/* Print Footer */}
            <div className="mt-6 text-center">
              <p className="text-xs text-slate-400">Printed on {new Date().toLocaleDateString('en-US', { 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
              })}</p>
            </div>

            {/* Close Button (hidden when printing) */}
            <div className="mt-6 text-center print:hidden">
              <button
                onClick={() => setShowPrintView(false)}
                className="px-6 py-2 bg-slate-800 text-white rounded-lg hover:bg-slate-700"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="p-6 space-y-6">
        {/* Back Button */}
        <div className="flex items-center justify-between">
          <button 
            onClick={onBack}
            className="flex items-center gap-2 text-slate-600 hover:text-slate-800 transition-colors"
          >
            <ArrowLeft size={20} />
            Back to Inventory
          </button>
          <button
            onClick={handlePrint}
            className="flex items-center gap-2 px-4 py-2 bg-slate-800 text-white font-medium rounded-lg hover:bg-slate-700 transition-colors"
          >
            <Printer size={18} />
            Print Barcode
          </button>
        </div>

        {/* Item Header */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-slate-100 rounded-xl flex items-center justify-center">
                <Package size={32} className="text-slate-500" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-slate-800">{item.name}</h1>
                <div className="flex items-center gap-3 mt-1">
                  <span className="text-slate-500">{category?.name}</span>
                  <span className="text-slate-300">•</span>
                  <span className="font-mono text-sm text-slate-600">{sku}</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button 
                onClick={() => { setMovementType('in'); setShowModal(true); }}
                className="flex items-center gap-2 px-4 py-2 bg-emerald-500 text-white font-medium rounded-lg hover:bg-emerald-600 transition-colors"
              >
                <TrendingUp size={18} />
                Stock In
              </button>
              <button 
                onClick={() => { setMovementType('out'); setShowModal(true); }}
                disabled={item.quantity === 0}
                className="flex items-center gap-2 px-4 py-2 bg-red-500 text-white font-medium rounded-lg hover:bg-red-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <TrendingDown size={18} />
                Stock Out
              </button>
            </div>
          </div>

          {/* Stats */}
          <div className="border-t border-slate-100 grid grid-cols-2 md:grid-cols-4 divide-x divide-y md:divide-y-0 divide-slate-100">
            <div className="p-5">
              <p className="text-sm text-slate-500">Current Stock</p>
              <p className="text-2xl font-bold text-slate-800 mt-1">{item.quantity} <span className="text-base font-normal text-slate-500">{item.unit}</span></p>
            </div>
            <div className="p-5">
              <p className="text-sm text-slate-500">Min Stock Level</p>
              <p className="text-2xl font-bold text-amber-600 mt-1">{item.minStock} <span className="text-base font-normal text-slate-500">{item.unit}</span></p>
            </div>
            <div className="p-5">
              <p className="text-sm text-slate-500">Status</p>
              <div className="mt-1">
                <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(item.status)}`}>
                  {getStatusLabel(item.status)}
                </span>
              </div>
            </div>
            <div className="p-5">
              <p className="text-sm text-slate-500">Location</p>
              <div className="flex items-center gap-1 mt-1">
                <MapPin size={16} className="text-slate-400" />
                <p className="text-lg font-semibold text-slate-800">{item.location}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Barcode Card */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Barcode size={20} className="text-slate-500" />
              <h2 className="font-semibold text-slate-800">Barcode</h2>
            </div>
            <button
              onClick={handlePrint}
              className="flex items-center gap-2 text-sm text-amber-600 hover:text-amber-700 font-medium"
            >
              <Printer size={16} />
              Print
            </button>
          </div>
          <div className="p-6">
            <div className="bg-slate-50 rounded-xl p-6 text-center">
              {/* Barcode Visual */}
              <div className="bg-white py-4 px-2 mb-4 inline-block rounded-lg border border-slate-200">
                <div className="flex justify-center">
                  {generateBarcodePattern(barcode)}
                </div>
              </div>
              <p className="font-mono text-xl tracking-widest text-slate-800">{barcode}</p>
              <p className="text-sm text-slate-500 mt-2">SKU: {sku}</p>
            </div>
          </div>
        </div>

        {/* Low Stock Warning */}
        {item.status !== 'in-stock' && (
          <div className={`flex items-center gap-3 p-4 rounded-xl ${item.status === 'out-of-stock' ? 'bg-red-50 border border-red-200' : 'bg-amber-50 border border-amber-200'}`}>
            <AlertTriangle size={20} className={item.status === 'out-of-stock' ? 'text-red-600' : 'text-amber-600'} />
            <p className={item.status === 'out-of-stock' ? 'text-red-700' : 'text-amber-700'}>
              {item.status === 'out-of-stock' 
                ? 'This item is out of stock and needs replenishment.'
                : `This item is running low. Consider restocking soon.`
              }
            </p>
          </div>
        )}

        {/* Movement History */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-200">
            <div className="flex items-center gap-2">
              <Clock size={20} className="text-slate-500" />
              <h2 className="font-semibold text-slate-800">Stock Movement History</h2>
            </div>
          </div>

          {itemMovements.length > 0 ? (
            <div className="divide-y divide-slate-100">
              {itemMovements.map(movement => (
                <div key={movement.id} className="px-6 py-4 flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    movement.type === 'in' ? 'bg-emerald-100' : 'bg-red-100'
                  }`}>
                    {movement.type === 'in' ? (
                      <TrendingUp size={18} className="text-emerald-600" />
                    ) : (
                      <TrendingDown size={18} className="text-red-600" />
                    )}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-slate-800">
                      {movement.type === 'in' ? 'Stock In' : 'Stock Out'}: {movement.quantity} {item.unit}
                    </p>
                    <p className="text-sm text-slate-500">{movement.reason} • by {movement.performedBy}</p>
                  </div>
                  <span className="text-sm text-slate-400">{formatDate(movement.date)}</span>
                </div>
              ))}
            </div>
          ) : (
            <div className="px-6 py-8 text-center text-slate-500">
              No movement history yet
            </div>
          )}
        </div>

        {/* Stock Movement Modal */}
        {showModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl w-full max-w-md overflow-hidden">
              <div className={`px-6 py-4 ${movementType === 'in' ? 'bg-emerald-500' : 'bg-red-500'}`}>
                <h2 className="text-xl font-bold text-white">
                  {movementType === 'in' ? 'Add Stock' : 'Remove Stock'}
                </h2>
                <p className="text-white/80 text-sm mt-1">{item.name}</p>
              </div>

              <form onSubmit={handleSubmit} className="p-6 space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Quantity</label>
                  <input
                    type="number"
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    min="1"
                    max={movementType === 'out' ? item.quantity : undefined}
                    placeholder="Enter quantity"
                    className="w-full px-4 py-3 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                    required
                  />
                  {movementType === 'out' && (
                    <p className="text-xs text-slate-500 mt-1">Available: {item.quantity} {item.unit}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Reason</label>
                  <input
                    type="text"
                    value={reason}
                    onChange={(e) => setReason(e.target.value)}
                    placeholder={movementType === 'in' ? 'e.g., Restocking from supplier' : 'e.g., Damaged items'}
                    className="w-full px-4 py-3 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                  />
                </div>

                <div className="flex gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowModal(false)}
                    className="flex-1 px-4 py-3 border border-slate-200 text-slate-600 font-medium rounded-lg hover:bg-slate-50 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className={`flex-1 px-4 py-3 text-white font-medium rounded-lg transition-colors ${
                      movementType === 'in' ? 'bg-emerald-500 hover:bg-emerald-600' : 'bg-red-500 hover:bg-red-600'
                    }`}
                  >
                    Confirm
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

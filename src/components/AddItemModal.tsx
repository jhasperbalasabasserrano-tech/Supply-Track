import { useState, useEffect } from 'react';
import { X, Package, MapPin, Hash, Tag, Layers, AlertCircle, CheckCircle2, Sparkles } from 'lucide-react';
import { useInventory } from '../context/InventoryContext';
import { useStockMovements } from '../context/StockMovementContext';
import { categories } from '../data/mockData';
import { generateBarcode, generateSKU } from '../utils/helpers';

interface AddItemModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AddItemModal({ isOpen, onClose }: AddItemModalProps) {
  const { addItem } = useInventory();
  const { addMovement } = useStockMovements();
  const [formData, setFormData] = useState({
    name: '',
    categoryId: '',
    quantity: 0,
    minStock: 5,
    unit: 'pcs',
    location: '',
  });
  const [previewBarcode, setPreviewBarcode] = useState('');
  const [previewSKU, setPreviewSKU] = useState('');
  const [step, setStep] = useState(1);
  const [showSuccess, setShowSuccess] = useState(false);

  // Generate preview when name or category changes
  useEffect(() => {
    if (formData.name && formData.categoryId) {
      setPreviewBarcode(generateBarcode());
      setPreviewSKU(generateSKU(formData.categoryId, formData.name));
    } else {
      setPreviewBarcode('');
      setPreviewSKU('');
    }
  }, [formData.name, formData.categoryId]);

  const handleChange = (field: string, value: string | number) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = () => {
    if (!formData.name.trim()) {
      alert('Please enter an item name');
      return;
    }
    if (!formData.categoryId) {
      alert('Please select a category');
      return;
    }

    const status = formData.quantity === 0 ? 'out-of-stock' : 
                   formData.quantity <= formData.minStock ? 'low-stock' : 'in-stock';

    // Add the item
    const newItem = addItem({
      name: formData.name.trim(),
      categoryId: formData.categoryId,
      quantity: Number(formData.quantity) || 0,
      minStock: Number(formData.minStock) || 5,
      unit: formData.unit,
      location: formData.location.trim() || 'Not specified',
      status,
    });

    // Add stock movement if initial quantity > 0
    if (formData.quantity > 0) {
      addMovement({
        itemId: newItem.id,
        type: 'in',
        quantity: formData.quantity,
        reason: 'Initial stock - Item added to inventory',
        performedBy: 'Admin',
        date: new Date(),
      });
    } else {
      // Still record that the item was added (even with 0 stock)
      addMovement({
        itemId: newItem.id,
        type: 'in',
        quantity: 0,
        reason: 'Item added to inventory (no initial stock)',
        performedBy: 'Admin',
        date: new Date(),
      });
    }

    // Show success message
    setShowSuccess(true);
    setTimeout(() => {
      handleClose();
    }, 1500);
  };

  const handleClose = () => {
    onClose();
    setFormData({
      name: '',
      categoryId: '',
      quantity: 0,
      minStock: 5,
      unit: 'pcs',
      location: '',
    });
    setPreviewBarcode('');
    setPreviewSKU('');
    setStep(1);
    setShowSuccess(false);
  };

  const canProceedToStep2 = formData.name.trim() && formData.categoryId;

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-3xl w-full max-w-xl overflow-hidden shadow-2xl relative">
        {/* Success Overlay */}
        {showSuccess && (
          <div className="absolute inset-0 bg-emerald-500/95 flex flex-col items-center justify-center z-10 rounded-3xl">
            <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mb-4">
              <CheckCircle2 size={48} className="text-emerald-500" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">Item Added!</h3>
            <p className="text-white/80">{formData.name} has been added to inventory</p>
          </div>
        )}

        {/* Header */}
        <div className="bg-gradient-to-r from-amber-500 to-orange-500 px-6 py-5 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2" />
          
          <div className="relative flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                <Package size={24} className="text-white" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-white">Add New Item</h2>
                <p className="text-white/80 text-sm">Step {step} of 2</p>
              </div>
            </div>
            <button 
              onClick={handleClose}
              className="p-2 hover:bg-white/20 rounded-xl transition-colors"
            >
              <X size={20} className="text-white" />
            </button>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="px-6 pt-4">
          <div className="flex items-center gap-2">
            <div className={`flex items-center gap-2 ${step >= 1 ? 'text-amber-600' : 'text-slate-400'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center font-semibold text-sm ${step >= 1 ? 'bg-amber-100 text-amber-600' : 'bg-slate-100 text-slate-400'}`}>
                {step > 1 ? <CheckCircle2 size={16} /> : '1'}
              </div>
              <span className="text-sm font-medium">Item Details</span>
            </div>
            <div className={`flex-1 h-1 rounded-full ${step >= 2 ? 'bg-amber-500' : 'bg-slate-200'}`} />
            <div className={`flex items-center gap-2 ${step >= 2 ? 'text-amber-600' : 'text-slate-400'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center font-semibold text-sm ${step >= 2 ? 'bg-amber-100 text-amber-600' : 'bg-slate-100 text-slate-400'}`}>
                2
              </div>
              <span className="text-sm font-medium">Barcode & Confirm</span>
            </div>
          </div>
        </div>

        {/* Form Content */}
        <div className="p-6">
          {step === 1 && (
            <div className="space-y-5">
              {/* Name */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Item Name <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <Package className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    placeholder="e.g., A4 Copy Paper"
                    className="w-full pl-12 pr-4 py-3 border-2 border-slate-200 rounded-xl focus:outline-none focus:border-amber-500 focus:ring-4 focus:ring-amber-100 transition-all"
                  />
                </div>
              </div>

              {/* Category & Unit Row */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Category <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Tag className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <select
                      value={formData.categoryId}
                      onChange={(e) => handleChange('categoryId', e.target.value)}
                      className="w-full pl-12 pr-4 py-3 border-2 border-slate-200 rounded-xl focus:outline-none focus:border-amber-500 focus:ring-4 focus:ring-amber-100 transition-all appearance-none bg-white"
                    >
                      <option value="">Select...</option>
                      {categories.map(cat => (
                        <option key={cat.id} value={cat.id}>{cat.name}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Unit</label>
                  <div className="relative">
                    <Layers className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <select
                      value={formData.unit}
                      onChange={(e) => handleChange('unit', e.target.value)}
                      className="w-full pl-12 pr-4 py-3 border-2 border-slate-200 rounded-xl focus:outline-none focus:border-amber-500 focus:ring-4 focus:ring-amber-100 transition-all appearance-none bg-white"
                    >
                      <option value="pcs">Pieces</option>
                      <option value="box">Box</option>
                      <option value="pack">Pack</option>
                      <option value="ream">Ream</option>
                      <option value="bottle">Bottle</option>
                      <option value="roll">Roll</option>
                      <option value="set">Set</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Quantity & Min Stock Row */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Initial Quantity</label>
                  <div className="relative">
                    <Hash className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input
                      type="number"
                      value={formData.quantity}
                      onChange={(e) => handleChange('quantity', e.target.value)}
                      min="0"
                      className="w-full pl-12 pr-4 py-3 border-2 border-slate-200 rounded-xl focus:outline-none focus:border-amber-500 focus:ring-4 focus:ring-amber-100 transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Min Stock Alert</label>
                  <div className="relative">
                    <AlertCircle className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input
                      type="number"
                      value={formData.minStock}
                      onChange={(e) => handleChange('minStock', e.target.value)}
                      min="0"
                      className="w-full pl-12 pr-4 py-3 border-2 border-slate-200 rounded-xl focus:outline-none focus:border-amber-500 focus:ring-4 focus:ring-amber-100 transition-all"
                    />
                  </div>
                </div>
              </div>

              {/* Location */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Storage Location</label>
                <div className="relative">
                  <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <input
                    type="text"
                    value={formData.location}
                    onChange={(e) => handleChange('location', e.target.value)}
                    placeholder="e.g., Shelf A-1"
                    className="w-full pl-12 pr-4 py-3 border-2 border-slate-200 rounded-xl focus:outline-none focus:border-amber-500 focus:ring-4 focus:ring-amber-100 transition-all"
                  />
                </div>
              </div>

              {/* Next Button */}
              <button
                onClick={() => setStep(2)}
                disabled={!canProceedToStep2}
                className="w-full py-3 bg-amber-500 text-white font-semibold rounded-xl hover:bg-amber-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Continue to Preview
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-5">
              {/* Success Animation */}
              <div className="text-center py-4">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-emerald-100 rounded-full mb-4">
                  <Sparkles size={32} className="text-emerald-600" />
                </div>
                <h3 className="text-lg font-bold text-slate-800">Ready to Add!</h3>
                <p className="text-slate-500 text-sm mt-1">Review your item details below</p>
              </div>

              {/* Item Summary Card */}
              <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-2xl p-5 border border-slate-200">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h4 className="font-bold text-lg text-slate-800">{formData.name}</h4>
                    <p className="text-slate-500 text-sm">{categories.find(c => c.id === formData.categoryId)?.name}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    formData.quantity === 0 ? 'bg-red-100 text-red-700' :
                    formData.quantity <= formData.minStock ? 'bg-amber-100 text-amber-700' :
                    'bg-emerald-100 text-emerald-700'
                  }`}>
                    {formData.quantity === 0 ? 'Out of Stock' :
                     formData.quantity <= formData.minStock ? 'Low Stock' :
                     'In Stock'}
                  </span>
                </div>
                
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div className="bg-white rounded-xl p-3">
                    <p className="text-2xl font-bold text-slate-800">{formData.quantity}</p>
                    <p className="text-xs text-slate-500">{formData.unit}</p>
                  </div>
                  <div className="bg-white rounded-xl p-3">
                    <p className="text-2xl font-bold text-amber-600">{formData.minStock}</p>
                    <p className="text-xs text-slate-500">min stock</p>
                  </div>
                  <div className="bg-white rounded-xl p-3">
                    <MapPin size={20} className="mx-auto text-slate-400 mb-1" />
                    <p className="text-xs text-slate-500 truncate">{formData.location || 'Not set'}</p>
                  </div>
                </div>
              </div>

              {/* Barcode Preview */}
              {previewBarcode && (
                <div className="bg-slate-800 rounded-xl p-4 text-center">
                  <p className="text-xs text-slate-400 mb-2">Generated Barcode</p>
                  <div className="bg-white rounded-lg py-3 px-4 inline-block">
                    <div className="font-mono text-lg tracking-widest">{previewBarcode}</div>
                  </div>
                  <p className="text-xs text-slate-400 mt-2">SKU: {previewSKU}</p>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex gap-3">
                <button
                  onClick={() => setStep(1)}
                  className="flex-1 py-3 border-2 border-slate-200 text-slate-600 font-semibold rounded-xl hover:bg-slate-50 transition-colors"
                >
                  Back
                </button>
                <button
                  onClick={handleSubmit}
                  className="flex-1 py-3 bg-emerald-500 text-white font-semibold rounded-xl hover:bg-emerald-600 transition-colors"
                >
                  Add Item
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
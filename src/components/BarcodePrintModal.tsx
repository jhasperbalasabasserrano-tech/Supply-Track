import { useState } from 'react';
import { X, Printer } from 'lucide-react';
import { useInventory } from '../context/InventoryContext';
import { BarcodeGenerator } from './BarcodeGenerator';

interface BarcodePrintModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedItems: string[];
  onSelectItems: (items: string[]) => void;
}

export function BarcodePrintModal({ isOpen, onClose, selectedItems, onSelectItems }: BarcodePrintModalProps) {
  const { items } = useInventory();
  const [printSelected, setPrintSelected] = useState(true);

  // Ensure items is always an array
  const safeItems = items || [];
  const safeSelectedItems = selectedItems || [];

  const itemsToPrint = printSelected 
    ? safeItems.filter(item => safeSelectedItems.includes(item.id))
    : safeItems;

  const handlePrint = () => {
    if (itemsToPrint.length === 0) {
      alert('Please select at least one item to print');
      return;
    }
    
    // Open print dialog
    const printWindow = window.open('', '_blank');
    if (!printWindow) {
      alert('Please allow popups to print barcodes');
      return;
    }

    const printContent = `
      <!DOCTYPE html>
      <html>
      <head>
        <title>Print Barcodes</title>
        <style>
          body { font-family: Arial, sans-serif; padding: 20px; }
          .barcode-container {
            display: flex;
            flex-wrap: wrap;
            gap: 10px;
          }
          .barcode-item {
            width: 2.63in;
            height: 1in;
            border: 1px solid #ccc;
            padding: 8px;
            display: flex;
            align-items: center;
            justify-content: space-between;
            page-break-inside: avoid;
          }
          .barcode-item .info {
            flex: 1;
            overflow: hidden;
          }
          .barcode-item .name {
            font-weight: bold;
            font-size: 11px;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
          }
          .barcode-item .sku {
            font-size: 9px;
            color: #666;
          }
          @media print {
            body { padding: 0; }
            .barcode-item { border: 1px solid #000; }
          }
        </style>
      </head>
      <body>
        <div class="barcode-container" id="barcodes"></div>
        <script>
          const items = ${JSON.stringify(itemsToPrint.map(item => ({
            name: item.name,
            sku: item.sku,
            barcode: item.barcode
          })))};
          
          const container = document.getElementById('barcodes');
          items.forEach(item => {
            const div = document.createElement('div');
            div.className = 'barcode-item';
            div.innerHTML = \`
              <div class="info">
                <div class="name">\${item.name}</div>
                <div class="sku">SKU: \${item.sku}</div>
                <div class="sku">\${item.barcode}</div>
              </div>
            \`;
            container.appendChild(div);
          });
          
          window.onload = function() {
            window.print();
            window.close();
          };
        </script>
      </body>
      </html>
    `;

    printWindow.document.write(printContent);
    printWindow.document.close();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-200">
          <div>
            <h2 className="text-xl font-bold text-slate-800">Print Barcodes</h2>
            <p className="text-slate-500 text-sm mt-1">
              {itemsToPrint.length} item(s) selected for printing
            </p>
          </div>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
          >
            <X size={20} className="text-slate-500" />
          </button>
        </div>

        {/* Options */}
        <div className="p-6 border-b border-slate-200 bg-slate-50">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={printSelected}
              onChange={(e) => setPrintSelected(e.target.checked)}
              className="w-4 h-4 rounded border-slate-300 text-amber-500 focus:ring-amber-500"
            />
            <span className="text-sm text-slate-700">Print selected items only</span>
          </label>
        </div>

        {/* Preview */}
        <div className="p-6">
          <h3 className="text-sm font-medium text-slate-700 mb-4">Preview</h3>
          <div className="bg-slate-100 rounded-xl p-4 overflow-auto">
            <div className="flex flex-wrap gap-4">
              {itemsToPrint.slice(0, 6).map(item => (
                <div 
                  key={item.id}
                  className="bg-white p-3 border border-slate-300 rounded-lg"
                  style={{ width: '2.63in', height: '1in' }}
                >
                  <div className="flex items-center justify-between h-full">
                    <div className="flex-1 overflow-hidden">
                      <p className="font-bold text-xs text-slate-800 truncate">{item.name}</p>
                      <p className="text-xs text-slate-500">SKU: {item.sku}</p>
                    </div>
                    <div className="flex-shrink-0 ml-2">
                      <BarcodeGenerator value={item.barcode} width={1.5} height={40} fontSize={8} />
                    </div>
                  </div>
                </div>
              ))}
              {itemsToPrint.length > 6 && (
                <div 
                  className="bg-slate-200 rounded-lg flex items-center justify-center"
                  style={{ width: '2.63in', height: '1in' }}
                >
                  <span className="text-slate-500 text-sm">+{itemsToPrint.length - 6} more</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 p-6 border-t border-slate-200 bg-slate-50">
          <button
            onClick={onClose}
            className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handlePrint}
            disabled={itemsToPrint.length === 0}
            className="flex items-center gap-2 px-6 py-2 bg-amber-500 text-white font-medium rounded-lg hover:bg-amber-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Printer size={18} />
            Print {itemsToPrint.length} Barcode{itemsToPrint.length !== 1 ? 's' : ''}
          </button>
        </div>
      </div>
    </div>
  );
}
import { useEffect, useRef } from 'react';
import { InventoryItem } from '../types';

interface BarcodeGeneratorProps {
  value: string;
  width?: number;
  height?: number;
  displayValue?: boolean;
  fontSize?: number;
}

// Simple Code 128 barcode generator
export function BarcodeGenerator({ 
  value, 
  width = 2, 
  height = 100, 
  displayValue = true,
  fontSize = 14 
}: BarcodeGeneratorProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!canvasRef.current || !value) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Code 128 encoding
    const code128B = {
      ' ': '110110011', '!': '110011011', '"': '110011110', '#': '100110110',
      '$': '100110011', '%': '100110111', '&': '110110010', "'": '110110110',
      '(': '110110111', ')': '111010011', '*': '111010110', '+': '111010111',
      ',': '111011010', '-': '111011011', '.': '111011110', '/': '110101011',
      '0': '110101101', '1': '110110101', '2': '110110110', '3': '111010101',
      '4': '111010110', '5': '111011010', '6': '111011101', '7': '110101011',
      '8': '110101110', '9': '110110101', ':': '110110110', ';': '111010101',
      '<': '111010110', '=': '111011010', '>': '111011101', '?': '110101011',
      '@': '110101110', 'A': '110110101', 'B': '110110110', 'C': '111010101',
      'D': '111010110', 'E': '111011010', 'F': '111011101', 'G': '110101011',
      'H': '110101110', 'I': '110110101', 'J': '110110110', 'K': '111010101',
      'L': '111010110', 'M': '111011010', 'N': '111011101', 'O': '110101011',
      'P': '110101110', 'Q': '110110101', 'R': '110110110', 'S': '111010101',
      'T': '111010110', 'U': '111011010', 'V': '111011101', 'W': '110101011',
      'X': '110101110', 'Y': '110110101', 'Z': '110110110', '[': '111010101',
      '\\': '111010110', ']': '111011010', '^': '111011101', '_': '110101011',
      '`': '110101110', 'a': '110110101', 'b': '110110110', 'c': '111010101',
      'd': '111010110', 'e': '111011010', 'f': '111011101', 'g': '110101011',
      'h': '110101110', 'i': '110110101', 'j': '110110110', 'k': '111010101',
      'l': '111010110', 'm': '111011010', 'n': '111011101', 'o': '110101011',
      'p': '110101110', 'q': '110110101', 'r': '110110110', 's': '111010101',
      't': '111010110', 'u': '111011010', 'v': '111011101', 'w': '110101011',
      'x': '110101110', 'y': '110110101', 'z': '110110110', '{': '111010101',
      '|': '111010110', '}': '111011010', '~': '111011101'
    };

    const startCodeB = '110100100';
    const stopCode = '1100011101011';

    let binaryString = startCodeB;
    for (const char of value) {
      if (code128B[char as keyof typeof code128B]) {
        binaryString += code128B[char as keyof typeof code128B];
      }
    }
    binaryString += stopCode;

    // Calculate dimensions
    const totalBars = binaryString.length;
    const barcodeWidth = totalBars * width;
    const totalHeight = displayValue ? height + fontSize + 10 : height;

    canvas.width = barcodeWidth + 20;
    canvas.height = totalHeight + 10;

    // Clear canvas
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw barcode
    ctx.fillStyle = '#000000';
    let x = 10;
    for (const bit of binaryString) {
      if (bit === '1') {
        ctx.fillRect(x, 5, width, height);
      }
      x += width;
    }

    // Draw text
    if (displayValue) {
      ctx.fillStyle = '#000000';
      ctx.font = `${fontSize}px monospace`;
      ctx.textAlign = 'center';
      ctx.fillText(value, canvas.width / 2, height + fontSize + 10);
    }
  }, [value, width, height, displayValue, fontSize]);

  return <canvas ref={canvasRef} />;
}

// Barcode Label for printing
interface BarcodeLabelProps {
  item: InventoryItem;
  showPrice?: boolean;
}

export function BarcodeLabel({ item, showPrice = false }: BarcodeLabelProps) {
  return (
    <div className="bg-white p-4 border border-slate-300 rounded-lg print:border-black print:shadow-none" style={{ width: '2.63in', height: '1in' }}>
      <div className="flex items-center justify-between h-full">
        <div className="flex-1">
          <p className="font-bold text-sm text-slate-800 truncate">{item.name}</p>
          <p className="text-xs text-slate-500">SKU: {item.sku}</p>
          {showPrice && (
            <p className="font-semibold text-sm text-slate-700 mt-1">${item.unitPrice.toFixed(2)}</p>
          )}
        </div>
        <div className="flex-shrink-0">
          <BarcodeGenerator value={item.barcode} width={1.5} height={50} fontSize={10} />
        </div>
      </div>
    </div>
  );
}

// Print window helper
export function printBarcodes(items: InventoryItem[], showPrice: boolean = false) {
  const printWindow = window.open('', '_blank');
  if (!printWindow) {
    alert('Please allow popups to print barcodes');
    return;
  }

  const labelsHtml = items.map(item => `
    <div style="width: 2.63in; height: 1in; border: 1px solid #000; padding: 8px; box-sizing: border-box; page-break-inside: avoid; margin-bottom: 8px; display: inline-block; margin-right: 8px;">
      <div style="display: flex; align-items: center; height: 100%;">
        <div style="flex: 1; overflow: hidden;">
          <div style="font-weight: bold; font-size: 12px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${item.name}</div>
          <div style="font-size: 10px; color: #666;">SKU: ${item.sku}</div>
          ${showPrice ? `<div style="font-weight: 600; font-size: 12px; margin-top: 4px;">$${item.unitPrice.toFixed(2)}</div>` : ''}
        </div>
        <div style="flex-shrink: 0; margin-left: 8px;">
          <svg id="barcode-${item.id}"></svg>
        </div>
      </div>
    </div>
  `).join('');

  printWindow.document.write(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>Print Barcodes</title>
      <script src="https://cdn.jsdelivr.net/npm/jsbarcode@3.11.5/dist/JsBarcode.all.min.js"></script>
      <style>
        @page {
          size: letter;
          margin: 0.5in;
        }
        body {
          margin: 0;
          padding: 0;
          font-family: Arial, sans-serif;
        }
        .labels-container {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }
        @media print {
          .labels-container > div {
            page-break-inside: avoid;
          }
        }
      </style>
    </head>
    <body>
      <div class="labels-container">
        ${items.map(item => `
          <div style="width: 2.63in; height: 1in; border: 1px solid #000; padding: 8px; box-sizing: border-box; page-break-inside: avoid;">
            <div style="display: flex; align-items: center; height: 100%;">
              <div style="flex: 1; overflow: hidden;">
                <div style="font-weight: bold; font-size: 12px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${item.name}</div>
                <div style="font-size: 10px; color: #666;">SKU: ${item.sku}</div>
                ${showPrice ? `<div style="font-weight: 600; font-size: 12px; margin-top: 4px;">$${item.unitPrice.toFixed(2)}</div>` : ''}
              </div>
              <div style="flex-shrink: 0; margin-left: 8px;">
                <svg id="barcode-${item.id}"></svg>
              </div>
            </div>
          </div>
        `).join('')}
      </div>
      <script>
        ${items.map(item => `
          JsBarcode("#barcode-${item.id}", "${item.barcode}", {
            format: "CODE128",
            width: 1.5,
            height: 40,
            displayValue: true,
            fontSize: 10,
            margin: 0
          });
        `).join('')}
        
        setTimeout(() => {
          window.print();
          window.close();
        }, 500);
      </script>
    </body>
    </html>
  `);
  printWindow.document.close();
}
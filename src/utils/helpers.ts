import { InventoryItem, StockMovement } from '../types';

export function getStatusColor(status: InventoryItem['status']): string {
  switch (status) {
    case 'in-stock':
      return 'bg-emerald-100 text-emerald-800 border-emerald-200';
    case 'low-stock':
      return 'bg-amber-100 text-amber-800 border-amber-200';
    case 'out-of-stock':
      return 'bg-red-100 text-red-800 border-red-200';
    default:
      return 'bg-slate-100 text-slate-800 border-slate-200';
  }
}

export function getStatusLabel(status: InventoryItem['status']): string {
  switch (status) {
    case 'in-stock':
      return 'In Stock';
    case 'low-stock':
      return 'Low Stock';
    case 'out-of-stock':
      return 'Out of Stock';
    default:
      return 'Unknown';
  }
}

export function getStockLevelColor(quantity: number, minStock: number): string {
  if (quantity === 0) {
    return 'bg-red-500';
  }
  if (quantity <= minStock) {
    return 'bg-amber-500';
  }
  return 'bg-emerald-500';
}

export function getStockLevelBg(quantity: number, minStock: number): string {
  if (quantity === 0) {
    return 'bg-red-50 border-red-200';
  }
  if (quantity <= minStock) {
    return 'bg-amber-50 border-amber-200';
  }
  return 'bg-emerald-50 border-emerald-200';
}

export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(date);
}

export function formatDateTime(date: Date): string {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
}

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(value);
}

export function getMovementTypeColor(type: StockMovement['type']): string {
  switch (type) {
    case 'in':
      return 'bg-emerald-100 text-emerald-800';
    case 'out':
      return 'bg-red-100 text-red-800';
    default:
      return 'bg-slate-100 text-slate-800';
  }
}

export function getMovementTypeLabel(type: StockMovement['type']): string {
  switch (type) {
    case 'in':
      return 'Stock In';
    case 'out':
      return 'Stock Out';
    default:
      return 'Unknown';
  }
}

// Generate a unique barcode (EAN-13 format)
export function generateBarcode(): string {
  const prefix = '200'; // Internal product prefix
  const random = Math.floor(Math.random() * 10000000000).toString().padStart(10, '0');
  const base = prefix + random;
  
  // Calculate check digit
  let sum = 0;
  for (let i = 0; i < 12; i++) {
    sum += parseInt(base[i]) * (i % 2 === 0 ? 1 : 3);
  }
  const checkDigit = (10 - (sum % 10)) % 10;
  
  return base + checkDigit;
}

// Generate SKU from category and name
export function generateSKU(categoryId: string, name: string): string {
  const categoryPrefix = categoryId.substring(0, 3).toUpperCase();
  const namePrefix = name.replace(/\s+/g, '').substring(0, 3).toUpperCase();
  const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
  return `${categoryPrefix}-${namePrefix}-${random}`;
}

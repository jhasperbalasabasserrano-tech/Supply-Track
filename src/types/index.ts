export interface InventoryItem {
  id: string;
  name: string;
  sku: string;
  categoryId: string;
  categoryName?: string;
  quantity: number;
  minStock: number;
  unit: string;
  unitPrice: number;
  location: string;
  supplier?: string;
  status: 'in-stock' | 'low-stock' | 'out-of-stock';
  barcode: string;
  lastUpdated: Date;
}

export interface StockMovement {
  id: string;
  itemId: string;
  type: 'in' | 'out';
  quantity: number;
  reason: string;
  performedBy: string;
  date: Date;
}

export interface Category {
  id: string;
  name: string;
  description: string;
  color: string;
  itemCount: number;
  lowStockCount: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'manager' | 'staff';
}

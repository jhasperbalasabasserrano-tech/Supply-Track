import { InventoryItem, Category, StockMovement, User } from '../types';

export const categories: Category[] = [
  { id: 'cat-1', name: 'Writing Supplies', description: 'Pens, pencils, markers, and highlighters', color: '#f59e0b', itemCount: 5, lowStockCount: 2 },
  { id: 'cat-2', name: 'Paper Products', description: 'Notebooks, copy paper, sticky notes', color: '#10b981', itemCount: 4, lowStockCount: 1 },
  { id: 'cat-3', name: 'Desk Accessories', description: 'Staplers, clips, tape, scissors', color: '#3b82f6', itemCount: 4, lowStockCount: 1 },
  { id: 'cat-4', name: 'Filing & Storage', description: 'Folders, binders, file organizers', color: '#8b5cf6', itemCount: 3, lowStockCount: 0 },
  { id: 'cat-5', name: 'Technology', description: 'USB drives, cables, batteries', color: '#ef4444', itemCount: 2, lowStockCount: 1 },
];

export const inventoryItems: InventoryItem[] = [
  { id: 'item-1', name: 'Ballpoint Pens (Box of 12)', sku: 'PEN-001', categoryId: 'cat-1', categoryName: 'Writing Supplies', quantity: 45, minStock: 20, unit: 'box', unitPrice: 4.99, location: 'Shelf A1', supplier: 'OfficeMax', barcode: '2000000000017', lastUpdated: new Date('2024-01-15'), status: 'in-stock' },
  { id: 'item-2', name: 'Gel Pens (Pack of 10)', sku: 'PEN-002', categoryId: 'cat-1', categoryName: 'Writing Supplies', quantity: 8, minStock: 15, unit: 'pack', unitPrice: 6.99, location: 'Shelf A1', supplier: 'OfficeMax', barcode: '2000000000024', lastUpdated: new Date('2024-01-14'), status: 'low-stock' },
  { id: 'item-3', name: 'Highlighters (Pack of 6)', sku: 'HLG-001', categoryId: 'cat-1', categoryName: 'Writing Supplies', quantity: 0, minStock: 10, unit: 'pack', unitPrice: 3.49, location: 'Shelf A2', supplier: 'Staples', barcode: '2000000000031', lastUpdated: new Date('2024-01-10'), status: 'out-of-stock' },
  { id: 'item-4', name: 'Permanent Markers (Box of 12)', sku: 'MRK-001', categoryId: 'cat-1', categoryName: 'Writing Supplies', quantity: 25, minStock: 10, unit: 'box', unitPrice: 8.99, location: 'Shelf A2', supplier: 'Staples', barcode: '2000000000048', lastUpdated: new Date('2024-01-12'), status: 'in-stock' },
  { id: 'item-5', name: 'Mechanical Pencils (Pack of 5)', sku: 'PCL-001', categoryId: 'cat-1', categoryName: 'Writing Supplies', quantity: 3, minStock: 8, unit: 'pack', unitPrice: 5.99, location: 'Shelf A3', supplier: 'OfficeMax', barcode: '2000000000055', lastUpdated: new Date('2024-01-11'), status: 'low-stock' },
  { id: 'item-6', name: 'Copy Paper (500 sheets)', sku: 'PAP-001', categoryId: 'cat-2', categoryName: 'Paper Products', quantity: 120, minStock: 50, unit: 'ream', unitPrice: 12.99, location: 'Shelf B1', supplier: 'PaperCo', barcode: '2000000000062', lastUpdated: new Date('2024-01-15'), status: 'in-stock' },
  { id: 'item-7', name: 'Legal Pads (Pack of 12)', sku: 'PAP-002', categoryId: 'cat-2', categoryName: 'Paper Products', quantity: 18, minStock: 15, unit: 'pack', unitPrice: 9.99, location: 'Shelf B1', supplier: 'PaperCo', barcode: '2000000000079', lastUpdated: new Date('2024-01-13'), status: 'in-stock' },
  { id: 'item-8', name: 'Sticky Notes (Pack of 12)', sku: 'PAP-003', categoryId: 'cat-2', categoryName: 'Paper Products', quantity: 5, minStock: 10, unit: 'pack', unitPrice: 7.99, location: 'Shelf B2', supplier: '3M', barcode: '2000000000086', lastUpdated: new Date('2024-01-09'), status: 'low-stock' },
  { id: 'item-9', name: 'Manila Folders (Box of 100)', sku: 'FIL-001', categoryId: 'cat-4', categoryName: 'Filing & Storage', quantity: 85, minStock: 30, unit: 'box', unitPrice: 15.99, location: 'Shelf C1', supplier: 'OfficeMax', barcode: '2000000000093', lastUpdated: new Date('2024-01-14'), status: 'in-stock' },
  { id: 'item-10', name: 'Hanging Files (Box of 25)', sku: 'FIL-002', categoryId: 'cat-4', categoryName: 'Filing & Storage', quantity: 40, minStock: 20, unit: 'box', unitPrice: 11.99, location: 'Shelf C1', supplier: 'OfficeMax', barcode: '2000000000109', lastUpdated: new Date('2024-01-12'), status: 'in-stock' },
  { id: 'item-11', name: 'Stapler', sku: 'DSK-001', categoryId: 'cat-3', categoryName: 'Desk Accessories', quantity: 12, minStock: 5, unit: 'pcs', unitPrice: 8.99, location: 'Shelf D1', supplier: 'Staples', barcode: '2000000000116', lastUpdated: new Date('2024-01-10'), status: 'in-stock' },
  { id: 'item-12', name: 'Staples (Box of 5000)', sku: 'DSK-002', categoryId: 'cat-3', categoryName: 'Desk Accessories', quantity: 2, minStock: 5, unit: 'box', unitPrice: 4.99, location: 'Shelf D1', supplier: 'Staples', barcode: '2000000000123', lastUpdated: new Date('2024-01-08'), status: 'low-stock' },
  { id: 'item-13', name: 'Paper Clips (Box of 100)', sku: 'DSK-003', categoryId: 'cat-3', categoryName: 'Desk Accessories', quantity: 35, minStock: 10, unit: 'box', unitPrice: 2.99, location: 'Shelf D2', supplier: 'OfficeMax', barcode: '2000000000130', lastUpdated: new Date('2024-01-15'), status: 'in-stock' },
  { id: 'item-14', name: 'Scissors', sku: 'DSK-004', categoryId: 'cat-3', categoryName: 'Desk Accessories', quantity: 8, minStock: 5, unit: 'pcs', unitPrice: 5.99, location: 'Shelf D2', supplier: 'Staples', barcode: '2000000000147', lastUpdated: new Date('2024-01-11'), status: 'in-stock' },
  { id: 'item-15', name: 'USB Flash Drive 32GB', sku: 'TEC-001', categoryId: 'cat-5', categoryName: 'Technology', quantity: 15, minStock: 10, unit: 'pcs', unitPrice: 12.99, location: 'Shelf E1', supplier: 'TechSupply', barcode: '2000000000154', lastUpdated: new Date('2024-01-13'), status: 'in-stock' },
  { id: 'item-16', name: 'AA Batteries (Pack of 8)', sku: 'TEC-002', categoryId: 'cat-5', categoryName: 'Technology', quantity: 4, minStock: 10, unit: 'pack', unitPrice: 8.99, location: 'Shelf E2', supplier: 'TechSupply', barcode: '2000000000161', lastUpdated: new Date('2024-01-07'), status: 'low-stock' },
];

export const stockMovements: StockMovement[] = [
  { id: 'mov-1', itemId: 'item-1', type: 'in', quantity: 20, reason: 'Regular restock', performedBy: 'John Smith', date: new Date('2024-01-15T09:30:00') },
  { id: 'mov-2', itemId: 'item-6', type: 'out', quantity: 10, reason: 'Marketing department request', performedBy: 'Sarah Johnson', date: new Date('2024-01-15T10:15:00') },
  { id: 'mov-3', itemId: 'item-2', type: 'out', quantity: 5, reason: 'Design team order', performedBy: 'Mike Brown', date: new Date('2024-01-14T14:00:00') },
  { id: 'mov-4', itemId: 'item-11', type: 'in', quantity: 5, reason: 'New stock arrival', performedBy: 'John Smith', date: new Date('2024-01-14T11:30:00') },
  { id: 'mov-5', itemId: 'item-8', type: 'out', quantity: 8, reason: 'HR department request', performedBy: 'Emily Davis', date: new Date('2024-01-13T16:45:00') },
  { id: 'mov-6', itemId: 'item-3', type: 'out', quantity: 12, reason: 'Finance team order', performedBy: 'Sarah Johnson', date: new Date('2024-01-10T09:00:00') },
  { id: 'mov-7', itemId: 'item-9', type: 'in', quantity: 50, reason: 'Bulk order delivery', performedBy: 'John Smith', date: new Date('2024-01-12T13:00:00') },
  { id: 'mov-8', itemId: 'item-15', type: 'in', quantity: 10, reason: 'Tech supply restock', performedBy: 'Mike Brown', date: new Date('2024-01-13T10:30:00') },
];

export const users: User[] = [
  { id: 'user-1', name: 'John Smith', email: 'john@company.com', role: 'admin' },
  { id: 'user-2', name: 'Sarah Johnson', email: 'sarah@company.com', role: 'manager' },
  { id: 'user-3', name: 'Mike Brown', email: 'mike@company.com', role: 'staff' },
  { id: 'user-4', name: 'Emily Davis', email: 'emily@company.com', role: 'staff' },
];

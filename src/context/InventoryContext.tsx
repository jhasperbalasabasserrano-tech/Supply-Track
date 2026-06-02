import { createContext, useContext, useState, ReactNode } from 'react';
import { InventoryItem } from '../types';
import { categories, inventoryItems as initialItems } from '../data/mockData';
import { generateBarcode, generateSKU } from '../utils/helpers';

type NewInventoryItemInput = Omit<InventoryItem, 'id' | 'barcode' | 'sku' | 'lastUpdated' | 'categoryName' | 'unitPrice' | 'supplier'> &
  Partial<Pick<InventoryItem, 'categoryName' | 'unitPrice' | 'supplier'>>;

interface InventoryContextType {
  items: InventoryItem[];
  addItem: (item: NewInventoryItemInput) => InventoryItem;
  updateItem: (id: string, updates: Partial<InventoryItem>) => void;
  deleteItem: (id: string) => void;
  getItem: (id: string) => InventoryItem | undefined;
}

const InventoryContext = createContext<InventoryContextType | undefined>(undefined);

export function InventoryProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<InventoryItem[]>(initialItems);

  const addItem = (itemData: NewInventoryItemInput): InventoryItem => {
    const category = categories.find(cat => cat.id === itemData.categoryId);
    const newItem: InventoryItem = {
      ...itemData,
      id: `item-${Date.now()}`,
      sku: generateSKU(itemData.categoryId, itemData.name),
      categoryName: category?.name,
      barcode: generateBarcode(),
      unitPrice: itemData.unitPrice ?? 0,
      supplier: itemData.supplier ?? 'Not specified',
      lastUpdated: new Date(),
    };
    setItems(prev => [newItem, ...prev]);
    return newItem;
  };

  const updateItem = (id: string, updates: Partial<InventoryItem>) => {
    setItems(prev => prev.map(item => 
      item.id === id 
        ? { ...item, ...updates, lastUpdated: new Date() }
        : item
    ));
  };

  const deleteItem = (id: string) => {
    setItems(prev => prev.filter(item => item.id !== id));
  };

  const getItem = (id: string) => {
    return items.find(item => item.id === id);
  };

  return (
    <InventoryContext.Provider value={{ items, addItem, updateItem, deleteItem, getItem }}>
      {children}
    </InventoryContext.Provider>
  );
}

export function useInventory() {
  const context = useContext(InventoryContext);
  if (!context) {
    throw new Error('useInventory must be used within an InventoryProvider');
  }
  return context;
}

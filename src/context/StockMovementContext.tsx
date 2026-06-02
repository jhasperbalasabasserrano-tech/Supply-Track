import { createContext, useContext, useState, ReactNode } from 'react';
import { StockMovement } from '../types';
import { stockMovements as initialMovements } from '../data/mockData';

interface StockMovementContextType {
  movements: StockMovement[];
  addMovement: (movement: Omit<StockMovement, 'id'>) => void;
}

const StockMovementContext = createContext<StockMovementContextType | undefined>(undefined);

export function StockMovementProvider({ children }: { children: ReactNode }) {
  const [movements, setMovements] = useState<StockMovement[]>(initialMovements);

  const addMovement = (movementData: Omit<StockMovement, 'id'>) => {
    const newMovement: StockMovement = {
      ...movementData,
      id: `movement-${Date.now()}`,
    };
    setMovements(prev => [newMovement, ...prev]);
  };

  return (
    <StockMovementContext.Provider value={{ movements, addMovement }}>
      {children}
    </StockMovementContext.Provider>
  );
}

export function useStockMovements() {
  const context = useContext(StockMovementContext);
  if (!context) {
    throw new Error('useStockMovements must be used within a StockMovementProvider');
  }
  return context;
}
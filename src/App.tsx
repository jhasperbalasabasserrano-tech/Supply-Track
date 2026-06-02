import { useState } from 'react';
import { InventoryProvider } from './context/InventoryContext';
import { StockMovementProvider } from './context/StockMovementContext';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { InventoryList } from './components/InventoryList';
import { ItemDetail } from './components/ItemDetail';
import { Categories } from './components/Categories';
import { StockMovements } from './components/StockMovements';
import { Login } from './components/Login';

type Page = 'dashboard' | 'inventory' | 'item-detail' | 'categories' | 'movements';

function AppContent() {
  const [currentPage, setCurrentPage] = useState<Page>('dashboard');
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);
  const [isLoggedIn, setIsLoggedIn] = useState(true);

  const handleSelectItem = (item: { id: string }) => {
    setSelectedItemId(item.id);
    setCurrentPage('item-detail');
  };

  const handleNavigate = (page: string) => {
    setCurrentPage(page as Page);
    if (page !== 'item-detail') {
      setSelectedItemId(null);
    }
  };

  if (!isLoggedIn) {
    return <Login onLogin={() => setIsLoggedIn(true)} />;
  }

  return (
    <div className="flex min-h-screen bg-slate-100">
      <Sidebar 
        currentPage={currentPage} 
        onNavigate={handleNavigate}
        onLogout={() => setIsLoggedIn(false)}
      />
      <main className="flex-1 overflow-auto">
        {currentPage === 'dashboard' && <Dashboard onNavigate={handleNavigate} />}
        {currentPage === 'inventory' && (
          <InventoryList onSelectItem={handleSelectItem} />
        )}
        {currentPage === 'item-detail' && selectedItemId && (
          <ItemDetail 
            itemId={selectedItemId} 
            onBack={() => setCurrentPage('inventory')}
          />
        )}
        {currentPage === 'categories' && <Categories />}
        {currentPage === 'movements' && <StockMovements />}
      </main>
    </div>
  );
}

export default function App() {
  return (
    <InventoryProvider>
      <StockMovementProvider>
        <AppContent />
      </StockMovementProvider>
    </InventoryProvider>
  );
}
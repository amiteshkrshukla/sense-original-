import React, { useState } from 'react';
import { ThemeProvider } from './contexts/ThemeContext';
import { CartProvider } from './contexts/CartContext';
import { Toaster } from './components/ui/sonner';
import { Sidebar } from './components/layout/Sidebar';
import { TopNav } from './components/layout/TopNav';
import { UserHeader } from './components/user/UserHeader';
import { UserFooter } from './components/user/UserFooter';
import { LoginPage } from './pages/LoginPage';
import { Dashboard } from './pages/Dashboard';
import { UserManagement } from './pages/UserManagement';
import { VendorManagement } from './pages/VendorManagement';
import { ProductManagement } from './pages/ProductManagement';
import { CategoryManagement } from './pages/CategoryManagement';
import { OrderManagement } from './pages/OrderManagement';
import {
  CartMonitoring,
  WishlistOverview,
  ReviewModeration,
  NotificationCenter,
  SearchAnalytics,
  AddressManagement
} from './pages/SimplePages';
import { Settings } from './pages/Settings';
import { Shop } from './pages/user/Shop';
import { ProductDetail } from './pages/user/ProductDetail';
import { Cart } from './pages/user/Cart';
import { Checkout, UserDashboard, UserOrders, UserProfile, UserWishlist } from './pages/user/UserPages';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userType, setUserType] = useState<'admin' | 'user'>('user');
  const [currentPage, setCurrentPage] = useState('shop');
  const [selectedProductId, setSelectedProductId] = useState<string>('');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const handleLogin = (type: 'admin' | 'user') => {
    setIsAuthenticated(true);
    setUserType(type);
    setCurrentPage(type === 'admin' ? 'dashboard' : 'shop');
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setCurrentPage(userType === 'admin' ? 'dashboard' : 'shop');
  };

  const handleNavigate = (page: string, productId?: string) => {
    setCurrentPage(page);
    if (productId) {
      setSelectedProductId(productId);
    }
  };

  const renderAdminPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard />;
      case 'users':
        return <UserManagement />;
      case 'vendors':
        return <VendorManagement />;
      case 'products':
        return <ProductManagement />;
      case 'categories':
        return <CategoryManagement />;
      case 'orders':
        return <OrderManagement />;
      case 'carts':
        return <CartMonitoring />;
      case 'wishlists':
        return <WishlistOverview />;
      case 'reviews':
        return <ReviewModeration />;
      case 'notifications':
        return <NotificationCenter />;
      case 'search-analytics':
        return <SearchAnalytics />;
      case 'addresses':
        return <AddressManagement />;
      case 'settings':
        return <Settings />;
      default:
        return <Dashboard />;
    }
  };

  const renderUserPage = () => {
    switch (currentPage) {
      case 'shop':
      case 'categories':
      case 'deals':
      case 'new-arrivals':
        return <Shop onNavigate={handleNavigate} />;
      case 'product-detail':
        return <ProductDetail productId={selectedProductId} onNavigate={handleNavigate} />;
      case 'cart':
        return <Cart onNavigate={handleNavigate} />;
      case 'checkout':
        return <Checkout onNavigate={handleNavigate} />;
      case 'user-dashboard':
        return <UserDashboard onNavigate={handleNavigate} />;
      case 'user-orders':
        return <UserOrders />;
      case 'user-profile':
        return <UserProfile />;
      case 'user-wishlist':
        return <UserWishlist onNavigate={handleNavigate} />;
      default:
        return <Shop onNavigate={handleNavigate} />;
    }
  };

  if (!isAuthenticated) {
    return (
      <ThemeProvider>
        <CartProvider>
          <LoginPage onLogin={handleLogin} />
          <Toaster position="top-right" richColors />
        </CartProvider>
      </ThemeProvider>
    );
  }

  // Admin Dashboard
  if (userType === 'admin') {
    return (
      <ThemeProvider>
        <CartProvider>
          <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
            <Sidebar
              isOpen={isSidebarOpen}
              currentPage={currentPage}
              onNavigate={setCurrentPage}
              onToggle={() => setIsSidebarOpen(!isSidebarOpen)}
            />

            <div
              className="transition-all duration-300"
              style={{
                marginLeft: isSidebarOpen ? '280px' : '80px'
              }}
            >
              <TopNav
                onMenuToggle={() => setIsSidebarOpen(!isSidebarOpen)}
                onLogout={handleLogout}
              />

              <main className="p-6">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentPage}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.2 }}
                  >
                    {renderAdminPage()}
                  </motion.div>
                </AnimatePresence>
              </main>
            </div>

            <Toaster position="top-right" richColors />
          </div>
        </CartProvider>
      </ThemeProvider>
    );
  }

  // User Shopping Experience
  return (
    <ThemeProvider>
      <CartProvider>
        <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex flex-col">
          <UserHeader
            currentPage={currentPage}
            onNavigate={handleNavigate}
            onLogout={handleLogout}
          />

          <main className="flex-1">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentPage}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.2 }}
              >
                {renderUserPage()}
              </motion.div>
            </AnimatePresence>
          </main>

          <UserFooter />

          <Toaster position="top-right" richColors />
        </div>
      </CartProvider>
    </ThemeProvider>
  );
}

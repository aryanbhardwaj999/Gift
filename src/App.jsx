import { useState, useEffect } from 'react';
import { onAuthStateChange } from './firebase/auth';
import Header from './components/Header';
import Hero from './components/Hero';
import Products from './components/Products';
import Queries from './components/Queries';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AuthModal from './components/AuthModal';
import OrderModal from './components/OrderModal';
import Notification from './components/Notification';
import WhatsAppButton from './components/WhatsAppButton';
import './App.css';

function App() {
  const [user, setUser] = useState(null);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showOrderModal, setShowOrderModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [authMode, setAuthMode] = useState('login'); // 'login' or 'register'
  const [notification, setNotification] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChange((user) => {
      setUser(user);
      if (user) {
        setShowAuthModal(false);
      }
    });

    return () => unsubscribe();
  }, []);

  const handleOrderClick = (product) => {
    if (!user) {
      setNotification({
        message: 'Please login or register to place an order',
        type: 'warning'
      });
      setTimeout(() => {
        setShowAuthModal(true);
        setAuthMode('login');
      }, 500);
    } else {
      setSelectedProduct(product);
      setShowOrderModal(true);
    }
  };

  const handleCloseAuthModal = () => {
    setShowAuthModal(false);
  };

  const handleCloseOrderModal = () => {
    setShowOrderModal(false);
    setSelectedProduct(null);
  };

  return (
    <div className="App">
      <Header user={user} onLoginClick={() => { setShowAuthModal(true); setAuthMode('login'); }} />
      <Hero />
      <Products onOrderClick={handleOrderClick} />
      <Queries />
      <Contact />
      <Footer />

      {showAuthModal && (
        <AuthModal
          mode={authMode}
          onClose={handleCloseAuthModal}
          onSwitchMode={(mode) => setAuthMode(mode)}
        />
      )}

      {showOrderModal && user && (
        <OrderModal
          product={selectedProduct}
          user={user}
          onClose={handleCloseOrderModal}
        />
      )}

      {notification && (
        <Notification
          message={notification.message}
          type={notification.type}
          onClose={() => setNotification(null)}
        />
      )}

      <WhatsAppButton />
    </div>
  );
}

export default App;

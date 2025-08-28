import React, { useState, useEffect } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import SplashScreen from './pages/SplashScreen';
import LoginScreen from './pages/LoginScreen';
import StoreRegistrationScreen from './pages/StoreRegistrationScreen';
import InventoryDashboardScreen from './pages/InventoryDashboardScreen';
import AddProductScreen from './pages/AddProductScreen';
import EcologicalPointsScreen from './pages/EcologicalPointsScreen';
import CustomerMapScreen from './pages/CustomerMapScreen';
import StoreProfileScreen from './pages/StoreProfileScreen';
import ProtectedRoute from './components/ProtectedRoute';
import { mockBodegas, mockFamilies } from './mock/data';

export default function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [userType, setUserType] = useState(null); // 'family' or 'store'
  const [bodegas, setBodegas] = useState(mockBodegas);
  const [families, setFamilies] = useState(mockFamilies);
  const navigate = useNavigate();

  useEffect(() => {
    // Simular carga de usuario desde localStorage
    const storedUser = JSON.parse(localStorage.getItem('currentUser'));
    const storedUserType = localStorage.getItem('userType');
    if (storedUser && storedUserType) {
      setCurrentUser(storedUser);
      setUserType(storedUserType);
    }
  }, []);

  const handleLogin = (user, type) => {
    setCurrentUser(user);
    setUserType(type);
    localStorage.setItem('currentUser', JSON.stringify(user));
    localStorage.setItem('userType', type);
  };

  const handleRegisterStore = (newStore) => {
    setBodegas(prev => [...prev, newStore]);
    handleLogin(newStore, 'store');
  };

  const handleUpdateStore = (updatedStore) => {
    setBodegas(prev => prev.map(b => (b.id === updatedStore.id ? updatedStore : b)));
    if (currentUser && currentUser.id === updatedStore.id) {
      setCurrentUser(updatedStore);
      localStorage.setItem('currentUser', JSON.stringify(updatedStore));
    }
  };

  const handleUpdateFamily = (updatedFamily) => {
    setFamilies(prev => prev.map(f => (f.id === updatedFamily.id ? updatedFamily : f)));
    if (currentUser && currentUser.id === updatedFamily.id) {
      setCurrentUser(updatedFamily);
      localStorage.setItem('currentUser', JSON.stringify(updatedFamily));
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setUserType(null);
    localStorage.removeItem('currentUser');
    localStorage.removeItem('userType');
    navigate('/login');
  };

  return (
    <div className="font-sans">
      {currentUser && (
        <div className="fixed top-4 right-4 z-50">
          <button
            onClick={handleLogout}
            className="px-4 py-2 bg-red-500 text-white rounded-full shadow-lg hover:bg-red-600 transition-colors"
          >
            Cerrar Sesión
          </button>
        </div>
      )}
      <Routes>
        <Route path="/" element={<SplashScreen />} />
        <Route path="/login" element={<LoginScreen onLogin={handleLogin} />} />
        <Route path="/store-registration" element={<StoreRegistrationScreen onRegisterStore={handleRegisterStore} />} />

        <Route
          path="/store-dashboard"
          element={
            <ProtectedRoute isAuthenticated={!!currentUser} userType={userType} requiredUserType="store">
              <InventoryDashboardScreen currentUser={currentUser} onUpdateStore={handleUpdateStore} />
            </ProtectedRoute>
          }
        />
        <Route
          path="/add-product"
          element={
            <ProtectedRoute isAuthenticated={!!currentUser} userType={userType} requiredUserType="store">
              <AddProductScreen currentUser={currentUser} onUpdateStore={handleUpdateStore} />
            </ProtectedRoute>
          }
        />
        <Route
          path="/ecological-points"
          element={
            <ProtectedRoute isAuthenticated={!!currentUser}>
              <EcologicalPointsScreen currentUser={currentUser} userType={userType} onUpdateUser={userType === 'store' ? handleUpdateStore : handleUpdateFamily} />
            </ProtectedRoute>
          }
        />
        <Route
          path="/customer-map"
          element={
            <ProtectedRoute isAuthenticated={!!currentUser} userType={userType} requiredUserType="family">
              <CustomerMapScreen currentUser={currentUser} onUpdateUser={handleUpdateFamily} />
            </ProtectedRoute>
          }
        />
        <Route
          path="/store-profile"
          element={
            <ProtectedRoute isAuthenticated={!!currentUser} userType={userType} requiredUserType="store">
              <StoreProfileScreen currentUser={currentUser} userType={userType} />
            </ProtectedRoute>
          }
        />
      </Routes>
    </div>
  );
}
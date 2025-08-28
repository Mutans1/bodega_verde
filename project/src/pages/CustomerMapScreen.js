import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Store, CheckCircle2, Star, Package, Tag } from 'lucide-react'; // Importamos Package y Tag
import { mockBodegas } from '../mock/data'; // Usamos mockBodegas directamente
import LoadingSpinner from '../components/LoadingSpinner';

const CustomerMapScreen = ({ currentUser, onUpdateUser, userType }) => {
  const [selectedStore, setSelectedStore] = useState(null);
  const [loading, setLoading] = useState(true);
  const [allBodegas, setAllBodegas] = useState(mockBodegas); // Usamos el mock directamente

  useEffect(() => {
    // Simular carga del mapa
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  // Efecto para actualizar las bodegas si se registran nuevas (simulado)
  useEffect(() => {
    // En una aplicación real, esto vendría de una API o un contexto global
    // Por ahora, asumimos que mockBodegas es la fuente de verdad
    setAllBodegas(mockBodegas);
  }, [mockBodegas]); // Dependencia para que se actualice si mockBodegas cambia (en un entorno real, sería un estado global o prop)


  const handleAddPoints = (storeId, action) => {
    let pointsToAdd = 0;
    let message = '';
    if (action === 'reusableBag') {
      pointsToAdd = 10;
      message = '¡Gracias por usar tu bolsa reutilizable!';
    } else if (action === 'returnBottle') {
      pointsToAdd = 5;
      message = '¡Gracias por devolver tus botellas!';
    }

    if (pointsToAdd > 0) {
      const updatedScore = currentUser.ecoScore + pointsToAdd;
      onUpdateUser({ ...currentUser, ecoScore: updatedScore });
      alert(`${message} Has ganado ${pointsToAdd} puntos. Total: ${updatedScore}`);
    }
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <motion.div
      className="min-h-screen flex flex-col bg-gradient-to-br from-green-50 to-emerald-100 p-4 sm:p-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      <div className="max-w-6xl mx-auto w-full bg-white p-6 sm:p-8 rounded-3xl shadow-2xl border border-gray-200 flex-grow flex flex-col">
        <h2 className="text-4xl font-bold text-center text-gray-800 mb-8 flex items-center justify-center gap-3">
          <MapPin className="w-10 h-10 text-green-600" /> Bodegas Cercanas en El Tambo
        </h2>

        <div className="relative flex-grow min-h-[400px] rounded-2xl overflow-hidden border border-gray-200 shadow-inner">
          {/* Simulación de mapa */}
          <div className="absolute inset-0 bg-gray-200 flex items-center justify-center text-gray-500 text-xl font-semibold">
            <p>Mapa de Huancayo (El Tambo) - Simulación</p>
          </div>
          {/* Marcadores de bodegas */}
          {allBodegas.map(store => ( // Usamos allBodegas aquí
            <motion.div
              key={store.id}
              className="absolute p-2 bg-white rounded-full shadow-lg cursor-pointer flex items-center justify-center"
              style={{
                left: `${(store.location.lng + 75.22) * 10000}%`, // Ajustar para simular posición en el mapa
                top: `${(store.location.lat + 12.07) * 10000}%`, // Ajustar para simular posición en el mapa
                transform: 'translate(-50%, -50%)'
              }}
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setSelectedStore(store)}
            >
              <Store className="w-6 h-6 text-green-600" />
              {store.isPremium && <Star className="absolute -top-1 -right-1 w-4 h-4 text-yellow-500 fill-yellow-500" />}
              {store.ecoScore >= 1000 && <CheckCircle2 className="absolute -bottom-1 -left-1 w-4 h-4 text-green-500 fill-green-500" />}
            </motion.div>
          ))}
        </div>

        <AnimatePresence>
          {selectedStore && (
            <motion.div
              className="mt-6 bg-gray-50 p-6 rounded-2xl shadow-md border border-gray-100"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 50 }}
              transition={{ duration: 0.3 }}
            >
              <h3 className="text-2xl font-bold text-gray-800 mb-2 flex items-center gap-2">
                {selectedStore.name}
                {selectedStore.isPremium && <Star className="w-6 h-6 text-yellow-500 fill-yellow-500" />}
                {selectedStore.ecoScore >= 1000 && <CheckCircle2 className="w-6 h-6 text-green-500 fill-green-500" />}
              </h3>
              <p className="text-gray-600 mb-1 flex items-center gap-1"><MapPin className="w-4 h-4" /> {selectedStore.address}</p>
              <p className="text-gray-600 mb-4">Puntaje Ecológico: <span className="font-bold text-green-600">{selectedStore.ecoScore}</span></p>

              {/* Sección de Productos */}
              <h4 className="text-xl font-bold text-gray-800 mb-3 flex items-center gap-2">
                <Package className="w-6 h-6 text-green-600" /> Productos Disponibles
              </h4>
              {selectedStore.products && selectedStore.products.length > 0 ? (
                <ul className="space-y-2">
                  {selectedStore.products.map(product => (
                    <li key={product.id} className="flex items-center gap-2 text-gray-700">
                      {product.ecoFriendly ? (
                        <CheckCircle2 className="w-5 h-5 text-green-500" />
                      ) : (
                        <Tag className="w-5 h-5 text-gray-400" />
                      )}
                      {product.name} (Stock: {product.stock})
                      {product.expirationDate && <span className="text-sm text-gray-500">(Vence: {product.expirationDate})</span>}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-gray-500">Esta bodega no tiene productos registrados aún.</p>
              )}

              {currentUser && userType === 'family' && (
                <div className="flex flex-col sm:flex-row gap-3 mt-4 border-t pt-4 border-gray-200">
                  <button
                    onClick={() => handleAddPoints(selectedStore.id, 'reusableBag')}
                    className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
                  >
                    Gané puntos por bolsa reutilizable
                  </button>
                  <button
                    onClick={() => handleAddPoints(selectedStore.id, 'returnBottle')}
                    className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
                  >
                    Gané puntos por devolver botellas
                  </button>
                </div>
              )}

              <button
                onClick={() => setSelectedStore(null)}
                className="mt-4 text-gray-500 hover:text-gray-700 text-sm"
              >
                Cerrar detalles
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

export default CustomerMapScreen;
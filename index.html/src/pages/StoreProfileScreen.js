import React from 'react';
import { motion } from 'framer-motion';
import { Store, MapPin, User, Phone, Award, Package, CheckCircle2, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import Button from '../components/Button';

const StoreProfileScreen = ({ currentUser, userType }) => {
  if (!currentUser || userType !== 'store') {
    return <div className="min-h-screen flex items-center justify-center text-gray-600">Acceso denegado o cargando perfil...</div>;
  }

  const products = currentUser.products || [];

  return (
    <motion.div
      className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 p-4 sm:p-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      <div className="max-w-4xl mx-auto bg-white p-6 sm:p-8 rounded-3xl shadow-2xl border border-gray-200">
        <h2 className="text-4xl font-bold text-center text-gray-800 mb-8 flex items-center justify-center gap-3">
          <Store className="w-10 h-10 text-green-600" /> Perfil de Bodega
        </h2>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          <div className="bg-gray-50 p-6 rounded-2xl shadow-md border border-gray-100">
            <h3 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
              Información General
              {currentUser.isPremium && <Star className="w-6 h-6 text-yellow-500 fill-yellow-500" />}
            </h3>
            <p className="text-gray-700 mb-2 flex items-center gap-2"><Store className="w-5 h-5 text-green-500" /> <span className="font-bold">{currentUser.name}</span></p>
            <p className="text-gray-700 mb-2 flex items-center gap-2"><MapPin className="w-5 h-5 text-blue-500" /> {currentUser.address}</p>
            <p className="text-gray-700 mb-2 flex items-center gap-2"><User className="w-5 h-5 text-purple-500" /> {currentUser.owner}</p>
            <p className="text-gray-700 mb-2 flex items-center gap-2"><Phone className="w-5 h-5 text-orange-500" /> {currentUser.contact}</p>
          </div>

          <div className="bg-gray-50 p-6 rounded-2xl shadow-md border border-gray-100">
            <h3 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
              Puntaje Ecológico
            </h3>
            <p className="text-gray-700 mb-2 flex items-center gap-2"><Award className="w-5 h-5 text-yellow-600" /> Puntos: <span className="font-bold text-green-600 text-xl ml-2">{currentUser.ecoScore}</span></p>
            {currentUser.ecoScore >= 1000 ? (
              <p className="text-green-700 font-bold text-lg flex items-center gap-2">
                <CheckCircle2 className="w-6 h-6 fill-green-700" /> ¡Tienes el Sello Verde!
              </p>
            ) : (
              <p className="text-gray-500 text-sm">
                Necesitas 1000 puntos para obtener el Sello Verde. ¡Sigue sumando!
              </p>
            )}
            <Link to="/ecological-points" className="mt-4 inline-block">
              <Button className="bg-blue-500 hover:bg-blue-600 text-white">
                Ver Recompensas
              </Button>
            </Link>
          </div>
        </motion.div>

        <h3 className="text-3xl font-bold text-gray-800 mb-6 text-center flex items-center justify-center gap-3">
          <Package className="w-8 h-8 text-green-600" /> Inventario Destacado
        </h3>
        {products.length === 0 ? (
          <p className="text-center text-gray-500">No hay productos registrados.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {products.slice(0, 4).map(product => ( // Mostrar solo los primeros 4 productos
              <motion.div
                key={product.id}
                className="bg-gray-50 p-4 rounded-xl shadow-sm border border-gray-100"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                <h4 className="text-lg font-semibold text-gray-800">{product.name}</h4>
                <p className="text-gray-600 text-sm">Stock: {product.stock}</p>
                {product.ecoFriendly && (
                  <p className="text-green-600 text-sm flex items-center gap-1">
                    <CheckCircle2 className="w-4 h-4" /> Eco-amigable
                  </p>
                )}
              </motion.div>
            ))}
          </div>
        )}
        <div className="text-center mt-6">
          <Link to="/store-dashboard">
            <Button>
              Ver Inventario Completo
            </Button>
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

export default StoreProfileScreen;
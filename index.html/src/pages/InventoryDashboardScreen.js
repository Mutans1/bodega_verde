import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Package, Plus, Edit, Trash, AlertTriangle, CheckCircle2, Tag } from 'lucide-react';
import Button from '../components/Button';
import { Link } from 'react-router-dom';

const InventoryDashboardScreen = ({ currentUser, onUpdateStore }) => {
  const [products, setProducts] = useState(currentUser?.products || []);

  useEffect(() => {
    if (currentUser && currentUser.products) {
      setProducts(currentUser.products);
    }
  }, [currentUser]);

  const handleDeleteProduct = (productId) => {
    if (window.confirm('¿Estás seguro de que quieres eliminar este producto?')) {
      const updatedProducts = products.filter(p => p.id !== productId);
      setProducts(updatedProducts);
      onUpdateStore({ ...currentUser, products: updatedProducts });
    }
  };

  const getExpirationAlert = (expirationDate) => {
    if (!expirationDate) return null;
    const today = new Date();
    const expiry = new Date(expirationDate);
    const diffTime = expiry.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays <= 7 && diffDays >= 0) {
      return <span className="text-orange-500 text-sm font-medium flex items-center gap-1"><AlertTriangle className="w-4 h-4" /> Vence en {diffDays} días</span>;
    } else if (diffDays < 0) {
      return <span className="text-red-500 text-sm font-medium flex items-center gap-1"><AlertTriangle className="w-4 h-4" /> Vencido</span>;
    }
    return null;
  };

  if (!currentUser) {
    return <div className="min-h-screen flex items-center justify-center text-gray-600">Cargando inventario...</div>;
  }

  return (
    <motion.div
      className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 p-4 sm:p-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      <div className="max-w-4xl mx-auto bg-white p-6 sm:p-8 rounded-3xl shadow-2xl border border-gray-200">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-4xl font-bold text-gray-800 flex items-center gap-3">
            <Package className="w-10 h-10 text-green-600" /> Inventario de {currentUser.name}
          </h2>
          <Link to="/add-product">
            <Button>
              <Plus className="w-5 h-5" /> Añadir Producto
            </Button>
          </Link>
        </div>

        {products.length === 0 ? (
          <motion.div
            className="text-center py-12 text-gray-500"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <p className="text-lg">Aún no tienes productos en tu inventario.</p>
            <p className="text-md mt-2">¡Añade tu primer producto eco-amigable!</p>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <AnimatePresence>
              {products.map((product) => (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  transition={{ duration: 0.3 }}
                  className="bg-gray-50 p-6 rounded-2xl shadow-md border border-gray-100 flex flex-col justify-between"
                >
                  <div>
                    <h3 className="text-xl font-semibold text-gray-800 mb-2">{product.name}</h3>
                    <p className="text-gray-600 mb-1">Stock: <span className="font-bold">{product.stock}</span> unidades</p>
                    {product.ecoFriendly && (
                      <p className="text-green-600 font-medium flex items-center gap-1">
                        <CheckCircle2 className="w-4 h-4" /> Eco-amigable
                      </p>
                    )}
                    {product.expirationDate && (
                      <p className="text-gray-500 text-sm flex items-center gap-1">
                        <Tag className="w-4 h-4" /> Vencimiento: {product.expirationDate}
                      </p>
                    )}
                    {getExpirationAlert(product.expirationDate)}
                  </div>
                  <div className="flex gap-3 mt-4">
                    {/* <Link to={`/edit-product/${product.id}`}>
                      <Button className="bg-blue-500 hover:bg-blue-600 text-white">
                        <Edit className="w-4 h-4" /> Editar
                      </Button>
                    </Link> */}
                    <Button
                      onClick={() => handleDeleteProduct(product.id)}
                      className="bg-red-500 hover:bg-red-600 text-white"
                    >
                      <Trash className="w-4 h-4" /> Eliminar
                    </Button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default InventoryDashboardScreen;
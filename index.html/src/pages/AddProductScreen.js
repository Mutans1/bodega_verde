import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Package, Calendar, CheckCircle2 } from 'lucide-react';
import Input from '../components/Input';
import Button from '../components/Button';
import { useNavigate } from 'react-router-dom';

const AddProductScreen = ({ currentUser, onUpdateStore }) => {
  const [name, setName] = useState('');
  const [stock, setStock] = useState('');
  const [ecoFriendly, setEcoFriendly] = useState(false);
  const [expirationDate, setExpirationDate] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !stock) {
      alert('Por favor, completa el nombre y el stock del producto.');
      return;
    }
    const newProduct = {
      id: `p${Date.now()}`,
      name,
      stock: parseInt(stock),
      ecoFriendly,
      expirationDate: expirationDate || null,
    };

    const updatedProducts = [...(currentUser?.products || []), newProduct];
    onUpdateStore({ ...currentUser, products: updatedProducts });

    alert('Producto añadido con éxito.');
    navigate('/store-dashboard');
  };

  if (!currentUser) {
    return <div className="min-h-screen flex items-center justify-center text-gray-600">Cargando...</div>;
  }

  return (
    <motion.div
      className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-emerald-100 p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      <motion.div
        className="bg-white p-8 rounded-3xl shadow-2xl w-full max-w-md border border-gray-200"
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.6 }}
      >
        <h2 className="text-4xl font-bold text-center text-gray-800 mb-8">
          Añadir Nuevo Producto
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          <Input
            label="Nombre del Producto"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Ej: Bolsas de tela"
          />
          <Input
            label="Stock"
            type="number"
            value={stock}
            onChange={(e) => setStock(e.target.value)}
            placeholder="Ej: 100"
          />
          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              id="ecoFriendly"
              checked={ecoFriendly}
              onChange={(e) => setEcoFriendly(e.target.checked)}
              className="w-5 h-5 text-green-600 bg-gray-100 border-gray-300 rounded focus:ring-green-500"
            />
            <label htmlFor="ecoFriendly" className="text-gray-700 font-medium flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-green-500" /> Es eco-amigable (retornable, reciclable, biodegradable)
            </label>
          </div>
          <Input
            label="Fecha de Vencimiento (Opcional)"
            type="date"
            value={expirationDate}
            onChange={(e) => setExpirationDate(e.target.value)}
          />

          <Button type="submit" className="w-full">
            Añadir Producto <Plus className="w-5 h-5" />
          </Button>
        </form>
      </motion.div>
    </motion.div>
  );
};

export default AddProductScreen;
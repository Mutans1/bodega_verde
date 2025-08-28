import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Store, MapPin, User, Phone } from 'lucide-react';
import Input from '../components/Input';
import Button from '../components/Button';
import { useNavigate } from 'react-router-dom';

const StoreRegistrationScreen = ({ onRegisterStore }) => {
  const [name, setName] = useState('');
  const [address, setAddress] = useState('');
  const [owner, setOwner] = useState('');
  const [contact, setContact] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !address || !owner || !contact) {
      alert('Por favor, completa todos los campos.');
      return;
    }
    // Simulación de registro de bodega
    const newStore = {
      id: `b${Date.now()}`,
      name,
      address,
      owner,
      contact,
      isPremium: false,
      ecoScore: 0,
      products: [],
      location: { lat: -12.0678, lng: -75.2109 } // Coordenadas por defecto para El Tambo
    };
    onRegisterStore(newStore);
    alert('Bodega registrada con éxito. ¡Bienvenido!');
    navigate('/store-dashboard');
  };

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
          Registro de Bodega
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          <Input
            label="Nombre de la Bodega"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Ej: Bodega La Esquina Verde"
          />
          <Input
            label="Dirección (El Tambo)"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="Ej: Av. Huancayo 123"
          />
          <Input
            label="Nombre del Dueño"
            value={owner}
            onChange={(e) => setOwner(e.target.value)}
            placeholder="Ej: Juan Pérez"
          />
          <Input
            label="Contacto (Teléfono/Email)"
            value={contact}
            onChange={(e) => setContact(e.target.value)}
            placeholder="Ej: 987654321"
          />

          <Button type="submit" className="w-full">
            Registrar Bodega <Store className="w-5 h-5" />
          </Button>
        </form>
      </motion.div>
    </motion.div>
  );
};

export default StoreRegistrationScreen;
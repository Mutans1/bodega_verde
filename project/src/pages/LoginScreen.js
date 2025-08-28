import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { LogIn, User, Store } from 'lucide-react';
import Input from '../components/Input';
import Button from '../components/Button';
import { useNavigate } from 'react-router-dom';
import { mockBodegas, mockFamilies } from '../mock/data';

const LoginScreen = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isRegistering, setIsRegistering] = useState(false);
  const [userType, setUserType] = useState('family'); // 'family' or 'store'
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    // Simulación de login
    const foundBodega = mockBodegas.find(b => b.contact === email && password === 'password'); // Usar contact como "email" para mock
    const foundFamily = mockFamilies.find(f => f.contact === email && password === 'password'); // Usar contact como "email" para mock

    if (foundBodega) {
      onLogin(foundBodega, 'store');
      navigate('/store-dashboard');
    } else if (foundFamily) {
      onLogin(foundFamily, 'family');
      navigate('/customer-map');
    } else {
      alert('Credenciales incorrectas. Intenta con "987654321" y "password" para bodega, o "999888777" y "password" para familia.');
    }
  };

  const handleRegister = (e) => {
    e.preventDefault();
    if (userType === 'store') {
      navigate('/store-registration');
    } else {
      // Simulación de registro de familia
      alert('Registro de familia simulado. ¡Bienvenido!');
      onLogin({ id: 'new_f', name: 'Nueva Familia', contact: email, ecoScore: 0 }, 'family');
      navigate('/customer-map');
    }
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
          {isRegistering ? 'Regístrate' : 'Inicia Sesión'}
        </h2>

        <form onSubmit={isRegistering ? handleRegister : handleLogin} className="space-y-6">
          <Input
            label="Email / Contacto"
            type="text"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="tu@email.com o tu número"
          />
          <Input
            label="Contraseña"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder=""
          />

          {isRegistering && (
            <div className="flex items-center justify-center gap-4 mt-4">
              <Button
                type="button"
                onClick={() => setUserType('family')}
                className={`flex-1 ${userType === 'family' ? 'bg-green-500 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
              >
                <User className="w-5 h-5" /> Familia
              </Button>
              <Button
                type="button"
                onClick={() => setUserType('store')}
                className={`flex-1 ${userType === 'store' ? 'bg-green-500 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
              >
                <Store className="w-5 h-5" /> Bodega
              </Button>
            </div>
          )}

          <Button type="submit" className="w-full">
            {isRegistering ? 'Registrarme' : 'Entrar'} <LogIn className="w-5 h-5" />
          </Button>
        </form>

        <p className="text-center text-gray-600 mt-6">
          {isRegistering ? '¿Ya tienes cuenta?' : '¿No tienes cuenta?'}
          <button
            onClick={() => setIsRegistering(!isRegistering)}
            className="text-green-600 font-semibold ml-2 hover:underline"
          >
            {isRegistering ? 'Inicia Sesión' : 'Regístrate aquí'}
          </button>
        </p>
      </motion.div>
    </motion.div>
  );
};

export default LoginScreen;
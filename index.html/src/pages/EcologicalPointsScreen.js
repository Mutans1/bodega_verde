import React from 'react';
import { motion } from 'framer-motion';
import { Award, Leaf, Gift } from 'lucide-react';
import { mockRewards } from '../mock/data';
import Button from '../components/Button';

const EcologicalPointsScreen = ({ currentUser, userType, onUpdateUser }) => {
  if (!currentUser) {
    return <div className="min-h-screen flex items-center justify-center text-gray-600">Cargando puntos...</div>;
  }

  const handleRedeemReward = (reward) => {
    if (currentUser.ecoScore >= reward.pointsCost) {
      if (window.confirm(`¿Estás seguro de que quieres canjear "${reward.name}" por ${reward.pointsCost} puntos?`)) {
        const updatedScore = currentUser.ecoScore - reward.pointsCost;
        onUpdateUser({ ...currentUser, ecoScore: updatedScore });
        alert(`¡Has canjeado "${reward.name}" con éxito! Tus puntos restantes: ${updatedScore}`);
      }
    } else {
      alert(`Necesitas ${reward.pointsCost - currentUser.ecoScore} puntos más para canjear "${reward.name}".`);
    }
  };

  return (
    <motion.div
      className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 p-4 sm:p-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      <div className="max-w-4xl mx-auto bg-white p-6 sm:p-8 rounded-3xl shadow-2xl border border-gray-200">
        <h2 className="text-4xl font-bold text-center text-gray-800 mb-8 flex items-center justify-center gap-3">
          <Award className="w-10 h-10 text-green-600" /> Mis Puntos Ecológicos
        </h2>

        <motion.div
          className="bg-gradient-to-r from-green-100 to-emerald-200 p-6 rounded-2xl text-center mb-8 shadow-inner"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 100 }}
        >
          <p className="text-2xl font-semibold text-gray-700">Puntos Acumulados:</p>
          <p className="text-6xl font-bold text-green-700 mt-2">{currentUser.ecoScore}</p>
          <p className="text-lg text-gray-600 mt-2">
            ¡Sigue sumando puntos con tus acciones responsables!
          </p>
          {userType === 'store' && currentUser.ecoScore >= 1000 && (
            <motion.div
              className="mt-4 flex items-center justify-center gap-2 text-green-800 font-bold text-xl"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
            >
              <Leaf className="w-8 h-8 fill-green-800" /> ¡Tienes el Sello Verde!
            </motion.div>
          )}
        </motion.div>

        <h3 className="text-3xl font-bold text-gray-800 mb-6 text-center">
          Recompensas Disponibles
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {mockRewards.map((reward) => (
            <motion.div
              key={reward.id}
              className="bg-gray-50 p-6 rounded-2xl shadow-md border border-gray-100 flex flex-col items-center text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.1 * mockRewards.indexOf(reward) }}
            >
              <Gift className="w-12 h-12 text-purple-500 mb-4" />
              <h4 className="text-xl font-semibold text-gray-800 mb-2">{reward.name}</h4>
              <p className="text-gray-600 mb-4">Costo: <span className="font-bold text-green-600">{reward.pointsCost} puntos</span></p>
              <Button
                onClick={() => handleRedeemReward(reward)}
                disabled={currentUser.ecoScore < reward.pointsCost}
                className="w-full"
              >
                Canjear
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default EcologicalPointsScreen;
export const mockBodegas = [
  {
    id: 'b1',
    name: 'Bodega Verde Esperanza',
    address: 'Av. Huancayo 123, El Tambo',
    owner: 'Juan Pérez',
    contact: '987654321',
    isPremium: true,
    ecoScore: 1500,
    products: [
      { id: 'p1', name: 'Bolsa de tela reutilizable', stock: 50, ecoFriendly: true, expirationDate: null },
      { id: 'p2', name: 'Jabón artesanal biodegradable', stock: 30, ecoFriendly: true, expirationDate: null },
      { id: 'p3', name: 'Gaseosa (botella retornable)', stock: 100, ecoFriendly: true, expirationDate: '2025-12-31' },
      { id: 'p4', name: 'Arroz Costeño 1kg', stock: 200, ecoFriendly: false, expirationDate: '2024-11-15' },
    ],
    location: { lat: -12.0678, lng: -75.2109 } // Ejemplo de coordenadas en El Tambo
  },
  {
    id: 'b2',
    name: 'El Rincón Ecológico',
    address: 'Jr. Puno 456, El Tambo',
    owner: 'María García',
    contact: '912345678',
    isPremium: false,
    ecoScore: 800,
    products: [
      { id: 'p5', name: 'Detergente ecológico', stock: 20, ecoFriendly: true, expirationDate: null },
      { id: 'p6', name: 'Pan integral orgánico', stock: 15, ecoFriendly: false, expirationDate: '2024-07-20' },
    ],
    location: { lat: -12.0650, lng: -75.2080 }
  },
  {
    id: 'b3',
    name: 'Tienda La Semilla',
    address: 'Calle Real 789, El Tambo',
    owner: 'Carlos López',
    contact: '934567890',
    isPremium: true,
    ecoScore: 2000,
    products: [
      { id: 'p7', name: 'Compost casero', stock: 10, ecoFriendly: true, expirationDate: null },
      { id: 'p8', name: 'Semillas orgánicas', stock: 40, ecoFriendly: true, expirationDate: null },
    ],
    location: { lat: -12.0690, lng: -75.2120 }
  }
];

export const mockFamilies = [
  {
    id: 'f1',
    name: 'Familia Rojas',
    contact: '999888777',
    ecoScore: 500,
  },
  {
    id: 'f2',
    name: 'Familia Quispe',
    contact: '966555444',
    ecoScore: 300,
  }
];

export const mockRewards = [
  { id: 'r1', name: 'Descuento S/5 en tu próxima compra', pointsCost: 200 },
  { id: 'r2', name: 'Bolsa de tela gratis', pointsCost: 300 },
  { id: 'r3', name: 'Plantita de regalo', pointsCost: 500 },
];
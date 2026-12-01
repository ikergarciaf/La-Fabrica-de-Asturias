export const MENU_ITEMS = [
  {
    id: 'c1',
    name: 'La Bestia Asturiana',
    description: 'Jugosa hamburguesa de 180g de novillo asturiano en pan brioche, con cebolla caramelizada, tomate deshidratado, pepinillo, queso ahumado, papada ibérica y salsa cabrales.',
    category: 'Hamburguesas',
    image: '/img/asturiana.jpeg',
    imagePosition: 'center',
    price: '15.00€',
    tags: ['Clásica', 'Astur'],
    badges: ['Top Ventas'],
    allergens: ['Gluten', 'Lácteos'],
    longDescription: 'Todo el sabor de la tierrina en un bocado: jugosa hamburguesa de 180g de novillo asturiano en un suave pan brioche, acompañada de cebolla caramelizada, tomate deshidratado, pepinillo, queso ahumado, papada ibérica crujiente y una auténtica salsa de queso cabrales. (Opción sin gluten disponible).'
  },
  {
    id: 'c2',
    name: 'Doble Smash Serie Oro',
    description: 'La doble smash lleva el pan brioche, doble de carne de novillo asturiano, doble queso vidiago, salsa Emmy o cabrales, cebolla caramelizada y polvo de parmesano.',
    category: 'Hamburguesas',
    image: '/img/serie_oro.jpeg',
    imagePosition: 'center',
    price: '14.50€',
    tags: ['Premium', 'Smash'],
    badges: ['Exclusiva'],
    allergens: ['Gluten', 'Lácteos'],
    longDescription: 'Nuestra increíble doble smash, servida en pan brioche con doble de carne de novillo asturiano, doble ración de auténtico queso vidiago, cebolla caramelizada, polvo de parmesano y a elegir entre salsa Emmy o cabrales.'
  },
  {
    id: 'c3',
    name: 'La Premier League',
    description: '180g de carne de novillo asturiano, queso ahumado de Tineo, patata crujiente ondulada y salsa de mantequilla café de parís.',
    category: 'Hamburguesas',
    image: '/img/premier.jpeg',
    imagePosition: 'center 50%',
    price: '12.00€',
    tags: ['Autor'],
    allergens: ['Gluten', 'Lácteos'],
    longDescription: 'Hamburguesa de autor servida en 100g de pan brioche con 180g de jugosa carne de novillo asturiano, queso ahumado de Tineo, patata crujiente ondulada para darle el toque crujiente perfecto, y salsa de mantequilla café de parís.'
  },
  {
    id: 'c4',
    name: 'La Rompedietas',
    description: '180g de novillo asturiano, queso ahumado, cebolla caramelizada, patatas onduladas, huevo frito e inyección de salsa de huevos rotos.',
    category: 'Hamburguesas',
    image: '/img/premium.jpeg',
    imagePosition: 'center',
    price: '15.00€',
    tags: ['Especial'],
    allergens: ['Gluten', 'Lácteos', 'Huevo'],
    longDescription: 'Nuestra obra magna: 100g de pan brioche y 180g de carne de novillo asturiano, acompañados de queso ahumado, cebolla caramelizada, el crujiente de patatas onduladas y un huevo frito. Viene servida con una espectacular inyección de salsa de huevos rotos para que la rompas tú mismo.'
  },
  {
    id: 'c5',
    name: 'Hamburguesa Guaje',
    description: 'Solo carne y queso. Pan brioche de 100g, 180g de carne de novillo asturiano y queso ahumado.',
    category: 'Hamburguesas',
    image: '/img/guaje.jpeg',
    imagePosition: 'center 45%',
    price: '8.00€',
    tags: ['Sencilla'],
    allergens: ['Gluten', 'Lácteos'],
    longDescription: 'Para los más pequeños o los más puristas: una hamburguesa "Solo carne y queso". Formada por un tierno pan brioche de 100g, 180g de la mejor carne de novillo asturiano y una deliciosa capa de queso ahumado.'
  },
  {
    id: 'c9',
    name: 'La Salvaje Asturiana',
    description: 'Novillo asturiano, queso ahumado de Pría, crema de queso cabrales y cebolla confitada casera.',
    category: 'Hamburguesas',
    image: '/img/salvaje_asturiana.jpeg',
    imagePosition: 'center',
    price: 'Consultar',
    tags: ['Astur', 'Especial'],
    allergens: ['Gluten', 'Lácteos'],
    longDescription: 'Pan brioche con 180 gramos de novillo asturiano, queso de Pría ahumado, crema de queso cabrales y cebolla confitada casera. Contiene gluten y lactosa. Opción de pan sin gluten disponible.'
  },
  {
    id: 'c6',
    name: 'Bocadillo de cachopo',
    description: 'Solomillo ibérico, relleno de jamón ibérico y queso gamoneo.',
    category: 'Bocadillos',
    image: '/img/bocadillo_cachopo.jpeg',
    imagePosition: 'center',
    price: '12.50€',
    tags: ['Especial', 'Ibérico'],
    badges: [],
    allergens: ['Gluten', 'Lácteos'],
    longDescription: 'Solomillo ibérico empanado estilo cachopo, relleno de jamón ibérico y queso gamoneo. Contiene gluten y lactosa.'
  },
  {
    id: 'c7',
    name: 'Bocadillo de chorizo a la sidra',
    description: 'Chorizo asturiano cocido con sidra asturiana.',
    category: 'Bocadillos',
    image: '/img/bocadillo_chorizo_sidra.jpg',
    imagePosition: 'center',
    price: '6.50€',
    tags: ['Clásico'],
    badges: [],
    allergens: ['Gluten'],
    longDescription: 'Chorizo asturiano cocido con sidra de la tierra, servido en pan artesanal. Contiene gluten.'
  },
  {
    id: 'c8',
    name: 'Patatas al cabrales',
    description: 'Patatas fritas con salsa de cabrales.',
    category: 'Acompañamientos',
    image: '/img/patatas_cabrales.jpg',
    imagePosition: 'center',
    price: '4.00€',
    tags: ['Salsa'],
    badges: [],
    allergens: ['Lácteos'],
    longDescription: 'Patatas fritas crujientes bañadas en una cremosa salsa de queso cabrales. Contiene lactosa.'
  },
];

export const TESTIMONIALS = [
  {
    id: 1,
    name: 'Pelayo G.',
    text: '"El Cachopo Burger debería ser patrimonio de la humanidad. Imprescindible si visitas la foodtruck."',
    rating: 5
  },
  {
    id: 2,
    name: 'Covadonga S.',
    text: '"La salsa de sidra BBQ es de otro planeta. Calidad top en formato street food."',
    rating: 5
  },
  {
    id: 3,
    name: 'Lucas M.',
    text: '"Atención de 10 y la comida sale volando. La burger de Gamonéu tiene un sabor potentísimo."',
    rating: 5
  },
  {
    id: 4,
    name: 'Marta R.',
    text: '"Las croquetas de compango son pura magia. Hacía tiempo que no probaba algo tan auténtico."',
    rating: 5
  },
  {
    id: 5,
    name: 'Xuan P.',
    text: '"Un trocito de mi tierra en Madrid. La carne es espectacular, se nota que es ternera asturiana."',
    rating: 5
  },
  {
    id: 6,
    name: 'Elena F.',
    text: '"Ideal para eventos. Los contratamos para nuestra boda y los invitados quedaron alucinados."',
    rating: 5
  },
  {
    id: 7,
    name: 'Rodrigo L.',
    text: '"La tarta de queso Afuega\'l Pitu es obligatoria. El final perfecto para una comida industrial."',
    rating: 5
  },
  {
    id: 8,
    name: 'Sira B.',
    text: '"Crujiente por fuera y jugosa por dentro. La técnica del cachopo en burger es un acierto total."',
    rating: 5
  },
  {
    id: 9,
    name: 'Mateo V.',
    text: '"Buen rollo, buena música y comida de locos. Planazo de domingo en Móstoles."',
    rating: 5
  },
  {
    id: 10,
    name: 'Inés D.',
    text: '"Cada vez que los veo aparcados, paro. No hay fallo con ninguna de sus burgers."',
    rating: 5
  }
];

export const BRAND = {
  name: 'La Fábrica de Asturias',
  tagline: 'Sabor Asturiano sobre Ruedas',
  logo: '/img/logo.png', // Using the uploaded logo image
  colors: {
    primary: '#B8860B', // Muted Gold
    secondary: '#0a0a0a', 
    accent: '#8B0000', 
  }
};

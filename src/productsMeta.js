export const ALL_SIZES = ["XS", "S", "M", "L", "XL"];

export const WHATSAPP_NUMBER = ""; // Opcional: ej. "573001234567"

export const SECTIONS = [
  { id: "all", label: "Todas" },
  { id: "pijamas", label: "Pijamas" },
  { id: "suplementos", label: "Suplementos" },
  { id: "variedades", label: "Variedades" },
  { id: "ropa-deportiva", label: "Ropa deportiva" }
];

// Por defecto, si un producto es único y no encaja en otra sección va en Variedades.
export const DEFAULT_PRODUCT = {
  category: "variedades",
  categoryLabel: "Variedades · Entrega inmediata",
  price: 85000,
  availableSizes: [],
  description: "Producto disponible para entrega inmediata."
};

export const PRODUCTS_META = {
  "pijama-marie": {
    name: "Pijama Marie",
    category: "pijamas",
    categoryLabel: "Pijamas · 2 Piezas · Entrega inmediata",
    price: 85000,
    availableSizes: ["S", "M", "L"],
    description: "Conjunto de pantalón largo y camiseta manga larga blanca con lunares, estampado de Marie y terminaciones fucsia.",
    order: 1
  },
  "pijama-bob-esponja-rosa": {
    name: "Pijama Bob Esponja",
    category: "pijamas",
    categoryLabel: "Pijamas · 3 Piezas · Entrega inmediata",
    price: 95000,
    availableSizes: ["S", "M", "L"],
    description: "Set de 3 piezas con camiseta rosa, short y pantalón largo azul cielo con estampado de Bob Esponja.",
    order: 2
  },
  "pijama-stitch": {
    name: "Pijama Stitch",
    category: "pijamas",
    categoryLabel: "Pijamas · 2 Piezas · Entrega inmediata",
    price: 78000,
    availableSizes: ["XS", "S", "M", "L"],
    description: "Conjunto corto de camiseta holgada y short azul con estampado frontal de Stitch.",
    order: 3
  },
  "pijama-cerezas": {
    name: "Pijama Cerezas Vichy",
    category: "pijamas",
    categoryLabel: "Pijamas · 3 Piezas · Entrega inmediata",
    price: 95000,
    availableSizes: ["S", "M", "L"],
    description: "Set de 3 piezas con camiseta rosa y pantalón largo más short en cuadros vichy con cerezas.",
    order: 4
  },
  "pijama-sulley": {
    name: "Pijama Sulley",
    category: "pijamas",
    categoryLabel: "Pijamas · 2 Piezas · Entrega inmediata",
    price: 85000,
    availableSizes: ["S", "M", "L"],
    description: "Conjunto de pantalón largo y camiseta menta con estampado de Sulley.",
    order: 5
  },
  "pijama-lotso": {
    name: "Pijama Lotso",
    category: "pijamas",
    categoryLabel: "Pijamas · 2 Piezas · Entrega inmediata",
    price: 85000,
    availableSizes: ["XS", "S", "M", "L"],
    description: "Conjunto largo en tono rosa con estampado de Lotso en camiseta y pantalón.",
    order: 6
  },
  "pijama-osito-satin": {
    name: "Pijama Osito Satín",
    category: "pijamas",
    categoryLabel: "Pijamas · 3 Piezas · Entrega inmediata",
    price: 98000,
    availableSizes: ["S", "M", "L"],
    description: "Set de 3 piezas en acabado satinado tono beige con camiseta, short y pantalón largo.",
    order: 7
  },
  "pijama-bob-esponja-pina": {
    name: "Pijama Bob Esponja Piña",
    category: "pijamas",
    categoryLabel: "Pijamas · 3 Piezas · Entrega inmediata",
    price: 95000,
    availableSizes: ["S", "M", "L"],
    description: "Set de 3 piezas con camiseta azul cielo y short más pantalón largo rosa estampado.",
    order: 8
  },
  "pijama-snoopy": {
    name: "Pijama Snoopy Sunday",
    category: "pijamas",
    categoryLabel: "Pijamas · 3 Piezas · Entrega inmediata",
    price: 95000,
    availableSizes: ["S", "M", "L", "XL"],
    description: "Set de 3 piezas con camiseta blanca y short más pantalón largo azul cielo de Snoopy.",
    order: 9
  },
  "cafe-del-sur": {
    name: "Café del Sur",
    category: "variedades",
    categoryLabel: "Variedades · Media libra · Popayán y Cali",
    price: 30000,
    availableSizes: [],
    description: "Buen café tostado del sur, disponible por media libra en Popayán y Cali.",
    order: 10
  }
};

export type Product = {
  id: string;
  name: string;
  price: number;
  category: string;
  brand: string;
  description: string;
  availability: string;
  material?: string;
  rating?: number;
  image: string;
};

export const products: Product[] = [
  {
    id: "wave-runner",
    name: "Wave Runner",
    price: 89,
    category: "Footwear",
    brand: "North Tide",
    description: "A lightweight water-ready sneaker with quick-drying mesh and a grippy deck sole.",
    availability: "In stock",
    material: "Recycled mesh",
    rating: 4.8,
    image: "/products/wave-runner.webp",
  },
  {
    id: "harbor-tote",
    name: "Harbor Tote",
    price: 48,
    category: "Bags",
    brand: "Cape & Moor",
    description: "A spacious everyday tote with reinforced handles and an easy-clean marine lining.",
    availability: "In stock",
    material: "Waxed canvas",
    rating: 4.7,
    image: "/products/harbor-tote.webp",
  },
  {
    id: "tide-watch",
    name: "Tide Watch",
    price: 145,
    category: "Accessories",
    brand: "Meridian",
    description: "A rugged analog watch with 100-meter water resistance and a readable tide dial.",
    availability: "Low stock",
    material: "Stainless steel",
    rating: 4.9,
    image: "/products/tide-watch.webp",
  },
  {
    id: "dock-lamp",
    name: "Dock Lamp",
    price: 64,
    category: "Home",
    brand: "Harbor Glow",
    description: "A rechargeable LED dock lamp with warm dimming and a weather-resistant finish.",
    availability: "In stock",
    material: "Powder-coated aluminum",
    rating: 4.6,
    image: "/products/dock-lamp.webp",
  },
  {
    id: "deck-backpack",
    name: "Deck Backpack",
    price: 72,
    category: "Bags",
    brand: "Blue Current",
    description: "A 22-liter daypack with padded laptop storage and splash-resistant zip pockets.",
    availability: "In stock",
    material: "Ripstop nylon",
    rating: 4.8,
    image: "/products/deck-backpack.webp",
  },
  {
    id: "ocean-speaker",
    name: "Ocean Speaker",
    price: 96,
    category: "Electronics",
    brand: "Salt Audio",
    description: "A portable waterproof speaker tuned for clear sound on beaches and boat decks.",
    availability: "In stock",
    material: "Recycled ABS",
    rating: 4.7,
    image: "/products/ocean-speaker.webp",
  },
  {
    id: "coastal-bottle",
    name: "Coastal Bottle",
    price: 34,
    category: "Drinkware",
    brand: "Stillwater",
    description: "An insulated steel bottle that keeps drinks cold through long coastal adventures.",
    availability: "In stock",
    material: "Double-wall stainless steel",
    rating: 4.9,
    image: "/products/coastal-bottle.webp",
  },
  {
    id: "sailor-sunglasses",
    name: "Sailor Sunglasses",
    price: 58,
    category: "Accessories",
    brand: "Portside Optics",
    description: "Polarized salt-resistant sunglasses with broad coverage and lightweight frames.",
    availability: "In stock",
    material: "TR90 polymer",
    rating: 4.8,
    image: "/products/sailor-sunglasses.webp",
  },
];

export function getProduct(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}

export type PizzaCategory = {
  id: string;
  name: string;
  eyebrow: string;
  image: string;
  description: string;
};

export const pizzaCategories: PizzaCategory[] = [
  {
    id: "classic",
    name: "Classic Pizzas",
    eyebrow: "TIMELESS FAVOURITES",
    image: "https://images.unsplash.com/photo-1579751626657-72bc17010498?auto=format&fit=crop&w=900&q=85",
    description: "The flavours everyone comes back for.",
  },
  {
    id: "vegetarian",
    name: "Vegetarian Pizzas",
    eyebrow: "FRESH & VIBRANT",
    image: "https://images.unsplash.com/photo-1511689660979-10d2b1aada49?auto=format&fit=crop&w=900&q=85",
    description: "A colourful slice of the garden.",
  },
  {
    id: "meat",
    name: "Meat Lovers",
    eyebrow: "BIG, BOLD FLAVOUR",
    image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=900&q=85",
    description: "Loaded toppings for serious cravings.",
  },
  {
    id: "specialty",
    name: "Specialty / Gourmet Pizzas",
    eyebrow: "MADE TO IMPRESS",
    image: "https://images.unsplash.com/photo-1604382355076-af4b0eb60143?auto=format&fit=crop&w=900&q=85",
    description: "Creative combinations, carefully crafted.",
  },
  {
    id: "sides",
    name: "Sides & Appetizers",
    eyebrow: "A LITTLE EXTRA",
    image: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?auto=format&fit=crop&w=900&q=85",
    description: "The perfect companions to your pizza.",
  },
  {
    id: "desserts",
    name: "Beverages & Desserts",
    eyebrow: "SIP. SWEET. REPEAT.",
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=900&q=85",
    description: "Save a little room for something sweet.",
  },
];

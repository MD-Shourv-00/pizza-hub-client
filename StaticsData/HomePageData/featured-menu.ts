export type FeaturedMenuItem = {
  id: string;
  name: string;
  category: string;
  description: string;
  price: number;
  location: string;
  vendorName: string;
  vendorRating: string;
  image: string;
  approved: boolean;
  active: boolean;
  tag?: string;
};

// TODO: Replace this sample array with your database/API response.
// Only records where approved === true and active === true are shown.
export const featuredMenuItems: FeaturedMenuItem[] = [
  {
    id: "pizza-01",
    name: "Margherita Classic",
    category: "Classic Pizzas",
    description: "San Marzano-style tomato, mozzarella, basil and olive oil.",
    price: 590,
    location: "Dhanmondi, Dhaka",
    vendorName: "Crust & Co.",
    vendorRating: "4.9",
    image: "https://images.unsplash.com/photo-1579751626657-72bc17010498?auto=format&fit=crop&w=1000&q=85",
    approved: true,
    active: true,
    tag: "Bestseller",
  },
  {
    id: "pizza-02",
    name: "Pepperoni Heat",
    category: "Meat Lovers",
    description: "A generous layer of pepperoni, mozzarella and house tomato sauce.",
    price: 790,
    location: "Gulshan, Dhaka",
    vendorName: "Fire Oven",
    vendorRating: "4.8",
    image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=1000&q=85",
    approved: true,
    active: true,
    tag: "Popular",
  },
  {
    id: "pizza-03",
    name: "Garden Harvest",
    category: "Vegetarian Pizzas",
    description: "Bell peppers, olives, red onion, mushrooms and fresh herbs.",
    price: 650,
    location: "Uttara, Dhaka",
    vendorName: "Green Slice",
    vendorRating: "4.7",
    image: "https://images.unsplash.com/photo-1511689660979-10d2b1aada49?auto=format&fit=crop&w=1000&q=85",
    approved: true,
    active: true,
  },
  {
    id: "pizza-04",
    name: "Smoky BBQ Chicken",
    category: "Specialty / Gourmet Pizzas",
    description: "Smoky barbecue chicken, red onion and a creamy cheese finish.",
    price: 850,
    location: "Banani, Dhaka",
    vendorName: "The Pizza Lab",
    vendorRating: "4.9",
    image: "https://images.unsplash.com/photo-1604382355076-af4b0eb60143?auto=format&fit=crop&w=1000&q=85",
    approved: true,
    active: true,
    tag: "Chef's pick",
  },
  {
    id: "pizza-05",
    name: "Loaded Garlic Bites",
    category: "Sides & Appetizers",
    description: "Golden baked bites with garlic butter and a cheesy dip.",
    price: 320,
    location: "Mirpur, Dhaka",
    vendorName: "Oven Stories",
    vendorRating: "4.6",
    image: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?auto=format&fit=crop&w=1000&q=85",
    approved: true,
    active: true,
  },
  {
    id: "pizza-06",
    name: "Chocolate Lava Cup",
    category: "Beverages & Desserts",
    description: "A warm chocolate dessert with a soft, molten centre.",
    price: 260,
    location: "Mohammadpur, Dhaka",
    vendorName: "Sweet Crust",
    vendorRating: "4.8",
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=1000&q=85",
    approved: true,
    active: true,
  },
  {
    id: "pizza-07",
    name: "Unapproved Sample",
    category: "Classic Pizzas",
    description: "This item should not appear.",
    price: 500,
    location: "Dhaka",
    vendorName: "Demo Kitchen",
    vendorRating: "4.0",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1000&q=85",
    approved: false,
    active: true,
  },
];

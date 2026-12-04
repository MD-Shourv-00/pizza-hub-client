export type PizzaCategory = {
  id: string;
  name: string;
  eyebrow: string;
  image: string;
  description: string;
};


export const pizzaCategories: PizzaCategory[] = [
  {
    id: "pizza",
    name: "Pizza",
    eyebrow: "FRESH FROM THE OVEN",
    image: "https://images.unsplash.com/photo-1579751626657-72bc17010498?auto=format&fit=crop&w=900&q=85",
    description: "Hot, cheesy pizzas made with fresh ingredients and delicious toppings.",
  },
  {
    id: "burger",
    name: "Burger",
    eyebrow: "BIG & JUICY",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=85",
    description: "Juicy burgers stacked with fresh ingredients and irresistible flavours.",
  },
  {
    id: "pasta",
    name: "Pasta",
    eyebrow: "RICH & CREAMY",
    image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=900&q=85",
    description: "Delicious pasta tossed in rich sauces with fresh herbs and ingredients.",
  },
  {
    id: "sides",
    name: "Sides",
    eyebrow: "PERFECT ADDITIONS",
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=900&q=85",
    description: "Crispy fries, cheesy bites, and tasty sides to complete your meal.",
  },
  {
    id: "dessert",
    name: "Dessert",
    eyebrow: "SWEET INDULGENCE",
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=900&q=85",
    description: "Treat yourself to delightful desserts and something sweet after every meal.",
  },
  {
    id: "drinks",
    name: "Drinks",
    eyebrow: "REFRESH & RECHARGE",
    image: "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=900&q=85",
    description: "Refreshing drinks and cool beverages to make every bite better.",
  },
]

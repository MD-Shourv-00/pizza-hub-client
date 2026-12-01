export const subscriptionPlans = [
  {
    name: "Free",
    price: 0,
    features: [
      "Up to 5 approved menu items",
      "Standard listing",
      "Basic order management",
    ],
  },
  {
    name: "Basic",
    price: 499,
    features: [
      "Up to 25 menu items",
      "Improved listing visibility",
      "Order insights",
    ],
  },
  {
    name: "Pro",
    price: 999,
    features: [
      "Unlimited menu items",
      "Featured homepage placement",
      "Premium badge",
      "Promotional benefits",
    ],
  },
] as const

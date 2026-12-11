export const subscriptionPlans = [
  {
    name: "Free",
    price: 0,
    features: [
      "Up to 5 approved menu items",
      "Standard listing",
      "Basic order management",
    ],
    checkout: false
  },
  {
    name: "Pro",
    price: 20,
    features: [
      "Up to 25 menu items",
      "Improved listing visibility",
      "Order insights",
    ],
    checkout: true
  },
] as const

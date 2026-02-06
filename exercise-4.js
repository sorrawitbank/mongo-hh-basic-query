db.pizzaOrders
  .find(
    {
      $and: [{ quantity: { $lt: 5 } }, { credit_card_type: "mastercard" }],
    },
    { customer_name: 1, quantity: 1, credit_card_type: 1 }
  )
  .sort({ quantity: 1 });

db.pizzaOrders.find(
  {
    $and: [
      { size: "small" },
      { quantity: { $gte: 1 } },
      { quantity: { $lte: 5 } },
    ],
  },
  { size: 1, quantity: 1 }
);

db.pizzaOrders.find(
  {
    $and: [{ quantity: { $gt: 10 } }, { credit_card_type: null }],
  },
  { credit_card_type: 1, quantity: 1 }
);

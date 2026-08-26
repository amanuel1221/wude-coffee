const menuData = [
  // =========================================================
  // DRINKS
  // =========================================================

  {
    id: "drink-001",
    category: "drinks",
    name: "Ethiopian Macchiato",
    price: 120,
    image: "/Menu/drinks/1.webp",
    description:
      "Rich Ethiopian espresso softened with a touch of steamed milk.",
    ingredients: [
      "Ethiopian espresso",
      "Steamed milk",
      "Milk foam",
    ],
  },

  {
    id: "drink-002",
    category: "drinks",
    name: "Wude Special Coffee",
    price: 150,
    image: "/Menu/drinks/2.webp",
    description:
      "Our signature coffee crafted with a rich Ethiopian roast and a smooth finish.",
    ingredients: [
      "Ethiopian coffee",
      "Steamed milk",
      "House blend",
    ],
  },

  {
    id: "drink-003",
    category: "drinks",
    name: "Espresso",
    price: 100,
    image: "/Menu/drinks/3.webp",
    description:
      "A concentrated shot of carefully roasted Ethiopian coffee.",
    ingredients: [
      "Ethiopian espresso beans",
      "Water",
    ],
  },

  {
    id: "drink-004",
    category: "drinks",
    name: "Cappuccino",
    price: 140,
    image: "/Menu/drinks/4.webp",
    description:
      "Bold espresso balanced with silky steamed milk and delicate foam.",
    ingredients: [
      "Espresso",
      "Steamed milk",
      "Milk foam",
    ],
  },

  {
    id: "drink-005",
    category: "drinks",
    name: "Caffè Latte",
    price: 145,
    image: "/Menu/drinks/5.webp",
    description:
      "Smooth espresso blended with creamy steamed milk.",
    ingredients: [
      "Espresso",
      "Steamed milk",
      "Milk foam",
    ],
  },

  {
    id: "drink-006",
    category: "drinks",
    name: "Americano",
    price: 110,
    image: "/Menu/drinks/6.webp",
    description:
      "Espresso and hot water for a clean and balanced cup.",
    ingredients: [
      "Espresso",
      "Hot water",
    ],
  },

  {
    id: "drink-007",
    category: "drinks",
    name: "Mocha",
    price: 155,
    image: "/Menu/drinks/7.webp",
    description:
      "Espresso, chocolate, and steamed milk combined into a rich treat.",
    ingredients: [
      "Espresso",
      "Chocolate",
      "Steamed milk",
    ],
  },

  {
    id: "drink-008",
    category: "drinks",
    name: "Cold Brew",
    price: 150,
    image: "/Menu/drinks/8.webp",
    description:
      "Slow-steeped coffee served chilled for a smooth and refreshing finish.",
    ingredients: [
      "Cold-brew coffee",
      "Water",
      "Ice",
    ],
  },

  {
    id: "drink-009",
    category: "drinks",
    name: "Iced Latte",
    price: 155,
    image: "/Menu/drinks/1.webp",
    description:
      "Smooth espresso and cold milk served over ice.",
    ingredients: [
      "Espresso",
      "Cold milk",
      "Ice",
    ],
  },

  {
    id: "drink-010",
    category: "drinks",
    name: "Fresh Lemonade",
    price: 100,
    image: "/Menu/drinks/10.webp",
    description:
      "Freshly prepared lemonade with a bright and refreshing taste.",
    ingredients: [
      "Fresh lemon",
      "Water",
      "Sugar",
      "Ice",
    ],
  },

  {
    id: "drink-011",
    category: "drinks",
    name: "Fresh Mango Juice",
    price: 130,
    image: "/Menu/drinks/11.webp",
    description:
      "Naturally sweet mango blended into a refreshing fresh juice.",
    ingredients: [
      "Fresh mango",
      "Water",
      "Ice",
    ],
  },

  {
    id: "drink-012",
    category: "drinks",
    name: "Ginger Tea",
    price: 90,
    image: "/Menu/drinks/12.webp",
    description:
      "Warm ginger tea with a naturally aromatic and comforting character.",
    ingredients: [
      "Fresh ginger",
      "Hot water",
      "Honey",
    ],
  },


  // =========================================================
  // SPECIALS
  // =========================================================

  {
    id: "special-001",
    category: "specials",
    name: "Wude Signature Plate",
    price: 280,
    image: "/Menu/specials/1.webp",
    description:
      "A house favorite bringing together comforting flavors in one generous plate.",
    ingredients: [
      "Eggs",
      "Fresh vegetables",
      "Bread",
      "House sauce",
    ],
  },

  {
    id: "special-002",
    category: "specials",
    name: "Coffee House Breakfast",
    price: 260,
    image: "/Menu/specials/2.webp",
    description:
      "A satisfying breakfast pairing fresh food with your choice of coffee.",
    ingredients: [
      "Eggs",
      "Bread",
      "Fresh vegetables",
      "Coffee",
    ],
  },

  {
    id: "special-003",
    category: "specials",
    name: "Wude Club Sandwich",
    price: 280,
    image: "/Menu/specials/3.webp",
    description:
      "A layered sandwich filled with fresh ingredients and house dressing.",
    ingredients: [
      "Bread",
      "Chicken",
      "Lettuce",
      "Tomato",
      "House dressing",
    ],
  },

  {
    id: "special-004",
    category: "specials",
    name: "Chicken Wrap",
    price: 240,
    image: "/Menu/specials/4.webp",
    description:
      "Tender chicken, crisp vegetables, and house sauce wrapped together.",
    ingredients: [
      "Chicken",
      "Lettuce",
      "Tomato",
      "House sauce",
      "Flatbread",
    ],
  },

  {
    id: "special-005",
    category: "specials",
    name: "Avocado Toast",
    price: 220,
    image: "/Menu/specials/5.webp",
    description:
      "Creamy avocado served over toasted bread with fresh toppings.",
    ingredients: [
      "Avocado",
      "Sourdough bread",
      "Tomato",
      "Herbs",
    ],
  },

  {
    id: "special-006",
    category: "specials",
    name: "Wude Pancakes",
    price: 200,
    image: "/Menu/specials/6.webp",
    description:
      "Soft pancakes served with sweet toppings for a relaxed morning.",
    ingredients: [
      "Flour",
      "Eggs",
      "Milk",
      "Butter",
      "Honey",
    ],
  },

  {
    id: "special-007",
    category: "specials",
    name: "Chicken Burger",
    price: 280,
    image: "/Menu/specials/7.webp",
    description:
      "Crispy chicken, fresh vegetables, and house sauce in a toasted bun.",
    ingredients: [
      "Chicken",
      "Burger bun",
      "Lettuce",
      "Tomato",
      "House sauce",
    ],
  },

  {
    id: "special-008",
    category: "specials",
    name: "Wude Toasted Sandwich",
    price: 220,
    image: "/Menu/specials/8.webp",
    description:
      "Golden toasted bread filled with melted cheese and fresh ingredients.",
    ingredients: [
      "Bread",
      "Cheese",
      "Tomato",
      "Onion",
    ],
  },

  {
    id: "special-009",
    category: "specials",
    name: "House Pasta",
    price: 290,
    image: "/Menu/specials/9.webp",
    description:
      "Comforting pasta tossed with a flavorful house-made sauce.",
    ingredients: [
      "Pasta",
      "Tomato sauce",
      "Herbs",
      "Cheese",
    ],
  },

  {
    id: "special-010",
    category: "specials",
    name: "Chicken Pasta",
    price: 320,
    image: "/Menu/specials/10.webp",
    description:
      "Creamy pasta with tender chicken and a rich house sauce.",
    ingredients: [
      "Pasta",
      "Chicken",
      "Cream",
      "Cheese",
      "Herbs",
    ],
  },

  {
    id: "special-011",
    category: "specials",
    name: "Wude Sharing Plate",
    price: 420,
    image: "/Menu/specials/11.webp",
    description:
      "A generous selection designed for sharing around the table.",
    ingredients: [
      "Fresh vegetables",
      "Bread",
      "Chicken",
      "House sauces",
    ],
  },

  {
    id: "special-012",
    category: "specials",
    name: "House Favorite",
    price: 300,
    image: "/Menu/specials/12.webp",
    description:
      "One of the dishes our guests keep coming back for.",
    ingredients: [
      "Seasonal ingredients",
      "House sauce",
      "Fresh herbs",
    ],
  },


  // =========================================================
  // BREAKFAST
  // =========================================================

  {
  id: "breakfast-001",
  category: "breakfast",
  name: "Tea with Bread",
  price: 120,
  image: "/Menu/breakfast/1.webp",
  description:
    "Freshly brewed tea served with soft, warm bread for a simple and comforting Ethiopian morning.",
  ingredients: [
    "Black tea",
    "Fresh bread",
    "Milk",
    "Sugar",
  ],
},

{
  id: "breakfast-002",
  category: "breakfast",
  name: "Injera Firfir",
  price: 180,
  image: "/Menu/breakfast/2.webp",
  description:
    "Torn pieces of injera gently simmered with a flavorful berbere sauce, creating a warm and satisfying Ethiopian classic.",
  ingredients: [
    "Injera",
    "Berbere",
    "Onion",
    "Garlic",
    "Oil",
    "Spices",
  ],
},

{
  id: "breakfast-003",
  category: "breakfast",
  name: "Ergo",
  price: 150,
  image: "/Menu/breakfast/3.webp",
  description:
    "Smooth and naturally tangy traditional Ethiopian fermented milk, served chilled for a refreshing start to the day.",
  ingredients: [
    "Fermented milk",
    "Fresh milk",
  ],
},

{
  id: "breakfast-004",
  category: "breakfast",
  name: "Shiro Tegabino",
  price: 220,
  image: "/Menu/breakfast/4.webp",
  description:
    "Rich and comforting shiro prepared in the traditional tegabino style, with aromatic spices and a beautifully thick texture.",
  ingredients: [
    "Shiro flour",
    "Berbere",
    "Onion",
    "Garlic",
    "Oil",
    "Ethiopian spices",
  ],
},

{
  id: "breakfast-005",
  category: "breakfast",
  name: "Dinich Firfir",
  price: 190,
  image: "/Menu/breakfast/5.webp",
  description:
    "Tender potatoes tossed with pieces of injera and seasoned with aromatic Ethiopian spices for a hearty traditional plate.",
  ingredients: [
    "Potatoes",
    "Injera",
    "Onion",
    "Berbere",
    "Garlic",
    "Oil",
    "Spices",
  ],
},

{
  id: "breakfast-006",
  category: "breakfast",
  name: "Siga Firfir",
  price: 260,
  image: "/Menu/breakfast/6.webp",
  description:
    "Tender pieces of beef combined with torn injera and a rich, spiced sauce for a deeply flavorful Ethiopian favorite.",
  ingredients: [
    "Beef",
    "Injera",
    "Berbere",
    "Onion",
    "Garlic",
    "Oil",
    "Spices",
  ],
},

{
  id: "breakfast-007",
  category: "breakfast",
  name: "Pasta Siles",
  price: 220,
  image: "/Menu/breakfast/7.webp",
  description:
    "Pasta tossed with a rich and aromatic tomato-based sauce, prepared for a comforting and satisfying meal.",
  ingredients: [
    "Pasta",
    "Tomato",
    "Onion",
    "Garlic",
    "Herbs",
    "Oil",
  ],
},

{
  id: "breakfast-008",
  category: "breakfast",
  name: "Spaghetti",
  price: 230,
  image: "/Menu/breakfast/8.webp",
  description:
    "Classic spaghetti prepared with a savory house sauce, fresh vegetables, and aromatic herbs.",
  ingredients: [
    "Spaghetti",
    "Tomato",
    "Onion",
    "Garlic",
    "Herbs",
    "House sauce",
  ],
},

{
  id: "breakfast-009",
  category: "breakfast",
  name: "Sanbusa",
  price: 140,
  image: "/Menu/breakfast/9.webp",
  description:
    "Crispy golden pastry filled with a warmly spiced savory mixture, perfect alongside coffee or tea.",
  ingredients: [
    "Pastry",
    "Lentils",
    "Onion",
    "Garlic",
    "Spices",
  ],
},

{
  id: "breakfast-010",
  category: "breakfast",
  name: "Ambasha with Tea",
  price: 150,
  image: "/Menu/breakfast/13.webp",
  description:
    "Soft and lightly sweet Ethiopian ambasha paired with freshly brewed tea for a simple traditional treat.",
  ingredients: [
    "Ambasha",
    "Wheat flour",
    "Black tea",
    "Milk",
    "Sugar",
  ],
},

{
  id: "breakfast-011",
  category: "breakfast",
  name: "Full Bread with Nuts",
  price: 190,
  image: "/Menu/breakfast/11.webp",
  description:
    "Fresh, hearty bread served with a generous selection of crunchy nuts for a wholesome and satisfying bite.",
  ingredients: [
    "Whole wheat bread",
    "Peanuts",
    "Mixed nuts",
    "Honey",
  ],
},

{
  id: "breakfast-012",
  category: "breakfast",
  name: "Wude Special Full",
  price: 280,
  image: "/Menu/breakfast/12.webp",
  description:
    "Our generous house breakfast combining fresh bread, eggs, nuts, seasonal sides, and Wude favorites on one satisfying plate.",
  ingredients: [
    "Fresh bread",
    "Eggs",
    "Mixed nuts",
    "Avocado",
    "Fresh vegetables",
    "House sauce",
  ],
},
  // =========================================================
  // SAUCE
  // =========================================================

  {
    id: "sauce-001",
    category: "sauce",
    name: "House Tomato Sauce",
    price: 60,
    image: "/Menu/sauce/1.webp",
    description:
      "A fresh tomato sauce prepared with herbs and house seasoning.",
    ingredients: [
      "Tomato",
      "Garlic",
      "Herbs",
      "Spices",
    ],
  },

  {
    id: "sauce-002",
    category: "sauce",
    name: "Creamy Garlic Sauce",
    price: 70,
    image: "/Menu/sauce/2.webp",
    description:
      "Smooth and creamy garlic sauce with a rich savory flavor.",
    ingredients: [
      "Garlic",
      "Cream",
      "Butter",
      "Herbs",
    ],
  },

  {
    id: "sauce-003",
    category: "sauce",
    name: "Spicy House Sauce",
    price: 60,
    image: "/Menu/sauce/3.webp",
    description:
      "A flavorful spicy sauce for guests who enjoy a little heat.",
    ingredients: [
      "Chili",
      "Tomato",
      "Garlic",
      "Spices",
    ],
  },

  {
    id: "sauce-004",
    category: "sauce",
    name: "Honey Mustard",
    price: 65,
    image: "/Menu/sauce/4.webp",
    description:
      "Sweet honey balanced with the gentle sharpness of mustard.",
    ingredients: [
      "Honey",
      "Mustard",
      "Lemon",
    ],
  },

  {
    id: "sauce-005",
    category: "sauce",
    name: "Herb Sauce",
    price: 60,
    image: "/Menu/sauce/5.webp",
    description:
      "Fresh herbs blended into a bright and aromatic house sauce.",
    ingredients: [
      "Fresh herbs",
      "Lemon",
      "Garlic",
      "Olive oil",
    ],
  },

  {
    id: "sauce-006",
    category: "sauce",
    name: "Avocado Sauce",
    price: 75,
    image: "/Menu/sauce/6.webp",
    description:
      "Creamy avocado sauce with a fresh citrus finish.",
    ingredients: [
      "Avocado",
      "Lemon",
      "Herbs",
      "Spices",
    ],
  },

  {
    id: "sauce-007",
    category: "sauce",
    name: "Chili Garlic",
    price: 65,
    image: "/Menu/sauce/1.webp",
    description:
      "Bold garlic and chili sauce with a warm, spicy character.",
    ingredients: [
      "Chili",
      "Garlic",
      "Oil",
      "Spices",
    ],
  },

  {
    id: "sauce-008",
    category: "sauce",
    name: "Creamy Herb",
    price: 70,
    image: "/Menu/sauce/2.webp",
    description:
      "A smooth creamy sauce finished with fresh herbs.",
    ingredients: [
      "Cream",
      "Fresh herbs",
      "Garlic",
      "Butter",
    ],
  },

  {
    id: "sauce-009",
    category: "sauce",
    name: "Lemon Dressing",
    price: 60,
    image: "/Menu/sauce/3.webp",
    description:
      "A bright citrus dressing that brings freshness to every bite.",
    ingredients: [
      "Fresh lemon",
      "Olive oil",
      "Herbs",
    ],
  },

  {
    id: "sauce-010",
    category: "sauce",
    name: "Smoky Pepper Sauce",
    price: 70,
    image: "/Menu/sauce/4.webp",
    description:
      "A rich pepper sauce with subtle smoky notes.",
    ingredients: [
      "Bell pepper",
      "Smoked spices",
      "Garlic",
      "Tomato",
    ],
  },

  {
    id: "sauce-011",
    category: "sauce",
    name: "Sweet Chili",
    price: 65,
    image: "/Menu/sauce/5.webp",
    description:
      "Sweet and mildly spicy sauce with a balanced finish.",
    ingredients: [
      "Chili",
      "Sugar",
      "Garlic",
      "Vinegar",
    ],
  },

  {
    id: "sauce-012",
    category: "sauce",
    name: "Wude Signature Sauce",
    price: 80,
    image: "/Menu/sauce/6.webp",
    description:
      "Our house signature sauce with a distinctive blend of flavors.",
    ingredients: [
      "House spice blend",
      "Garlic",
      "Herbs",
      "Seasonal ingredients",
    ],
  },
];

export default menuData;
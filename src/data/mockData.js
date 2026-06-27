export const categories = [
  "Starters",
  "Soups",
  "South Indian",
  "North Indian",
  "Chinese",
  "Pizza",
  "Burgers",
  "Desserts",
  "Beverages"
];

export const filterTags = ["All", "Veg", "Non-Veg", "Popular", "Recommended"];

export const tables = Array.from({ length: 15 }, (_, i) => {
  const num = i + 1;
  return num < 10 ? `Table 0${num}` : `Table ${num}`;
});

export const menuItems = [
  // --- Starters ---
  {
    id: "menu-01",
    name: "Paneer Tikka",
    description: "Cubes of paneer marinated in spiced yogurt and grilled in a clay oven.",
    price: 249,
    category: "Starters",
    veg: true,
    rating: 4.8,
    prepTime: 15,
    popular: true,
    recommended: true,
    image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: "menu-02",
    name: "Chicken Tikka",
    description: "Boneless chicken marinated in yogurt and spices, grilled to perfection.",
    price: 299,
    category: "Starters",
    veg: false,
    rating: 4.9,
    prepTime: 15,
    popular: true,
    recommended: false,
    image: "https://images.unsplash.com/photo-1603360946369-fa99027db214?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: "menu-03",
    name: "Crispy Spring Rolls",
    description: "Golden fried rolls filled with fresh julienned vegetables and glass noodles.",
    price: 189,
    category: "Starters",
    veg: true,
    rating: 4.5,
    prepTime: 12,
    popular: false,
    recommended: false,
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: "menu-04",
    name: "Spiced French Fries",
    description: "Crispy potato fries tossed in a special house peri-peri spice blend.",
    price: 149,
    category: "Starters",
    veg: true,
    rating: 4.4,
    prepTime: 8,
    popular: false,
    recommended: false,
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: "menu-05",
    name: "Gobi Manchurian",
    description: "Crispy cauliflower florets tossed in a sweet, spicy and tangy Manchurian sauce.",
    price: 199,
    category: "Starters",
    veg: true,
    rating: 4.6,
    prepTime: 12,
    popular: true,
    recommended: true,
    image: "https://images.unsplash.com/photo-1601050690597-df056fb4ce78?w=600&auto=format&fit=crop&q=80"
  },

  // --- Soups ---
  {
    id: "menu-06",
    name: "Tomato Basil Soup",
    description: "Slow-simmered rich tomato soup infused with fresh basil, served with croutons.",
    price: 149,
    category: "Soups",
    veg: true,
    rating: 4.5,
    prepTime: 10,
    popular: false,
    recommended: false,
    image: "https://images.unsplash.com/photo-1547592165-e1d17fed6005?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: "menu-07",
    name: "Hot & Sour Chicken Soup",
    description: "A spicy, tangy chicken soup loaded with mushrooms, bamboo shoots, and egg ribbons.",
    price: 179,
    category: "Soups",
    veg: false,
    rating: 4.6,
    prepTime: 12,
    popular: false,
    recommended: true,
    image: "https://images.unsplash.com/photo-1541832676-9b763b0239ab?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: "menu-08",
    name: "Sweet Corn Veg Soup",
    description: "Creamy corn soup loaded with finely chopped vegetables and a dash of white pepper.",
    price: 149,
    category: "Soups",
    veg: true,
    rating: 4.4,
    prepTime: 10,
    popular: false,
    recommended: false,
    image: "https://images.unsplash.com/photo-1607532941433-304659e8198a?w=600&auto=format&fit=crop&q=80"
  },

  // --- South Indian ---
  {
    id: "menu-09",
    name: "Classic Masala Dosa",
    description: "Thin, crispy rice and lentil crepe stuffed with spiced potato mash, served with chutneys.",
    price: 129,
    category: "South Indian",
    veg: true,
    rating: 4.8,
    prepTime: 8,
    popular: true,
    recommended: true,
    image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: "menu-10",
    name: "Idli Sambar (3 Pcs)",
    description: "Soft, steamed rice cakes served with hot vegetable lentil stew and coconut chutney.",
    price: 99,
    category: "South Indian",
    veg: true,
    rating: 4.7,
    prepTime: 5,
    popular: false,
    recommended: false,
    image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: "menu-11",
    name: "Crispy Medu Vada (2 Pcs)",
    description: "Golden, crispy, donut-shaped lentil fritters spiced with peppercorns and curry leaves.",
    price: 109,
    category: "South Indian",
    veg: true,
    rating: 4.6,
    prepTime: 7,
    popular: false,
    recommended: false,
    image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=600&auto=format&fit=crop&q=80"
  },

  // --- North Indian ---
  {
    id: "menu-12",
    name: "Murgh Makhani (Butter Chicken)",
    description: "Tender chicken pieces cooked in a rich, creamy tomato and butter gravy.",
    price: 349,
    category: "North Indian",
    veg: false,
    rating: 4.9,
    prepTime: 20,
    popular: true,
    recommended: true,
    image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: "menu-13",
    name: "Paneer Butter Masala",
    description: "Soft paneer cubes simmered in a mildly sweet, spicy and velvety tomato-cream gravy.",
    price: 299,
    category: "North Indian",
    veg: true,
    rating: 4.8,
    prepTime: 18,
    popular: true,
    recommended: true,
    image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: "menu-14",
    name: "Dal Makhani",
    description: "Slow-cooked black lentils and kidney beans cooked overnight with butter and fresh cream.",
    price: 249,
    category: "North Indian",
    veg: true,
    rating: 4.7,
    prepTime: 15,
    popular: false,
    recommended: false,
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: "menu-15",
    name: "Butter Garlic Naan",
    description: "Traditional leavened flatbread brushed with garlic and butter, baked in tandoor.",
    price: 69,
    category: "North Indian",
    veg: true,
    rating: 4.8,
    prepTime: 5,
    popular: true,
    recommended: false,
    image: "https://images.unsplash.com/photo-1626132647523-66f5bf380027?w=600&auto=format&fit=crop&q=80"
  },

  // --- Chinese ---
  {
    id: "menu-16",
    name: "Veg Hakka Noodles",
    description: "Stir-fried noodles tossed with crunch vegetables, soy sauce, and mild spices.",
    price: 199,
    category: "Chinese",
    veg: true,
    rating: 4.5,
    prepTime: 12,
    popular: false,
    recommended: false,
    image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: "menu-17",
    name: "Egg & Chicken Fried Rice",
    description: "Wok-tossed long-grain basmati rice with shredded chicken, eggs, and spring onion.",
    price: 229,
    category: "Chinese",
    veg: false,
    rating: 4.6,
    prepTime: 12,
    popular: true,
    recommended: false,
    image: "https://images.unsplash.com/photo-1603133872878-68550a5e2b6a?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: "menu-18",
    name: "Chilli Chicken Dry",
    description: "Battered chicken chunks tossed in spicy green chilli, garlic, and bell pepper sauce.",
    price: 269,
    category: "Chinese",
    veg: false,
    rating: 4.7,
    prepTime: 15,
    popular: false,
    recommended: true,
    image: "https://images.unsplash.com/photo-1525755662778-989d0524087e?w=600&auto=format&fit=crop&q=80"
  },

  // --- Pizza ---
  {
    id: "menu-19",
    name: "Classic Margherita Pizza",
    description: "Fresh tomato sauce, creamy mozzarella cheese, and fresh basil leaves on thin crust.",
    price: 299,
    category: "Pizza",
    veg: true,
    rating: 4.6,
    prepTime: 15,
    popular: false,
    recommended: false,
    image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: "menu-20",
    name: "Spicy Chicken Feast Pizza",
    description: "Spiced chicken chunks, onions, jalapenos, mozzarella, and drizzle of sriracha sauce.",
    price: 399,
    category: "Pizza",
    veg: false,
    rating: 4.8,
    prepTime: 18,
    popular: true,
    recommended: true,
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: "menu-21",
    name: "Paneer Tikka Pizza",
    description: "Marinated paneer chunks, bell peppers, onions, and spicy pizza sauce on artisan base.",
    price: 349,
    category: "Pizza",
    veg: true,
    rating: 4.7,
    prepTime: 18,
    popular: false,
    recommended: true,
    image: "https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?w=600&auto=format&fit=crop&q=80"
  },

  // --- Burgers ---
  {
    id: "menu-22",
    name: "Cheesy Veg Patty Burger",
    description: "Crispy vegetable patty, liquid cheddar cheese, lettuce, tomatoes, and house mayo.",
    price: 149,
    category: "Burgers",
    veg: true,
    rating: 4.5,
    prepTime: 10,
    popular: false,
    recommended: false,
    image: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: "menu-23",
    name: "Crispy Double Chicken Burger",
    description: "Two crispy chicken patties, double cheese slices, onions, and smoked BBQ sauce.",
    price: 189,
    category: "Burgers",
    veg: false,
    rating: 4.7,
    prepTime: 12,
    popular: true,
    recommended: true,
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: "menu-24",
    name: "Smoked Bacon Cheeseburger",
    description: "Flame-grilled beef patty, crispy smoked bacon, melted cheese, pickles, and mustard.",
    price: 249,
    category: "Burgers",
    veg: false,
    rating: 4.8,
    prepTime: 15,
    popular: true,
    recommended: false,
    image: "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=600&auto=format&fit=crop&q=80"
  },

  // --- Desserts ---
  {
    id: "menu-25",
    name: "Warm Chocolate Brownie",
    description: "Fudgy chocolate brownie topped with chocolate drizzle and walnuts.",
    price: 159,
    category: "Desserts",
    veg: true,
    rating: 4.8,
    prepTime: 8,
    popular: true,
    recommended: true,
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: "menu-26",
    name: "Kesar Gulab Jamun (2 Pcs)",
    description: "Traditional deep-fried milk dumplings soaked in saffron and cardamom flavored sugar syrup.",
    price: 79,
    category: "Desserts",
    veg: true,
    rating: 4.9,
    prepTime: 5,
    popular: false,
    recommended: false,
    image: "https://images.unsplash.com/photo-1605698822071-a83d97c1d155?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: "menu-27",
    name: "Sizzling Brownie with Ice Cream",
    description: "Fudgy brownie served on a hot sizzling iron plate with vanilla ice cream and hot fudge.",
    price: 199,
    category: "Desserts",
    veg: true,
    rating: 4.9,
    prepTime: 10,
    popular: true,
    recommended: true,
    image: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: "menu-28",
    name: "Baked New York Cheesecake",
    description: "Rich, dense, and creamy cheesecake baked on a graham cracker crust with strawberry coulis.",
    price: 219,
    category: "Desserts",
    veg: true,
    rating: 4.7,
    prepTime: 5,
    popular: false,
    recommended: false,
    image: "https://images.unsplash.com/photo-1524351199679-46cddf530c04?w=600&auto=format&fit=crop&q=80"
  },

  // --- Beverages ---
  {
    id: "menu-29",
    name: "Adrak Elaichi Masala Chai",
    description: "Strong brewed milk tea infused with crushed ginger and cardamom.",
    price: 49,
    category: "Beverages",
    veg: true,
    rating: 4.8,
    prepTime: 5,
    popular: false,
    recommended: false,
    image: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: "menu-30",
    name: "Iced Peach Lemon Tea",
    description: "Refreshing cold brewed tea sweetened with peach nectar and freshly squeezed lemon juice.",
    price: 99,
    category: "Beverages",
    veg: true,
    rating: 4.6,
    prepTime: 5,
    popular: false,
    recommended: true,
    image: "https://images.unsplash.com/photo-1497534446932-c925b458314e?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: "menu-31",
    name: "Mango Lassi Special",
    description: "Thick yogurt shake blended with sweet Alphonso mango pulp and topped with nuts.",
    price: 119,
    category: "Beverages",
    veg: true,
    rating: 4.9,
    prepTime: 5,
    popular: true,
    recommended: true,
    image: "https://images.unsplash.com/photo-1553530666-ba11a7da3888?w=600&auto=format&fit=crop&q=80"
  }
];

export const mockOrders = [
  {
    id: "ORD-2026-001",
    tableNumber: "12",
    time: "12:05 PM",
    items: [
      { name: "Classic Masala Dosa", quantity: 2, price: 129, veg: true },
      { name: "Adrak Elaichi Masala Chai", quantity: 2, price: 49, veg: true }
    ],
    status: "Served",
    specialInstructions: "Make the dosa extra crispy. Serve chai hot.",
    total: 356
  },
  {
    id: "ORD-2026-002",
    tableNumber: "05",
    time: "12:12 PM",
    items: [
      { name: "Paneer Tikka", quantity: 1, price: 249, veg: true },
      { name: "Murgh Makhani (Butter Chicken)", quantity: 1, price: 349, veg: false },
      { name: "Butter Garlic Naan", quantity: 3, price: 69, veg: true }
    ],
    status: "Preparing",
    specialInstructions: "Tandoori items should be spicy. Extra butter on Naan.",
    total: 805
  },
  {
    id: "ORD-2026-003",
    tableNumber: "08",
    time: "12:13 PM",
    items: [
      { name: "Veg Hakka Noodles", quantity: 1, price: 199, veg: true },
      { name: "Chilli Chicken Dry", quantity: 1, price: 269, veg: false }
    ],
    status: "New",
    specialInstructions: "No MSG in noodles, chicken should be boneless and dry.",
    total: 468
  },
  {
    id: "ORD-2026-004",
    tableNumber: "14",
    time: "12:08 PM",
    items: [
      { name: "Classic Margherita Pizza", quantity: 1, price: 299, veg: true },
      { name: "Iced Peach Lemon Tea", quantity: 2, price: 99, veg: true }
    ],
    status: "Ready",
    specialInstructions: "No ice in peach tea.",
    total: 497
  },
  {
    id: "ORD-2026-005",
    tableNumber: "03",
    time: "11:50 AM",
    items: [
      { name: "Cheesy Veg Patty Burger", quantity: 2, price: 149, veg: true },
      { name: "Spiced French Fries", quantity: 1, price: 149, veg: true },
      { name: "Mango Lassi Special", quantity: 2, price: 119, veg: true }
    ],
    status: "Completed",
    specialInstructions: "No onion in burgers. Cut fries thin.",
    total: 685
  },
  {
    id: "ORD-2026-006",
    tableNumber: "10",
    time: "12:02 PM",
    items: [
      { name: "Sweet Corn Veg Soup", quantity: 2, price: 149, veg: true },
      { name: "Crispy Double Chicken Burger", quantity: 2, price: 189, veg: false }
    ],
    status: "Served",
    specialInstructions: "Burger buns should be well toasted. Soup hot.",
    total: 676
  },
  {
    id: "ORD-2026-007",
    tableNumber: "01",
    time: "12:10 PM",
    items: [
      { name: "Chicken Tikka", quantity: 2, price: 299, veg: false },
      { name: "Sizzling Brownie with Ice Cream", quantity: 1, price: 199, veg: true }
    ],
    status: "Preparing",
    specialInstructions: "Serve sizzler brownie at the very end as dessert.",
    total: 797
  },
  {
    id: "ORD-2026-008",
    tableNumber: "15",
    time: "12:11 PM",
    items: [
      { name: "Crispy Medu Vada (2 Pcs)", quantity: 1, price: 109, veg: true },
      { name: "Idli Sambar (3 Pcs)", quantity: 1, price: 99, veg: true }
    ],
    status: "New",
    specialInstructions: "Extra coconut chutney.",
    total: 208
  },
  {
    id: "ORD-2026-009",
    tableNumber: "09",
    time: "12:09 PM",
    items: [
      { name: "Smoked Bacon Cheeseburger", quantity: 1, price: 249, veg: false },
      { name: "Tomato Basil Soup", quantity: 1, price: 149, veg: true }
    ],
    status: "Ready",
    specialInstructions: "Bacon should be extra crispy.",
    total: 398
  },
  {
    id: "ORD-2026-010",
    tableNumber: "11",
    time: "11:45 AM",
    items: [
      { name: "Chilli Chicken Dry", quantity: 1, price: 269, veg: false },
      { name: "Egg & Chicken Fried Rice", quantity: 1, price: 229, veg: false }
    ],
    status: "Completed",
    specialInstructions: "Low sodium, pack extra napkins.",
    total: 498
  },
  {
    id: "ORD-2026-011",
    tableNumber: "06",
    time: "12:13 PM",
    items: [
      { name: "Warm Chocolate Brownie", quantity: 2, price: 159, veg: true }
    ],
    status: "New",
    specialInstructions: "Please heat the brownies. Extra chocolate syrup on top.",
    total: 318
  },
  {
    id: "ORD-2026-012",
    tableNumber: "02",
    time: "12:00 PM",
    items: [
      { name: "Adrak Elaichi Masala Chai", quantity: 2, price: 49, veg: true },
      { name: "Butter Garlic Naan", quantity: 2, price: 69, veg: true }
    ],
    status: "Completed",
    specialInstructions: "Tea with less sugar, naan extra crispy.",
    total: 236
  }
];

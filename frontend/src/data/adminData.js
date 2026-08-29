export const dashboardStats = {
  totalVisitors: 1284,
  visitorsToday: 86,
  totalMessages: 24,
  unreadMessages: 7,
  totalMenuItems: 24,
  popularItem: "Buna Macchiato",
};

export const messages = [
  {
    id: 1,
    name: "Abel Tesfaye",
    email: "abel@example.com",
    phone: "+251 91 123 4567",
    subject: "Reservation",
    message:
      "Hi Wude Coffee, I would like to reserve a table for four people this Saturday evening.",
    date: "2026-08-29",
    time: "10:32 AM",
    status: "unread",
  },
  {
    id: 2,
    name: "Marta Alemu",
    email: "marta@example.com",
    phone: "+251 92 555 0192",
    subject: "Coffee question",
    message:
      "Do you have Ethiopian single-origin coffee available for takeaway?",
    date: "2026-08-28",
    time: "04:15 PM",
    status: "read",
  },
  {
    id: 3,
    name: "Daniel Bekele",
    email: "daniel@example.com",
    phone: "+251 90 222 7811",
    subject: "Private event",
    message:
      "I am interested in hosting a small birthday gathering at Wude Coffee.",
    date: "2026-08-28",
    time: "01:42 PM",
    status: "unread",
  },
  {
    id: 4,
    name: "Sara Michael",
    email: "sara@example.com",
    phone: "+251 93 777 3421",
    subject: "Opening hours",
    message:
      "Are you open on Sunday mornings?",
    date: "2026-08-27",
    time: "09:20 AM",
    status: "read",
  },
  {
    id: 5,
    name: "Yonas Girma",
    email: "yonas@example.com",
    phone: "+251 94 333 9812",
    subject: "Feedback",
    message:
      "I visited yesterday and really enjoyed the Buna. The atmosphere was amazing.",
    date: "2026-08-26",
    time: "06:12 PM",
    status: "read",
  },
];

export const menuItems = [
  {
    id: 1,
    name: "Buna Macchiato",
    category: "Drinks",
    price: 180,
    description:
      "Rich Ethiopian espresso balanced with steamed milk.",
    image: "/images/menu/buna-macchiato.jpg",
    available: true,
  },
  {
    id: 2,
    name: "Traditional Buna",
    category: "Drinks",
    price: 120,
    description:
      "Freshly roasted Ethiopian coffee prepared traditionally.",
    image: "/images/menu/traditional-buna.jpg",
    available: true,
  },
  {
    id: 3,
    name: "Wude Special",
    category: "Specials",
    price: 250,
    description:
      "Our signature coffee creation made especially for Wude.",
    image: "/images/menu/wude-special.jpg",
    available: true,
  },
  {
    id: 4,
    name: "Avocado Toast",
    category: "Breakfast",
    price: 220,
    description:
      "Creamy avocado served on toasted artisan bread.",
    image: "/images/menu/avocado-toast.jpg",
    available: true,
  },
  {
    id: 5,
    name: "Spiced Breakfast",
    category: "Breakfast",
    price: 280,
    description:
      "A warm breakfast plate inspired by Ethiopian flavors.",
    image: "/images/menu/spiced-breakfast.jpg",
    available: false,
  },
  {
    id: 6,
    name: "Wude House Sauce",
    category: "Sauce",
    price: 80,
    description:
      "Our house-made sauce with a subtle Ethiopian spice.",
    image: "/images/menu/house-sauce.jpg",
    available: true,
  },
];
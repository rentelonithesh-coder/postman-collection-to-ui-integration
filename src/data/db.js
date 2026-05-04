// ─── DATABASE (in-memory, mirrors your json-server db.json) ─────────────────

export const USERS = [
  { id: "1",  name: "Nithesh Kumar",   email: "nithesh@gmail.com",   password: "pass123",  avatar: "NK" },
  { id: "2",  name: "Priya Sharma",    email: "priya@gmail.com",     password: "priya456", avatar: "PS" },
  { id: "3",  name: "Arjun Mehta",     email: "arjun@gmail.com",     password: "arjun789", avatar: "AM" },
  { id: "4",  name: "Divya Nair",      email: "divya@gmail.com",     password: "divya321", avatar: "DN" },
  { id: "5",  name: "Rahul Verma",     email: "rahul@gmail.com",     password: "rahul555", avatar: "RV" },
  { id: "6",  name: "Sneha Patel",     email: "sneha@gmail.com",     password: "sneha999", avatar: "SP" },
  { id: "7",  name: "Kiran Reddy",     email: "kiran@gmail.com",     password: "kiran777", avatar: "KR" },
  { id: "8",  name: "Meera Iyer",      email: "meera@gmail.com",     password: "meera444", avatar: "MI" },
];

export const PRODUCTS = [
  // Vehicles
  { id: "101", name: "Car Rental SUV",      price: 3000,  category: "Cars",       icon: "🚙", tag: "Popular",   sold: false },
  { id: "102", name: "Car Rental Sedan",    price: 2500,  category: "Cars",       icon: "🚗", tag: "Best Value", sold: false },
  { id: "103", name: "Luxury Car",          price: 7000,  category: "Cars",       icon: "🏎️", tag: "Premium",   sold: false },
  { id: "104", name: "Bike Rental",         price: 1200,  category: "Bikes",      icon: "🏍️", tag: null,        sold: false },
  { id: "105", name: "Scooter Rental",      price: 800,   category: "Bikes",      icon: "🛵", tag: "Budget",    sold: false },
  { id: "106", name: "Electric Bike",       price: 1500,  category: "Bikes",      icon: "⚡", tag: "Eco",       sold: false },
  { id: "107", name: "Mini Truck",          price: 4000,  category: "Commercial", icon: "🚚", tag: null,        sold: false },
  { id: "108", name: "Tempo Traveller",     price: 5500,  category: "Commercial", icon: "🚐", tag: "Group",     sold: false },
  { id: "109", name: "Luxury SUV",          price: 9000,  category: "Cars",       icon: "🚘", tag: "Elite",     sold: false },
  { id: "110", name: "Convertible",         price: 8500,  category: "Cars",       icon: "🏖️", tag: "Limited",   sold: false },
  // Accessories
  { id: "111", name: "Helmet",              price: 500,   category: "Accessories",icon: "⛑️", tag: "Safety",    sold: false },
  { id: "112", name: "GPS Device",          price: 700,   category: "Accessories",icon: "📍", tag: "Must-have", sold: false },
  { id: "113", name: "Baby Seat",           price: 600,   category: "Accessories",icon: "🪑", tag: "Family",    sold: false },
  { id: "114", name: "Car Cover",           price: 400,   category: "Accessories",icon: "🛡️", tag: null,        sold: false },
  { id: "115", name: "Dash Camera",         price: 2000,  category: "Accessories",icon: "📷", tag: "Security",  sold: false },
  { id: "116", name: "Bluetooth Speaker",   price: 1500,  category: "Accessories",icon: "🔊", tag: "Fun",       sold: false },
  { id: "117", name: "Travel Bag",          price: 1200,  category: "Accessories",icon: "🎒", tag: null,        sold: false },
  { id: "118", name: "Fuel Can",            price: 900,   category: "Accessories",icon: "⛽", tag: "Emergency", sold: false },
  { id: "119", name: "Toolkit",             price: 1300,  category: "Accessories",icon: "🔧", tag: "Safety",    sold: false },
  { id: "120", name: "First Aid Kit",       price: 500,   category: "Accessories",icon: "🩺", tag: "Safety",    sold: false },
];

export const CATEGORIES = ["All", "Cars", "Bikes", "Commercial", "Accessories"];

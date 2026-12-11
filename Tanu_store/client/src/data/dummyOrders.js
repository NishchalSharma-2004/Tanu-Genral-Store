export const INITIAL_DELIVERY_BOYS = [
  {
    id: "db-01",
    name: "Rahul Sharma",
    phone: "+91 98931 22011",
    vehicle: "Hero Splendor+ (MP07-SM-4412)",
    status: "Active",
    rating: 4.9,
    totalDeliveries: 428,
    avatar: "RS",
    coords: { lat: 26.2282, lng: 78.2191 }
  },
  {
    id: "db-02",
    name: "Deepak Kushwah",
    phone: "+91 97552 88310",
    vehicle: "Honda Activa 6G (MP07-DK-9081)",
    status: "Active",
    rating: 4.8,
    totalDeliveries: 315,
    avatar: "DK",
    coords: { lat: 26.2215, lng: 78.2275 }
  },
  {
    id: "db-03",
    name: "Aman Verma",
    phone: "+91 91094 66745",
    vehicle: "TVS Jupiter (MP07-AV-1923)",
    status: "Offline",
    rating: 4.7,
    totalDeliveries: 192,
    avatar: "AV",
    coords: { lat: 26.2255, lng: 78.2220 }
  }
];

export const INITIAL_ORDERS = [
  {
    id: "TGS-849201",
    customerName: "Priya Chauhan",
    customerPhone: "+91 98261 77432",
    address: "B-14, Shanti Vihar Colony, Near Pinto Park, Morar, Gwalior",
    landmark: "Opposite Hanuman Mandir",
    customerCoords: { lat: 26.2321, lng: 78.2149 },
    items: [
      { id: "prod-101", name: "Aashirvaad Shudh Chakki Whole Wheat Atta", unit: "5 kg", price: 233, quantity: 1 },
      { id: "prod-104", name: "Amul Taaza Homogenised Toned Milk", unit: "1 L Pack", price: 74, quantity: 2 },
      { id: "prod-107", name: "Fortune Kachi Ghani Pure Mustard Oil", unit: "1 L Bottle", price: 140, quantity: 1 }
    ],
    subtotal: 521,
    deliveryCharge: 0,
    discount: 50,
    total: 471,
    paymentMethod: "UPI",
    paymentStatus: "Simulated Paid",
    status: "Out for Delivery",
    deliveryBoyId: "db-01",
    createdAt: new Date(Date.now() - 25 * 60 * 1000).toISOString(),
    estimatedMinutes: 12,
    shopRated: false,
    deliveryRated: false
  },
  {
    id: "TGS-849198",
    customerName: "Vikramaditya Singh",
    customerPhone: "+91 94251 33908",
    address: "Flat 302, Silver Oak Residency, Hurawali Road, Gwalior",
    landmark: "Near City Hospital",
    customerCoords: { lat: 26.2195, lng: 78.2112 },
    items: [
      { id: "prod-108", name: "Patanjali Pure Cow Desi Ghee", unit: "1 L Jar", price: 576, quantity: 1 },
      { id: "prod-112", name: "Tata Tea Gold Assam Leaf Blend", unit: "500 g", price: 254, quantity: 1 }
    ],
    subtotal: 830,
    deliveryCharge: 0,
    discount: 100,
    total: 730,
    paymentMethod: "Cash on Delivery",
    paymentStatus: "Pay on Delivery",
    status: "Preparing Order",
    deliveryBoyId: "db-02",
    createdAt: new Date(Date.now() - 12 * 60 * 1000).toISOString(),
    estimatedMinutes: 22,
    shopRated: false,
    deliveryRated: false
  },
  {
    id: "TGS-849150",
    customerName: "Neha Agrawal",
    customerPhone: "+91 98270 11294",
    address: "House 88,CP Colony, Morar, Gwalior",
    landmark: "Behind SBI ATM",
    customerCoords: { lat: 26.2290, lng: 78.2288 },
    items: [
      { id: "prod-102", name: "India Gate Classic Basmati Rice", unit: "1 kg", price: 176, quantity: 2 },
      { id: "prod-105", name: "Amul Malai Fresh Paneer Block", unit: "200 g", price: 87, quantity: 2 },
      { id: "prod-113", name: "Haldiram's Aloo Bhujia & Moong Dal Value Pack", unit: "400 g", price: 105, quantity: 1 }
    ],
    subtotal: 631,
    deliveryCharge: 0,
    discount: 0,
    total: 631,
    paymentMethod: "UPI",
    paymentStatus: "Simulated Paid",
    status: "Delivered",
    deliveryBoyId: "db-01",
    createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
    estimatedMinutes: 0,
    shopRated: true,
    deliveryRated: true
  },
  {
    id: "TGS-849112",
    customerName: "Sandeep Tomar",
    customerPhone: "+91 99812 55419",
    address: "19, Mela Ground Road, Thatipur, Gwalior",
    landmark: "Near Petrol Pump",
    customerCoords: { lat: 26.2162, lng: 78.2085 },
    items: [
      { id: "prod-114", name: "Surf Excel Matic Top Load Liquid Detergent", unit: "2 L Pouch", price: 320, quantity: 1 }
    ],
    subtotal: 320,
    deliveryCharge: 25,
    discount: 0,
    total: 345,
    paymentMethod: "Cash on Delivery",
    paymentStatus: "Pay on Delivery",
    status: "Order Placed",
    deliveryBoyId: null,
    createdAt: new Date(Date.now() - 4 * 60 * 1000).toISOString(),
    estimatedMinutes: 28,
    shopRated: false,
    deliveryRated: false
  }
];

export const INITIAL_SHOP_REVIEWS = [
  {
    id: "sr-1",
    customerName: "Neha Agrawal",
    rating: 5,
    comment: "Super fast delivery in Morar! The paneer and vegetables were fresh just like picking them in person at Tanu General Store.",
    date: "2 days ago"
  },
  {
    id: "sr-2",
    customerName: "Dr. Rakesh Mishra",
    rating: 5,
    comment: "Honest pricing, genuine brands, and zero missing items. Their monthly ration delivery saves us a weekend trip every month.",
    date: "5 days ago"
  },
  {
    id: "sr-3",
    customerName: "Anjali Saxena",
    rating: 4,
    comment: "Great packaging and polite delivery staff. Love the live order stage tracking and easy UPI option.",
    date: "1 week ago"
  }
];

export const INITIAL_DELIVERY_REVIEWS = [
  {
    id: "dr-1",
    deliveryBoyId: "db-01",
    deliveryBoyName: "Rahul Sharma",
    customerName: "Neha Agrawal",
    rating: 5,
    experience: "On-Time & Polite",
    comment: "Rahul called before arriving and handed over the groceries carefully without spilling anything.",
    date: "2 days ago"
  },
  {
    id: "dr-2",
    deliveryBoyId: "db-02",
    deliveryBoyName: "Deepak Kushwah",
    customerName: "Manish Tiwari",
    rating: 5,
    experience: "Handled with Care",
    comment: "Reached in 18 minutes even during evening rush hour. Very courteous.",
    date: "4 days ago"
  }
];

export const ANALYTICS_DATA = [
  { day: "Mon", orders: 28, revenue: 14200 },
  { day: "Tue", orders: 34, revenue: 17850 },
  { day: "Wed", orders: 31, revenue: 16100 },
  { day: "Thu", orders: 42, revenue: 21900 },
  { day: "Fri", orders: 49, revenue: 26400 },
  { day: "Sat", orders: 64, revenue: 35800 },
  { day: "Sun", orders: 58, revenue: 31950 }
];

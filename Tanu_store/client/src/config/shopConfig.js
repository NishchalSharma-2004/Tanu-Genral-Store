export const SHOP_CONFIG = {
  name: "Tanu General Store Plus",
  shortName: "Tanu Store+",
  tagline: "Premium Daily Essentials & Express Neighborhood Delivery",
  address: "Naya satar Morar in front of parasnath multispecilist hospital , Gwalior, Madhya Pradesh 474006",
  phone: "+91 98260 54321",
  whatsapp: "+91 98260 54321",
  email: "support@tanugeneralstore.in",
  openingTime: "07:00",
  closingTime: "22:30",
  deliveryCharge: 25,
  freeDeliveryThreshold: 499,
  minOrderAmount: 149,
  estimatedDeliveryMinutes: 25,
  currency: "₹",
  coordinates: {
    lat: 26.2248,
    lng: 78.2235,
  },
  defaultCustomerCoords: {
    lat: 26.2312,
    lng: 78.2158,
  },
  defaultRiderCoords: {
    lat: 26.2279,
    lng: 78.2196,
  },
  coupons: [
    { code: "TANU100", discountType: "flat", value: 100, minOrder: 699, description: "Flat ₹100 off on orders above ₹699" },
    { code: "WELCOME15", discountType: "percent", value: 15, maxDiscount: 120, minOrder: 299, description: "15% off up to ₹120 on first order" },
    { code: "FREEDEL", discountType: "delivery", value: 100, minOrder: 199, description: "Free home delivery above ₹199" }
  ]
};

export const ORDER_STAGES = [
  { id: 1, key: "Order Placed", label: "Order Placed", description: "We have received your grocery order." },
  { id: 2, key: "Order Confirmed", label: "Order Confirmed", description: "Store manager has verified items & stock." },
  { id: 3, key: "Preparing Order", label: "Preparing Order", description: "Freshly handpicking & packing your basket." },
  { id: 4, key: "Ready for Pickup", label: "Ready for Pickup", description: "Packed & waiting at dispatch counter." },
  { id: 5, key: "Out for Delivery", label: "Out for Delivery", description: "Delivery partner is en route to your address." },
  { id: 6, key: "Delivered", label: "Delivered", description: "Handed over safely at your doorstep." }
];

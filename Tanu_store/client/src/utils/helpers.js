export const formatINR = (amount) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(Number(amount) || 0);
};

export const isShopOpen = (openStr = "07:00", closeStr = "22:30") => {
  const now = new Date();
  const [openH, openM] = openStr.split(':').map(Number);
  const [closeH, closeM] = closeStr.split(':').map(Number);
  const currentMins = now.getHours() * 60 + now.getMinutes();
  const openMins = openH * 60 + openM;
  const closeMins = closeH * 60 + closeM;
  return currentMins >= openMins && currentMins <= closeMins;
};

export const calculateDiscountedPrice = (price, discountPercent = 0) => {
  if (!discountPercent) return price;
  return Math.round(price - (price * discountPercent) / 100);
};

export const generateOrderId = () => {
  const rand = Math.floor(100000 + Math.random() * 900000);
  return `TGS-${rand}`;
};

export const formatDate = (isoString) => {
  if (!isoString) return "";
  return new Date(isoString).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
};

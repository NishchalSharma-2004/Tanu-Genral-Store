import React, { createContext, useContext, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { SHOP_CONFIG } from '../config/shopConfig';
import { productService } from '../services/productService';
import { orderService } from '../services/orderService';
import { deliveryService } from '../services/deliveryService';
import { INITIAL_SHOP_REVIEWS, INITIAL_DELIVERY_REVIEWS } from '../data/dummyOrders';

const StoreContext = createContext();

export const StoreProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [deliveryBoys, setDeliveryBoys] = useState([]);
  const [shopSettings, setShopSettings] = useState(() => {
    try {
      const saved = localStorage.getItem('tgs_shop_settings');
      return saved ? JSON.parse(saved) : SHOP_CONFIG;
    } catch {
      return SHOP_CONFIG;
    }
  });
  const [shopReviews, setShopReviews] = useState(() => {
    try {
      const saved = localStorage.getItem('tgs_shop_reviews');
      return saved ? JSON.parse(saved) : INITIAL_SHOP_REVIEWS;
    } catch {
      return INITIAL_SHOP_REVIEWS;
    }
  });
  const [deliveryReviews, setDeliveryReviews] = useState(() => {
    try {
      const saved = localStorage.getItem('tgs_delivery_reviews');
      return saved ? JSON.parse(saved) : INITIAL_DELIVERY_REVIEWS;
    } catch {
      return INITIAL_DELIVERY_REVIEWS;
    }
  });
  const [isLoadingData, setIsLoadingData] = useState(true);
  const [isAIOpen, setIsAIOpen] = useState(false);

  useEffect(() => {
    const bootstrap = async () => {
      setIsLoadingData(true);
      try {
        const [prods, ords, riders] = await Promise.all([
          productService.getAllProducts(),
          orderService.getOrders(),
          deliveryService.getDeliveryBoys()
        ]);
        setProducts(prods);
        setOrders(ords);
        setDeliveryBoys(riders);
      } finally {
        setIsLoadingData(false);
      }
    };
    bootstrap();
  }, []);

  // Product CRUD
  const addProduct = async (prodData) => {
    const created = await productService.createProduct(prodData);
    setProducts((prev) => [created, ...prev]);
    toast.success('Product added to catalog');
    return created;
  };

  const editProduct = async (id, updates) => {
    const updated = await productService.updateProduct(id, updates);
    setProducts((prev) => prev.map((p) => (p.id === id ? updated : p)));
    toast.success('Product updated');
    return updated;
  };

  const removeProduct = async (id) => {
    await productService.deleteProduct(id);
    setProducts((prev) => prev.filter((p) => p.id !== id));
    toast.success('Product deleted');
  };

  // Order Actions
  const createCustomerOrder = async (payload) => {
    const created = await orderService.placeOrder(payload);
    setOrders((prev) => [created, ...prev]);
    return created;
  };

  const updateOrderStatus = async (orderId, updates) => {
    const updated = await orderService.updateOrder(orderId, updates);
    setOrders((prev) => prev.map((o) => (o.id === orderId ? updated : o)));
    toast.success(`Order ${orderId} updated`);
    return updated;
  };

  // Delivery Boy Management
  const upsertDeliveryBoy = async (riderData) => {
    const updatedList = await deliveryService.saveDeliveryBoy(riderData);
    setDeliveryBoys(updatedList);
    toast.success(riderData.id ? 'Delivery partner updated' : 'Delivery partner added');
  };

  const removeDeliveryBoy = async (id) => {
    const updatedList = await deliveryService.deleteDeliveryBoy(id);
    setDeliveryBoys(updatedList);
    toast.success('Delivery partner removed');
  };

  // Shop Settings
  const updateShopSettings = (newSettings) => {
    const merged = { ...shopSettings, ...newSettings };
    setShopSettings(merged);
    localStorage.setItem('tgs_shop_settings', JSON.stringify(merged));
    toast.success('Store configuration saved');
  };

  // Separate Rating Systems
  const addShopReview = ({ customerName, rating, comment, orderId }) => {
    const newRev = {
      id: `sr-${Date.now()}`,
      customerName,
      rating: Number(rating),
      comment,
      date: 'Just now'
    };
    const next = [newRev, ...shopReviews];
    setShopReviews(next);
    localStorage.setItem('tgs_shop_reviews', JSON.stringify(next));
    if (orderId) {
      updateOrderStatus(orderId, { shopRated: true });
    }
    toast.success('Thank you for rating Tanu General Store Plus!');
  };

  const addDeliveryReview = ({ deliveryBoyId, deliveryBoyName, customerName, rating, experience, comment, orderId }) => {
    const newRev = {
      id: `dr-${Date.now()}`,
      deliveryBoyId,
      deliveryBoyName,
      customerName,
      rating: Number(rating),
      experience,
      comment,
      date: 'Just now'
    };
    const next = [newRev, ...deliveryReviews];
    setDeliveryReviews(next);
    localStorage.setItem('tgs_delivery_reviews', JSON.stringify(next));
    if (orderId) {
      updateOrderStatus(orderId, { deliveryRated: true });
    }
    toast.success(`Delivery feedback submitted for ${deliveryBoyName}`);
  };

  return (
    <StoreContext.Provider
      value={{
        products,
        orders,
        deliveryBoys,
        shopSettings,
        shopReviews,
        deliveryReviews,
        isLoadingData,
        isAIOpen,
        setIsAIOpen,
        addProduct,
        editProduct,
        removeProduct,
        createCustomerOrder,
        updateOrderStatus,
        upsertDeliveryBoy,
        removeDeliveryBoy,
        updateShopSettings,
        addShopReview,
        addDeliveryReview
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => useContext(StoreContext);

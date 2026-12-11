import api, { IS_MOCK_MODE } from './api';
import { calculateDiscountedPrice, formatINR } from '../utils/helpers';

/**
 * Gemini AI Grocery Assistant Service
 * Security Note: Never store or expose GEMINI_API_KEY in frontend React bundles.
 * In production, this service calls your Node/Express endpoint `/api/v1/ai/grocery-assistant`,
 * which securely invokes the Google Gemini API on the server.
 */
export const geminiService = {
  async askGroceryAssistant({ prompt, products = [], budget = null }) {
    if (!IS_MOCK_MODE) {
      const { data } = await api.post('/ai/grocery-assistant', { prompt, budget });
      return data;
    }

    // Intelligent frontend mock response using live store catalog
    await new Promise((r) => setTimeout(r, 650));
    const q = prompt.toLowerCase();

    // Budget-based basket builder
    const budgetMatch = q.match(/(\d{3,5})/);
    const targetBudget = budget || (budgetMatch ? Number(budgetMatch[1]) : null);

    if (targetBudget || q.includes('budget') || q.includes('basket') || q.includes('monthly')) {
      const maxAmt = targetBudget || 1000;
      let running = 0;
      const picked = [];
      for (const item of products) {
        const finalPrice = calculateDiscountedPrice(item.price, item.discount);
        if (running + finalPrice <= maxAmt && picked.length < 5) {
          picked.push(item);
          running += finalPrice;
        }
      }
      return {
        reply: `Here is a smart Indian household grocery combo within your ${formatINR(maxAmt)} budget (Total: ${formatINR(running)}). You can add any of these directly to your cart:`,
        recommendedProducts: picked,
        isSimulatedAI: true
      };
    }

    // Recipe / meal pairing discovery
    if (q.includes('paneer') || q.includes('dinner') || q.includes('biryani') || q.includes('chai')) {
      const keywords = q.includes('chai')
        ? ['tea', 'milk', 'bhujia']
        : q.includes('biryani')
        ? ['rice', 'ghee', 'masala']
        : ['paneer', 'atta', 'butter', 'masala'];

      const matched = products.filter((p) =>
        keywords.some((k) => p.name.toLowerCase().includes(k) || p.category.includes(k))
      );

      return {
        reply: `Great choice! Based on your query, I picked fresh ingredients from Tanu General Store Plus so you can start cooking right away:`,
        recommendedProducts: matched.slice(0, 4),
        isSimulatedAI: true
      };
    }

    // Product alternatives / keyword search
    const words = q.split(/\s+/).filter((w) => w.length > 2);
    const matches = products.filter((p) =>
      words.some(
        (w) =>
          p.name.toLowerCase().includes(w) ||
          p.brand.toLowerCase().includes(w) ||
          p.category.toLowerCase().includes(w)
      )
    );

    if (matches.length > 0) {
      return {
        reply: `I found ${matches.length} matching item(s) currently in stock at Tanu General Store Plus:`,
        recommendedProducts: matches.slice(0, 4),
        isSimulatedAI: true
      };
    }

    return {
      reply: `Namaste! I am your Tanu Store+ AI Assistant. Ask me for a "₹800 monthly grocery list", "ingredients for Kadhai Paneer & Roti", or "healthy breakfast dairy items" and I will curate your basket instantly!`,
      recommendedProducts: products.filter((p) => p.isBestSeller).slice(0, 3),
      isSimulatedAI: true
    };
  }
};

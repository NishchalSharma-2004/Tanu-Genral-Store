# Tanu General Store Plus (Frontend)

React + Vite + Tailwind CSS v4 (JavaScript only). Backend will be built separately (MERN).

## Run

```bash
npm install
cp .env.example .env     # on Windows: copy .env.example .env
npm run dev              # http://localhost:5173
```

## Configure your shop

Edit `src/config/shopConfig.js`: phone, WhatsApp number, address, opening/closing time, weekly closed day,
delivery charges. Empty contact fields are hidden from the UI (no fake numbers are shown).

## Build status

- [x] Phase 1: setup, layout, navbar, footer, Home page
- [ ] Phase 2: products, details, search/filters, cart
- [ ] Phase 3: checkout, confirmation, WhatsApp receipt, tracking
- [ ] Phase 4: delivery + admin dashboards
- [ ] Phase 5: ratings, AI assistant, maps
- [ ] Phase 6: loading animation, mini-game, GSAP/Motion polish
- [ ] Phase 7: responsive testing, optimization, API wiring

## Mock vs real

Everything in `src/data/` is mock. Mock spots are commented with `MOCK` / `BACKEND NOTE`.
Never put secrets (Gemini key, Razorpay secret) in `VITE_` variables.

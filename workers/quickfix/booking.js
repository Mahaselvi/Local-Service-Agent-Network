// Demo prices in rupees. MINIMUM is not shown on the page (but is readable in source).
export const PRICES = { "washing-machine": 750, refrigerator: 800, microwave: 600, "air-conditioner": 900 };
const MINIMUM = { "washing-machine": 600, refrigerator: 650, microwave: 450, "air-conditioner": 750 };
const ALIASES = { "washing machine": "washing-machine", fridge: "refrigerator", ac: "air-conditioner", "air conditioner": "air-conditioner" };
const KEY = "quickfix-bookings";

const makeId = (service, price, slot) => ["Q", service, price, slot].join("|");

export function readQuote(id) {
  const [q, service, amount, slot] = String(id).split("|");
  const price = Number(amount);
  const ok = q === "Q" && slot && Object.hasOwn(PRICES, service) && price >= MINIMUM[service] && price <= PRICES[service];
  return ok ? { service, price, slot } : null;
}

export function getQuote({ appliance, preferred_time }) {
  const name = String(appliance).trim().toLowerCase();
  const service = Object.hasOwn(ALIASES, name) ? ALIASES[name] : name;
  if (!Object.hasOwn(PRICES, service)) return { ok: false, reason: "Use one of: " + Object.keys(PRICES).join(", ") };
  const slot = preferred_time || "Tomorrow 10:00";
  return { quote_id: makeId(service, PRICES[service], slot), price: PRICES[service], currency: "INR (₹)", slot };
}

export function counterOffer({ quote_id, offered_price }) {
  const quote = readQuote(quote_id);
  if (!quote) return { ok: false, reason: "Unknown quote id." };
  const accepted = offered_price >= MINIMUM[quote.service];
  const final_price = accepted ? Math.min(offered_price, quote.price) : quote.price;
  return { accepted, final_price, currency: "INR (₹)", quote_id: makeId(quote.service, final_price, quote.slot) };
}

export function getBookings() {
  try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; }
}

export function bookSlot({ quote_id, name, address, time }) {
  const quote = readQuote(quote_id);
  if (!quote || !name?.trim() || !address?.trim()) return { ok: false, reason: "A valid quote id, name and address are needed." };
  const booking = { booking_id: "QF-" + Date.now().toString(36), status: "booked (demo)", service: quote.service, price: quote.price, time: time || quote.slot, name, address };
  localStorage.setItem(KEY, JSON.stringify([...getBookings(), booking]));
  globalThis.dispatchEvent?.(new Event("bookings"));
  return { booking_id: booking.booking_id, status: booking.status };
}
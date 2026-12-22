// All the store data lives here, so components only handle display.

export const categories = [
  { id: 1, name: "Electronics", icon: "🎧", items: 24, color: "#e0f2fe" },
  { id: 2, name: "Fashion", icon: "👟", items: 38, color: "#fce7f3" },
  { id: 3, name: "Home", icon: "🛋️", items: 17, color: "#fef3c7" },
  { id: 4, name: "Beauty", icon: "💄", items: 21, color: "#ede9fe" },
  { id: 5, name: "Sports", icon: "⚽", items: 15, color: "#dcfce7" },
  { id: 6, name: "Gadgets", icon: "⌚", items: 19, color: "#ffedd5" },
];

export const products = [
  { id: 1, name: "Wireless Headphones", category: "Electronics", price: 45000, oldPrice: 60000, rating: 4.8, icon: "🎧", color: "#e0f2fe", tag: "Sale", description: "Over-ear wireless headphones for music, calls and everything in between." },
  { id: 2, name: "Running Sneakers", category: "Fashion", price: 32000, rating: 4.6, icon: "👟", color: "#fce7f3", tag: "New", description: "Lightweight sneakers for morning runs and everyday wear." },
  { id: 3, name: "Smart Watch", category: "Gadgets", price: 58000, oldPrice: 70000, rating: 4.7, icon: "⌚", color: "#ffedd5", tag: "Sale", description: "Keep the time, your notifications and your activity on your wrist." },
  { id: 4, name: "Leather Backpack", category: "Fashion", price: 27500, rating: 4.5, icon: "🎒", color: "#fef3c7", description: "A classic leather backpack for work, school and weekend trips." },
  { id: 5, name: "Bluetooth Speaker", category: "Electronics", price: 22000, rating: 4.4, icon: "🔊", color: "#ede9fe", tag: "Hot", description: "A portable speaker that brings your playlist to any room." },
  { id: 6, name: "Table Lamp", category: "Home", price: 15000, rating: 4.3, icon: "💡", color: "#fef9c3", description: "A simple table lamp that adds a warm glow to your desk or bedside." },
  { id: 7, name: "Skincare Set", category: "Beauty", price: 19500, oldPrice: 25000, rating: 4.9, icon: "🧴", color: "#fce7f3", tag: "Sale", description: "A skincare set to keep your daily routine simple." },
  { id: 8, name: "Football", category: "Sports", price: 12000, rating: 4.6, icon: "⚽", color: "#dcfce7", description: "A football for the pitch, the park or the backyard." },
];

// Formats numbers as Naira, e.g. 45000 -> ₦45,000
export function formatPrice(amount) {
  return "₦" + amount.toLocaleString("en-NG");
}

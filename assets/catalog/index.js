import decks from "./decks.json";
import trucks from "./trucks.json";
import wheels from "./wheels.json";

const catalog = { decks, trucks, wheels };

export function products(type) {
  return Array.isArray(catalog[type]) ? catalog[type] : [];
}

export function asSetupItem(type, product) {
  const { id, title, slug, image } = product;
  return { id, title, slug, image, type, view: "advanced" };
}

export function searchProducts(type, query) {
  const words = query.trim().toLowerCase().split(/\s+/);
  return products(type).filter(product => {
    const text = (product.title + " " + product.slug).toLowerCase();
    return words.every(word => text.includes(word));
  });
}

export type MenuCategoryId =
  | "rice"
  | "soups"
  | "grills"
  | "sides";

export type MenuCategory = {
  id: MenuCategoryId;
  title: string;
};

export type MenuItem = {
  id: string;
  category: MenuCategoryId;
  name: string;
  description: string;
  priceGhs: number;
  imageSrc: string;
  imageAlt: string;
};

export const menuCategories: MenuCategory[] = [
  { id: "rice", title: "Rice Dishes" },
  { id: "soups", title: "Soups & Swallows" },
  { id: "grills", title: "Grills" },
  { id: "sides", title: "Sides & Drinks" },
];

export const menuItems: MenuItem[] = [
  {
    id: "jollof-beef",
    category: "rice",
    name: "Party Jollof & Beef",
    description: "Smoky tomato rice with seasoned beef suya strips.",
    priceGhs: 45,
    imageSrc:
      "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Plated jollof-style rice with grilled meat",
  },
  {
    id: "waakye-combo",
    category: "rice",
    name: "Waakye Combo",
    description: "Rice & beans with shito, gari, spaghetti, and fish.",
    priceGhs: 35,
    imageSrc:
      "https://images.unsplash.com/photo-1589301760014-929193cdb725?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Colourful rice plate with sides",
  },
  {
    id: "fried-rice-chicken",
    category: "rice",
    name: "Fried Rice & Grilled Chicken",
    description: "Wok-fried rice with mixed veg and half chicken.",
    priceGhs: 42,
    imageSrc:
      "https://images.unsplash.com/photo-1606755962773-324c66a5723a?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Fried rice with chicken",
  },
  {
    id: "angwamo-egg",
    category: "rice",
    name: "Angwamo with Crispy Fish",
    description: "Oil rice with pepper sauce, fried fish, and salad.",
    priceGhs: 38,
    imageSrc:
      "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Golden rice with fish",
  },
  {
    id: "banku-tilapia",
    category: "soups",
    name: "Banku & Grilled Tilapia",
    description: "Fermented corn dough with pepper sauce and tilapia.",
    priceGhs: 55,
    imageSrc:
      "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Grilled fish with sauce",
  },
  {
    id: "fufu-light-soup",
    category: "soups",
    name: "Fufu & Goat Light Soup",
    description: "Pounded cassava & plantain with aromatic goat soup.",
    priceGhs: 48,
    imageSrc:
      "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Soup bowl with herbs",
  },
  {
    id: "eba-egusi",
    category: "soups",
    name: "Eba & Egusi",
    description: "Garri swallow with rich melon-seed stew and assorted.",
    priceGhs: 44,
    imageSrc:
      "https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Stew with meat and vegetables",
  },
  {
    id: "kokonte-peanut",
    category: "soups",
    name: "Kokonte & Groundnut Soup",
    description: "Cassava swallow with creamy peanut soup and chicken.",
    priceGhs: 40,
    imageSrc:
      "https://images.unsplash.com/photo-1476718406336-bb5a9690ee2a?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Comforting soup in a bowl",
  },
  {
    id: "kebab-mix",
    category: "grills",
    name: "Suya Mixed Platter",
    description: "Beef, chicken, and gizzard suya with onions & yaji.",
    priceGhs: 50,
    imageSrc:
      "https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Skewered grilled meat",
  },
  {
    id: "khebab-chops",
    category: "grills",
    name: "Grilled Lamb Chops",
    description: "Marinated chops with jollof rice or chips.",
    priceGhs: 72,
    imageSrc:
      "https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Grilled lamb chops",
  },
  {
    id: "whole-chicken",
    category: "grills",
    name: "Whole Grilled Chicken",
    description: "Herb-brushed bird with pepper dip and coleslaw.",
    priceGhs: 95,
    imageSrc:
      "https://images.unsplash.com/photo-1598103442097-8b74394b95c6?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Whole grilled chicken",
  },
  {
    id: "kelewele",
    category: "sides",
    name: "Kelewele",
    description: "Spicy fried plantain cubes with ginger & cloves.",
    priceGhs: 15,
    imageSrc:
      "https://images.unsplash.com/photo-1615485290382-441a4e3d60b9?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Fried plantain cubes",
  },
  {
    id: "coleslaw",
    category: "sides",
    name: "House Coleslaw",
    description: "Creamy cabbage slaw with a citrus finish.",
    priceGhs: 12,
    imageSrc:
      "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Fresh salad bowl",
  },
  {
    id: "sobolo",
    category: "sides",
    name: "Chilled Sobolo",
    description: "Hibiscus & ginger drink — large bottle.",
    priceGhs: 10,
    imageSrc:
      "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Iced drink in a glass",
  },
  {
    id: "mango-juice",
    category: "sides",
    name: "Fresh Mango Juice",
    description: "Blended seasonal mango, lightly sweetened.",
    priceGhs: 14,
    imageSrc:
      "https://images.unsplash.com/photo-1600271886742-f049cd451bba?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Orange juice in a glass",
  },
];

export function formatGhs(amount: number) {
  return `₵${amount.toFixed(0)}`;
}

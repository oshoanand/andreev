export interface Product {
  id: number;
  name: string;
  tagline: string;
  price: number;
  color: string;
  accent: string;
  btn: string;
  img: "tomato" | "chili" | "garlic" | "berry" | "apricot" | "blackberry"; // Literal types for specific image keys
}

// Define the available categories
export type Category = "savory" | "sweet";

// Define the structure of the products object
export type ProductsData = Record<Category, Product[]>;

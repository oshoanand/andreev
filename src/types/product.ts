export interface Product {
  id: number;
  name: string;
  tagline: string;
  price: number;
  color: string;
  accent: string;
  btn: string;
  img: "1" | "2" | "3" | "4" | "5" | "6" | "7" | "8" | "9" | "10"; // Literal types for specific image keys
}

// Define the available categories
export type Category = "sauce" | "pasta";

// Define the structure of the products object
export type ProductsData = Record<Category, Product[]>;

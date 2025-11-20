import type { Category } from "@/types/Category";
import type { Product } from "@/types/Product";

const API_URL = "https://api.escuelajs.co/api/v1";

export const fetchProducts = async (
  categoryId?: number | null,
  title?: string,
): Promise<Product[]> => {
  let url = `${API_URL}/products`;
  const params = new URLSearchParams();

  if (categoryId) {
    params.append("categoryId", categoryId.toString());
  }
  if (title) {
    params.append("title", title);
  }

  const queryString = params.toString();
  if (queryString) {
    url += `?${queryString}`;
  }

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error("Network response was not ok");
  }
  return response.json();
};

export const fetchProductById = async (id: string): Promise<Product> => {
  const response = await fetch(`${API_URL}/products/${id}`);
  if (!response.ok) {
    throw new Error("Product not found");
  }
  return response.json();
};

export const fetchCategories = async (): Promise<Category[]> => {
  const response = await fetch(`${API_URL}/categories`);
  if (!response.ok) {
    throw new Error("Network response was not ok");
  }
  // Limit categories for cleaner UI
  const data = await response.json();
  return data.slice(0, 5);
};

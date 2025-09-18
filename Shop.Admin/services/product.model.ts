import axios from "axios";

const API_HOST = `http://localhost:${process.env.LOCAL_PORT || 3000}/${process.env.API_PATH || "api"}`;

type Product = {
  id: string;
  title: string;
  description?: string;
  price: number;
  images?: { url: string; main?: boolean }[];
};

export async function listProducts(): Promise<Product[]> {
  const { data } = await axios.get<Product[]>(`${API_HOST}/products`);
  return data;
}

export async function getProduct(id: string): Promise<Product | null> {
  try {
    const { data } = await axios.get<Product>(`${API_HOST}/products/${id}`);
    return data;
  } catch {
    return null;
  }
}

export async function createProduct(form: { title: string; description?: string; price: number }): Promise<Product | null> {
  try {
    const payload = { ...form, price: Number(form.price) || 0 };
    const { data } = await axios.post<Product>(`${API_HOST}/products`, payload);
    return data;
  } catch {
    return null;
  }
}

export async function getSimilar(id: string): Promise<Product[]> {
  const { data } = await axios.get<Product[]>(`${API_HOST}/products/similar/${id}`);
  return data;
}

export async function addSimilar(pairs: [string, string][]): Promise<void> {
  await axios.post(`${API_HOST}/products/add-similar`, pairs);
}

export async function removeSimilar(ids: string[]): Promise<void> {
  await axios.post(`${API_HOST}/products/remove-similar`, ids);
}
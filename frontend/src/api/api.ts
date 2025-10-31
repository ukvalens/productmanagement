import axios from 'axios';
import { Product } from '../types/types';

const API_URL = 'http://localhost:5000/api/products';

const mapProduct = (p: any): Product => ({
  id: p._id,         // map MongoDB _id to frontend id
  name: p.name,
  description: p.description,
  price: p.price,
  sku: p.sku,
});

export const fetchProducts = async (): Promise<Product[]> => {
  const res = await axios.get(API_URL);
  const productsArray = Array.isArray(res.data) ? res.data : res.data.data;
  return productsArray.map(mapProduct);
};

export const createProduct = async (product: Product): Promise<Product> => {
  const res = await axios.post(API_URL, product);
  return mapProduct(res.data);
};

export const updateProduct = async (id: string, product: Product): Promise<Product> => {
  const res = await axios.put(`${API_URL}/${id}`, product);
  return mapProduct(res.data);
};

export const deleteProduct = async (id: string): Promise<void> => {
  await axios.delete(`${API_URL}/${id}`);
};

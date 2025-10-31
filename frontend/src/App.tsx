import React, { useState, useEffect } from 'react';
import ProductForm from './components/ProductForm';
import ProductTable from './components/ProductTable';
import { Product } from './types/types';
import { fetchProducts, createProduct, updateProduct, deleteProduct } from './api/api';
import './styles/App.css';

const App: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [editingProduct, setEditingProduct] = useState<Product | undefined>(undefined);

  const loadProducts = async () => {
    const data = await fetchProducts();
    setProducts(data);
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const handleSubmit = async (product: Product) => {
    try {
      if (editingProduct?.id) {
        // Update existing product
        await updateProduct(editingProduct.id, product);
        setEditingProduct(undefined);
      } else {
        // Create new product — remove 'id' field before sending
        const { id, ...newProduct } = product;
        console.log('Submitting new product:', newProduct); // debug
        await createProduct(newProduct);
      }
      loadProducts();
    } catch (err: any) {
      console.error('Error submitting product:', err.response?.data || err.message);
    }
  };

  const handleEdit = (product: Product) => setEditingProduct(product);

  const handleDelete = async (id: string) => {
    try {
      await deleteProduct(id);
      loadProducts();
    } catch (err: any) {
      console.error('Error deleting product:', err.response?.data || err.message);
    }
  };

  return (
    <div className="app-container">
      <h1>Product Management System</h1>
      <ProductForm
        onSubmit={handleSubmit}
        editingProduct={editingProduct}
        onCancel={() => setEditingProduct(undefined)}
      />
      <ProductTable
        products={products}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </div>
  );
};

export default App;

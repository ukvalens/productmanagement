import React, { useState, useEffect } from 'react';
import { Product } from '../types/types';
import '../styles/App.css';

interface Props {
  onSubmit: (product: Product) => void;
  editingProduct?: Product;
  onCancel?: () => void;
}

const ProductForm: React.FC<Props> = ({ onSubmit, editingProduct, onCancel }) => {
  const [product, setProduct] = useState<Product>({
    id: '',            // optional, empty for new product
    name: '',
    description: '',
    price: 0,
    sku: '',
  });

  useEffect(() => {
    if (editingProduct) {
      setProduct(editingProduct);
    }
  }, [editingProduct]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setProduct(prev => ({
      ...prev,
      [name]: name === 'price' ? parseFloat(value) : value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(product);
    if (!editingProduct) {
      setProduct({ id: '', name: '', description: '', price: 0, sku: '' });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="form-container">
      <input
        name="name"
        value={product.name}
        onChange={handleChange}
        placeholder="Product Name"
        className="form-input"
        required
      />
      <input
        name="sku"
        value={product.sku}
        onChange={handleChange}
        placeholder="SKU"
        className="form-input"
        required
      />
      <input
        name="price"
        type="number"
        value={product.price}
        onChange={handleChange}
        placeholder="Price"
        className="form-input"
        required
      />
      <textarea
        name="description"
        value={product.description}
        onChange={handleChange}
        placeholder="Description"
        className="form-input"
      />
      <div className="form-buttons">
        <button type="submit" className="btn btn-primary">
          {editingProduct ? 'Update' : 'Create'}
        </button>
        {editingProduct && (
          <button type="button" onClick={onCancel} className="btn btn-secondary">
            Cancel
          </button>
        )}
      </div>
    </form>
  );
};

export default ProductForm;

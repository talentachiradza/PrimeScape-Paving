import React, { useState, useEffect } from 'react';
import AdminLayout from '@/components/AdminLayout.jsx';
import pb from '@/lib/pocketbaseClient.js';
import { Plus, Edit2, Trash2, Save, Image as ImageIcon } from 'lucide-react';

const ProductsManagementPage = () => {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({ name: '', description: '', price: '', category: '', features: '' });
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState('');
  const [notification, setNotification] = useState(null);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    setIsLoading(true);
    try {
      const records = await pb.collection('products').getFullList({ sort: '-created', $autoCancel: false });
      setProducts(records);
    } catch (error) {
      console.error('Error fetching products:', error);
      showNotification('error', 'Failed to load products.');
    } finally {
      setIsLoading(false);
    }
  };

  const showNotification = (type, message) => {
    setNotification({ type, message });
    setTimeout(() => setNotification(null), 5000);
  };

  const handleEdit = (product) => {
    setEditingId(product.id);
    setFormData({
      name: product.name,
      description: product.description || '',
      price: product.price || '',
      category: product.category || '',
      features: Array.isArray(product.features) ? product.features.join('\n') : ''
    });
    setImagePreview(product.image ? pb.files.getUrl(product, product.image) : '');
    setImageFile(null);
  };

  const handleCancel = () => {
    setEditingId(null);
    setFormData({ name: '', description: '', price: '', category: '', features: '' });
    setImagePreview('');
    setImageFile(null);
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleSave = async () => {
    try {
      const data = new FormData();
      data.append('name', formData.name);
      data.append('description', formData.description);
      data.append('price', formData.price);
      data.append('category', formData.category);
      
      const featuresArray = formData.features.split('\n').filter(f => f.trim() !== '');
      data.append('features', JSON.stringify(featuresArray));

      if (imageFile) {
        data.append('image', imageFile);
      }

      if (editingId === 'new') {
        await pb.collection('products').create(data, { $autoCancel: false });
        showNotification('success', 'Product created successfully.');
      } else {
        await pb.collection('products').update(editingId, data, { $autoCancel: false });
        showNotification('success', 'Product updated successfully.');
      }
      
      handleCancel();
      fetchProducts();
    } catch (error) {
      console.error('Error saving product:', error);
      showNotification('error', 'Failed to save product.');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await pb.collection('products').delete(id, { $autoCancel: false });
        showNotification('success', 'Product deleted.');
        fetchProducts();
      } catch (error) {
        console.error('Error deleting product:', error);
        showNotification('error', 'Failed to delete product.');
      }
    }
  };

  return (
    <AdminLayout title="Products Management">
      <div className="flex justify-between items-center mb-6">
        <p className="text-gray-600">Manage your product catalogue.</p>
        <button 
          onClick={() => { handleCancel(); setEditingId('new'); }}
          className="btn-admin-gradient px-4 py-2 flex items-center"
        >
          <Plus size={18} className="mr-2" /> Add Product
        </button>
      </div>

      {notification && (
        <div className={`p-4 mb-6 rounded-lg ${notification.type === 'success' ? 'bg-green-50 text-green-800' : 'bg-red-50 text-red-800'}`}>
          {notification.message}
        </div>
      )}

      {editingId && (
        <div className="admin-card mb-8 border-l-4 border-[var(--admin-cyan)]">
          <h3 className="text-lg font-bold mb-4">{editingId === 'new' ? 'Add New Product' : 'Edit Product'}</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Product Name *</label>
                <input type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="admin-input" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Price ($)</label>
                  <input type="number" value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} className="admin-input" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                  <input type="text" value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})} className="admin-input" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <textarea value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} className="admin-input h-20" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Features (One per line)</label>
                <textarea value={formData.features} onChange={e => setFormData({...formData, features: e.target.value})} className="admin-input h-20" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Product Image</label>
              <div className="border-2 border-dashed border-gray-300 rounded-xl p-4 text-center relative h-full min-h-[200px] flex flex-col items-center justify-center">
                {imagePreview ? (
                  <img src={imagePreview} alt="Preview" className="absolute inset-0 w-full h-full object-contain p-2" />
                ) : (
                  <div className="text-gray-400"><ImageIcon size={40} className="mx-auto mb-2" />Upload Image</div>
                )}
                <input type="file" accept="image/*" onChange={handleImageChange} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" />
              </div>
            </div>
          </div>
          <div className="mt-6 flex justify-end space-x-3">
            <button onClick={handleCancel} className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">Cancel</button>
            <button onClick={handleSave} className="btn-admin-gradient px-6 py-2 flex items-center"><Save size={18} className="mr-2" /> Save</button>
          </div>
        </div>
      )}

      {isLoading ? (
        <div className="text-center py-12 text-gray-500">Loading products...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map(product => (
            <div key={product.id} className="admin-card flex flex-col p-4">
              <div className="h-48 -mx-4 -mt-4 mb-4 bg-gray-50 rounded-t-xl flex items-center justify-center overflow-hidden">
                {product.image ? (
                  <img src={pb.files.getUrl(product, product.image)} alt={product.name} className="w-full h-full object-cover" />
                ) : (
                  <ImageIcon className="text-gray-300" size={40} />
                )}
              </div>
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-bold text-[var(--admin-navy)] truncate pr-2">{product.name}</h3>
                <span className="font-bold text-[var(--admin-cyan)]">${product.price || '0'}</span>
              </div>
              <p className="text-xs text-gray-500 mb-2 bg-gray-100 w-fit px-2 py-1 rounded">{product.category || 'Uncategorized'}</p>
              <div className="flex justify-end space-x-2 pt-4 border-t border-gray-100 mt-auto">
                <button onClick={() => handleEdit(product)} className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"><Edit2 size={16} /></button>
                <button onClick={() => handleDelete(product.id)} className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"><Trash2 size={16} /></button>
              </div>
            </div>
          ))}
        </div>
      )}
    </AdminLayout>
  );
};

export default ProductsManagementPage;
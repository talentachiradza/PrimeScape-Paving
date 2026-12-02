import React, { useState, useEffect } from 'react';
import AdminLayout from '@/components/AdminLayout.jsx';
import pb from '@/lib/pocketbaseClient.js';
import { Plus, Edit2, Trash2, Save, X, Image as ImageIcon } from 'lucide-react';

const ServicesManagementPage = () => {
  const [services, setServices] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({ name: '', description: '', icon: '', features: '' });
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState('');
  const [notification, setNotification] = useState(null);

  useEffect(() => {
    fetchServices();
  }, []);

  const fetchServices = async () => {
    setIsLoading(true);
    try {
      const records = await pb.collection('services').getFullList({ sort: '-created', $autoCancel: false });
      setServices(records);
    } catch (error) {
      console.error('Error fetching services:', error);
      showNotification('error', 'Failed to load services.');
    } finally {
      setIsLoading(false);
    }
  };

  const showNotification = (type, message) => {
    setNotification({ type, message });
    setTimeout(() => setNotification(null), 5000);
  };

  const handleEdit = (service) => {
    setEditingId(service.id);
    setFormData({
      name: service.name,
      description: service.description || '',
      icon: service.icon || '',
      features: Array.isArray(service.features) ? service.features.join('\n') : ''
    });
    setImagePreview(service.image ? pb.files.getUrl(service, service.image) : '');
    setImageFile(null);
  };

  const handleCancel = () => {
    setEditingId(null);
    setFormData({ name: '', description: '', icon: '', features: '' });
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
      data.append('icon', formData.icon);
      
      // Convert features text area to JSON array
      const featuresArray = formData.features.split('\n').filter(f => f.trim() !== '');
      data.append('features', JSON.stringify(featuresArray));

      if (imageFile) {
        data.append('image', imageFile);
      }

      if (editingId === 'new') {
        await pb.collection('services').create(data, { $autoCancel: false });
        showNotification('success', 'Service created successfully.');
      } else {
        await pb.collection('services').update(editingId, data, { $autoCancel: false });
        showNotification('success', 'Service updated successfully.');
      }
      
      handleCancel();
      fetchServices();
    } catch (error) {
      console.error('Error saving service:', error);
      showNotification('error', 'Failed to save service.');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this service?')) {
      try {
        await pb.collection('services').delete(id, { $autoCancel: false });
        showNotification('success', 'Service deleted.');
        fetchServices();
      } catch (error) {
        console.error('Error deleting service:', error);
        showNotification('error', 'Failed to delete service.');
      }
    }
  };

  return (
    <AdminLayout title="Services Management">
      <div className="flex justify-between items-center mb-6">
        <p className="text-gray-600">Manage your service offerings and details.</p>
        <button 
          onClick={() => {
            handleCancel();
            setEditingId('new');
          }}
          className="btn-admin-gradient px-4 py-2 flex items-center"
        >
          <Plus size={18} className="mr-2" /> Add Service
        </button>
      </div>

      {notification && (
        <div className={`p-4 mb-6 rounded-lg ${notification.type === 'success' ? 'bg-green-50 text-green-800' : 'bg-red-50 text-red-800'}`}>
          {notification.message}
        </div>
      )}

      {editingId && (
        <div className="admin-card mb-8 border-l-4 border-[var(--admin-cyan)]">
          <h3 className="text-lg font-bold mb-4">{editingId === 'new' ? 'Add New Service' : 'Edit Service'}</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Service Name *</label>
                <input type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="admin-input" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <textarea value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} className="admin-input h-24" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Icon Name (Lucide)</label>
                <input type="text" value={formData.icon} onChange={e => setFormData({...formData, icon: e.target.value})} className="admin-input" placeholder="e.g., Hammer, Leaf" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Features (One per line)</label>
                <textarea value={formData.features} onChange={e => setFormData({...formData, features: e.target.value})} className="admin-input h-32" placeholder="Feature 1&#10;Feature 2" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Service Image</label>
              <div className="border-2 border-dashed border-gray-300 rounded-xl p-4 text-center relative h-64 flex flex-col items-center justify-center">
                {imagePreview ? (
                  <img src={imagePreview} alt="Preview" className="absolute inset-0 w-full h-full object-cover rounded-lg" />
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
        <div className="text-center py-12 text-gray-500">Loading services...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map(service => (
            <div key={service.id} className="admin-card flex flex-col">
              {service.image ? (
                <div className="h-40 -mx-6 -mt-6 mb-4 rounded-t-xl overflow-hidden">
                  <img src={pb.files.getUrl(service, service.image)} alt={service.name} className="w-full h-full object-cover" />
                </div>
              ) : (
                <div className="h-40 -mx-6 -mt-6 mb-4 rounded-t-xl bg-gray-100 flex items-center justify-center">
                  <ImageIcon className="text-gray-300" size={40} />
                </div>
              )}
              <h3 className="text-xl font-bold text-[var(--admin-navy)] mb-2">{service.name}</h3>
              <p className="text-gray-600 text-sm line-clamp-3 mb-4 flex-1">{service.description}</p>
              <div className="flex justify-end space-x-2 pt-4 border-t border-gray-100 mt-auto">
                <button onClick={() => handleEdit(service)} className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"><Edit2 size={18} /></button>
                <button onClick={() => handleDelete(service.id)} className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"><Trash2 size={18} /></button>
              </div>
            </div>
          ))}
        </div>
      )}
    </AdminLayout>
  );
};

export default ServicesManagementPage;
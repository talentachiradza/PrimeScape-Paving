import React, { useState, useEffect } from 'react';
import AdminLayout from '@/components/AdminLayout.jsx';
import pb from '@/lib/pocketbaseClient.js';
import { Save, CheckCircle, AlertCircle } from 'lucide-react';

const ContactInfoManagementPage = () => {
  const [recordId, setRecordId] = useState(null);
  const [formData, setFormData] = useState({
    phone_saliwe: '',
    phone_talent: '',
    email: '',
    address: '',
    businessHours: '',
    facebook: '',
    whatsapp: '',
    instagram: '',
    areaServed: ''
  });
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [notification, setNotification] = useState(null);

  useEffect(() => {
    fetchContactInfo();
  }, []);

  const fetchContactInfo = async () => {
    try {
      const records = await pb.collection('contact_info').getList(1, 1, { $autoCancel: false });
      if (records.items.length > 0) {
        const record = records.items[0];
        setRecordId(record.id);
        setFormData({
          phone_saliwe: record.phone_saliwe || '',
          phone_talent: record.phone_talent || '',
          email: record.email || '',
          address: record.address || '',
          businessHours: record.businessHours || '',
          facebook: record.facebook || '',
          whatsapp: record.whatsapp || '',
          instagram: record.instagram || '',
          areaServed: record.areaServed || ''
        });
      }
    } catch (error) {
      console.error('Error fetching contact info:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = async () => {
    setIsSaving(true);
    setNotification(null);
    try {
      if (recordId) {
        await pb.collection('contact_info').update(recordId, formData, { $autoCancel: false });
      } else {
        const newRecord = await pb.collection('contact_info').create(formData, { $autoCancel: false });
        setRecordId(newRecord.id);
      }
      setNotification({ type: 'success', message: 'Contact information saved successfully!' });
    } catch (error) {
      console.error('Error saving contact info:', error);
      setNotification({ type: 'error', message: 'Failed to save changes.' });
    } finally {
      setIsSaving(false);
      setTimeout(() => setNotification(null), 5000);
    }
  };

  return (
    <AdminLayout title="Contact Information">
      {notification && (
        <div className={`p-4 mb-6 rounded-lg flex items-center ${notification.type === 'success' ? 'bg-green-50 text-green-800 border border-green-200' : 'bg-red-50 text-red-800 border border-red-200'}`}>
          {notification.type === 'success' ? <CheckCircle className="mr-2" size={20} /> : <AlertCircle className="mr-2" size={20} />}
          {notification.message}
        </div>
      )}

      <div className="admin-card">
        <div className="flex justify-between items-center mb-6 pb-4 border-b border-gray-100">
          <h2 className="text-xl font-bold text-[var(--admin-navy)]">Global Contact Details</h2>
          <button 
            onClick={handleSave}
            disabled={isSaving || isLoading}
            className="btn-admin-gradient px-6 py-2 flex items-center disabled:opacity-50"
          >
            {isSaving ? 'Saving...' : <><Save size={18} className="mr-2" /> Save Changes</>}
          </button>
        </div>

        {isLoading ? (
          <div className="py-12 text-center text-gray-500">Loading contact info...</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <h3 className="text-lg font-semibold text-gray-800 border-b pb-2">Primary Contacts</h3>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Phone (Saliwe)</label>
                <input type="text" name="phone_saliwe" value={formData.phone_saliwe} onChange={handleInputChange} className="admin-input" placeholder="+263 77 875 3128" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Phone (Talent)</label>
                <input type="text" name="phone_talent" value={formData.phone_talent} onChange={handleInputChange} className="admin-input" placeholder="+263 712 272508" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                <input type="email" name="email" value={formData.email} onChange={handleInputChange} className="admin-input" placeholder="info@primescapepaving.com" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Business Address</label>
                <textarea name="address" value={formData.address} onChange={handleInputChange} className="admin-input h-24" placeholder="123 Paving Street..." />
              </div>
            </div>

            <div className="space-y-6">
              <h3 className="text-lg font-semibold text-gray-800 border-b pb-2">Business Details & Social</h3>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Business Hours</label>
                <input type="text" name="businessHours" value={formData.businessHours} onChange={handleInputChange} className="admin-input" placeholder="Mon-Fri: 8am - 5pm" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Area Served</label>
                <input type="text" name="areaServed" value={formData.areaServed} onChange={handleInputChange} className="admin-input" placeholder="Harare and surrounding areas" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Facebook URL</label>
                <input type="url" name="facebook" value={formData.facebook} onChange={handleInputChange} className="admin-input" placeholder="https://facebook.com/..." />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">WhatsApp Number/Link</label>
                <input type="text" name="whatsapp" value={formData.whatsapp} onChange={handleInputChange} className="admin-input" placeholder="https://wa.me/..." />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Instagram URL</label>
                <input type="url" name="instagram" value={formData.instagram} onChange={handleInputChange} className="admin-input" placeholder="https://instagram.com/..." />
              </div>
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
};

export default ContactInfoManagementPage;
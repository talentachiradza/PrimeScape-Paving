import React, { useState, useEffect, useRef } from 'react';
import pb from '@/lib/pocketbaseClient.js';
import { Upload, Image as ImageIcon, Loader2, CheckCircle, AlertCircle, Trash2, RefreshCw } from 'lucide-react';
import { toast } from 'sonner';

const ImageUploadCard = ({ 
  collectionName, 
  filterKey, 
  filterValue, 
  title, 
  subtitle,
  extraFields = null,
  additionalData = {},
  onSaveSuccess = () => {}
}) => {
  const [record, setRecord] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [file, setFile] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [status, setStatus] = useState(null); // { type: 'success'|'error', msg: '' }
  
  const [formData, setFormData] = useState({});
  const fileInputRef = useRef(null);

  useEffect(() => {
    fetchRecord();
  }, [collectionName, filterKey, filterValue]);

  const fetchRecord = async () => {
    setIsLoading(true);
    try {
      const records = await pb.collection(collectionName).getList(1, 1, {
        filter: `${filterKey}="${filterValue}"`,
        $autoCancel: false
      });
      
      if (records.items.length > 0) {
        const rec = records.items[0];
        setRecord(rec);
        if (rec.image) {
          setPreviewUrl(pb.files.getUrl(rec, rec.image));
        }
        
        if (extraFields) {
          const initialData = {};
          extraFields.forEach(f => {
            initialData[f.name] = rec[f.name] || '';
          });
          setFormData(initialData);
        }
      } else {
        setRecord(null);
        setPreviewUrl(null);
        if (extraFields) {
          const initialData = {};
          extraFields.forEach(f => {
            initialData[f.name] = '';
          });
          setFormData(initialData);
        }
      }
    } catch (error) {
      console.error(`Error fetching ${filterValue}:`, error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleFileChange = (e) => {
    const selected = e.target.files[0];
    if (selected) {
      // Validate file size (20MB limit)
      if (selected.size > 20971520) {
        const errorMsg = 'File exceeds 20MB limit.';
        setStatus({ type: 'error', msg: errorMsg });
        toast.error(errorMsg);
        return;
      }
      
      // Validate file type
      const validTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
      if (!validTypes.includes(selected.type)) {
        const errorMsg = 'Invalid file type. Please upload a JPG, PNG, or WEBP image.';
        setStatus({ type: 'error', msg: errorMsg });
        toast.error(errorMsg);
        return;
      }

      setFile(selected);
      setPreviewUrl(URL.createObjectURL(selected));
      setStatus(null);
    }
  };

  const handleFieldChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSave = async () => {
    // Check if there is anything to save
    if (!file && !record && (!extraFields || Object.values(formData).every(v => !v))) {
      const msg = 'Please select an image or provide details to save.';
      setStatus({ type: 'error', msg });
      toast.error(msg);
      return;
    }

    setIsSaving(true);
    setStatus(null);

    try {
      const data = new FormData();
      
      // 1. Append the primary filter key/value (e.g., projectName: "recent_1")
      data.append(filterKey, filterValue);
      
      // 2. Append the file if a new one is selected
      if (file) {
        data.append('image', file);
      }
      
      // 3. Append extra user-editable fields (e.g., title, description)
      if (extraFields) {
        Object.keys(formData).forEach(key => {
          const val = formData[key];
          if (val !== null && val !== undefined) {
            data.append(key, val);
          }
        });
      }

      // 4. Append required schema constants (e.g., projectType: 'recent')
      if (additionalData) {
        Object.entries(additionalData).forEach(([key, value]) => {
          if (value !== null && value !== undefined) {
            data.append(key, value);
          }
        });
      }

      let updatedRecord;
      if (record) {
        updatedRecord = await pb.collection(collectionName).update(record.id, data, { $autoCancel: false });
      } else {
        updatedRecord = await pb.collection(collectionName).create(data, { $autoCancel: false });
      }

      // Update local state to reflect the successful save
      setRecord(updatedRecord);
      setFile(null); // Clear the pending file state since it's saved
      
      if (updatedRecord.image) {
        setPreviewUrl(pb.files.getUrl(updatedRecord, updatedRecord.image));
      }
      
      const successMsg = 'Saved successfully!';
      setStatus({ type: 'success', msg: successMsg });
      toast.success(successMsg);
      
      if (onSaveSuccess) onSaveSuccess();
      
      setTimeout(() => setStatus(null), 4000);
    } catch (error) {
      console.error('Record creation/update error:', error);
      
      let errorMsg = error.message || 'Failed to save record.';
      
      // Extract detailed validation errors from PocketBase response
      const pbErrorData = error.response?.data || error.data?.data;
      if (pbErrorData) {
        const details = Object.entries(pbErrorData)
          .map(([field, errObj]) => `${field}: ${errObj?.message || 'Invalid value'}`)
          .join(' | ');
        if (details) {
          errorMsg = `Validation Error: ${details}`;
        }
      }
      
      setStatus({ type: 'error', msg: errorMsg });
      toast.error(errorMsg, { duration: 5000 });
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!record) return;
    if (!window.confirm('Are you sure you want to delete this record?')) return;

    setIsSaving(true);
    try {
      await pb.collection(collectionName).delete(record.id, { $autoCancel: false });
      setRecord(null);
      setPreviewUrl(null);
      setFile(null);
      
      if (extraFields) {
        const resetData = {};
        extraFields.forEach(f => resetData[f.name] = '');
        setFormData(resetData);
      }

      const msg = 'Deleted successfully.';
      setStatus({ type: 'success', msg });
      toast.success(msg);
      setTimeout(() => setStatus(null), 3000);
    } catch (error) {
      console.error('Delete error:', error);
      const errorMsg = error.message || 'Failed to delete.';
      setStatus({ type: 'error', msg: errorMsg });
      toast.error(`Delete failed: ${errorMsg}`);
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return (
      <div className="admin-card flex items-center justify-center h-64 animate-pulse bg-gray-50 border border-gray-200">
        <Loader2 className="animate-spin text-[hsl(180,100%,39%)]" size={32} />
      </div>
    );
  }

  return (
    <div className="admin-card flex flex-col h-full bg-white shadow-sm hover:shadow-md transition-shadow">
      <div className="mb-4">
        <h3 className="font-bold text-lg text-gray-900">{title}</h3>
        {subtitle && <p className="text-sm text-gray-500">{subtitle}</p>}
      </div>

      {status && (
        <div className={`mb-4 p-3 rounded-lg text-sm flex items-start ${status.type === 'success' ? 'bg-green-50 text-green-700 border border-green-200' : 'bg-red-50 text-red-700 border border-red-200'}`}>
          {status.type === 'success' ? <CheckCircle size={16} className="mr-2 mt-0.5 flex-shrink-0" /> : <AlertCircle size={16} className="mr-2 mt-0.5 flex-shrink-0" />}
          <span className="break-words">{status.msg}</span>
        </div>
      )}

      <div className="relative aspect-video bg-gray-100 rounded-lg overflow-hidden mb-4 border border-gray-200 group">
        {previewUrl ? (
          <img src={previewUrl} alt={title} className="w-full h-full object-cover" />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center text-gray-400">
            <ImageIcon size={48} className="mb-2 opacity-50" />
            <span className="text-sm font-medium">No Image Uploaded</span>
          </div>
        )}
        
        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-sm">
          <button 
            onClick={() => fileInputRef.current?.click()}
            className="bg-white text-gray-900 px-5 py-2.5 rounded-lg font-bold text-sm hover:bg-gray-100 transition-colors flex items-center shadow-lg"
          >
            <Upload size={18} className="mr-2" /> {previewUrl ? 'Replace Image' : 'Upload Image'}
          </button>
        </div>
        <input 
          type="file" 
          ref={fileInputRef}
          onChange={handleFileChange}
          accept="image/jpeg, image/png, image/webp"
          className="hidden"
        />
      </div>

      {extraFields && (
        <div className="space-y-4 mb-6 flex-grow">
          {extraFields.map(field => (
            <div key={field.name}>
              <label className="block text-xs font-bold text-gray-700 mb-1">{field.label}</label>
              {field.type === 'textarea' ? (
                <textarea 
                  name={field.name}
                  value={formData[field.name] || ''}
                  onChange={handleFieldChange}
                  className="admin-input text-sm h-24 resize-none"
                  placeholder={field.placeholder}
                />
              ) : (
                <input 
                  type="text"
                  name={field.name}
                  value={formData[field.name] || ''}
                  onChange={handleFieldChange}
                  className="admin-input text-sm"
                  placeholder={field.placeholder}
                />
              )}
            </div>
          ))}
        </div>
      )}

      <div className="mt-auto pt-4 border-t border-gray-100 flex justify-between items-center">
        <button 
          onClick={handleDelete}
          disabled={!record || isSaving}
          className="text-red-500 hover:text-red-700 disabled:opacity-30 p-2 rounded-lg hover:bg-red-50 transition-colors"
          title="Delete Record"
        >
          <Trash2 size={18} />
        </button>
        
        {status?.type === 'error' ? (
          <button 
            onClick={handleSave}
            disabled={isSaving}
            className="admin-btn-primary py-2 px-5 text-sm !bg-amber-600 hover:!bg-amber-700 flex items-center shadow-md"
          >
            {isSaving ? <Loader2 size={16} className="animate-spin" /> : <><RefreshCw size={16} className="mr-2" /> Retry Save</>}
          </button>
        ) : (
          <button 
            onClick={handleSave}
            disabled={isSaving || (!file && !record && Object.keys(formData).length === 0)}
            className="admin-btn-primary py-2 px-5 text-sm flex items-center shadow-md"
          >
            {isSaving ? <Loader2 size={16} className="animate-spin mr-2" /> : null}
            {isSaving ? 'Saving...' : 'Save Changes'}
          </button>
        )}
      </div>
    </div>
  );
};

export default ImageUploadCard;
import React, { useState, useEffect } from 'react';
import pb from '@/lib/pocketbaseClient.js';
import { Button } from '@/components/ui/button.jsx';
import { Plus, Edit2, Trash2, Loader2, Image as ImageIcon } from 'lucide-react';
import { toast } from 'sonner';

export default function ExpertiseManagement() {
  const [expertise, setExpertise] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    iconFile: null
  });

  useEffect(() => {
    fetchExpertise();
  }, []);

  const fetchExpertise = async () => {
    try {
      const records = await pb.collection('expertise').getFullList({
        sort: '-created',
        $autoCancel: false
      });
      setExpertise(records);
    } catch (error) {
      console.error('Error fetching expertise:', error);
      toast.error('Failed to load expertise items');
    } finally {
      setIsLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({ title: '', description: '', iconFile: null });
    setEditingId(null);
    setIsFormOpen(false);
    // Reset file input if it exists
    const fileInput = document.getElementById('iconFile');
    if (fileInput) fileInput.value = '';
  };

  const handleEdit = (item) => {
    setFormData({
      title: item.title,
      description: item.description || '',
      iconFile: null
    });
    setEditingId(item.id);
    setIsFormOpen(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this expertise item?')) return;
    try {
      await pb.collection('expertise').delete(id, { $autoCancel: false });
      toast.success('Expertise item deleted successfully');
      fetchExpertise();
    } catch (error) {
      console.error('Error deleting expertise:', error);
      toast.error('Failed to delete expertise item');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title) {
      toast.error('Title is required');
      return;
    }

    setIsSubmitting(true);
    const data = new FormData();
    data.append('title', formData.title);
    data.append('description', formData.description);
    
    if (formData.iconFile) {
      data.append('icon', formData.iconFile);
    }

    try {
      if (editingId) {
        await pb.collection('expertise').update(editingId, data, { $autoCancel: false });
        toast.success('Expertise item updated successfully');
      } else {
        await pb.collection('expertise').create(data, { $autoCancel: false });
        toast.success('Expertise item created successfully');
      }
      resetForm();
      fetchExpertise();
    } catch (error) {
      console.error('Error saving expertise:', error);
      toast.error(editingId ? 'Failed to update expertise' : 'Failed to create expertise');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-foreground">Expertise Management</h2>
        <Button onClick={() => setIsFormOpen(true)} className="gap-2" disabled={isFormOpen}>
          <Plus size={16} /> Add Expertise
        </Button>
      </div>

      {isFormOpen && (
        <div className="bg-card border border-border p-6 rounded-xl shadow-sm">
          <h3 className="text-xl font-semibold mb-4 text-card-foreground">
            {editingId ? 'Edit Expertise' : 'Create New Expertise'}
          </h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1 text-foreground">Title *</label>
              <input
                type="text"
                className="admin-input"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                required
                placeholder="e.g. Master Paving"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1 text-foreground">Description</label>
              <textarea
                className="admin-input min-h-[100px]"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Describe this area of expertise..."
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1 text-foreground">Icon (SVG or Image)</label>
              <input
                id="iconFile"
                type="file"
                accept="image/*,.svg"
                className="admin-input"
                onChange={(e) => setFormData({ ...formData, iconFile: e.target.files[0] })}
              />
              <p className="text-xs text-muted-foreground mt-1">Recommended format: SVG or PNG with transparent background</p>
            </div>
            
            <div className="flex justify-end gap-3 pt-4">
              <Button type="button" variant="outline" onClick={resetForm} disabled={isSubmitting}>
                Cancel
              </Button>
              <Button type="submit" disabled={isSubmitting} className="gap-2">
                {isSubmitting ? <Loader2 className="animate-spin w-4 h-4" /> : null}
                {editingId ? 'Update' : 'Create'}
              </Button>
            </div>
          </form>
        </div>
      )}

      {isLoading ? (
        <div className="flex justify-center p-12">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
        </div>
      ) : expertise.length === 0 ? (
        <div className="empty-state-dashed" onClick={() => setIsFormOpen(true)}>
          <ImageIcon className="w-12 h-12 text-muted-foreground mb-4" />
          <p className="text-lg font-medium text-foreground">No expertise items found</p>
          <p className="text-sm text-muted-foreground">Click here to add your first item.</p>
        </div>
      ) : (
        <div className="bg-card rounded-xl border border-border overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-card-foreground">
              <thead className="bg-muted/50 border-b border-border">
                <tr>
                  <th className="px-6 py-4 font-semibold">Icon</th>
                  <th className="px-6 py-4 font-semibold">Title</th>
                  <th className="px-6 py-4 font-semibold hidden md:table-cell">Description</th>
                  <th className="px-6 py-4 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {expertise.map((item) => (
                  <tr key={item.id} className="hover:bg-muted/30 transition-colors">
                    <td className="px-6 py-4">
                      {item.icon ? (
                        <img 
                          src={pb.files.getUrl(item, item.icon)} 
                          alt="icon" 
                          className="w-10 h-10 object-contain rounded bg-muted/50 p-1"
                        />
                      ) : (
                        <div className="w-10 h-10 bg-muted rounded flex items-center justify-center">
                          <ImageIcon size={16} className="text-muted-foreground" />
                        </div>
                      )}
                    </td>
                    <td className="px-6 py-4 font-medium">{item.title}</td>
                    <td className="px-6 py-4 hidden md:table-cell text-muted-foreground max-w-xs truncate">
                      {item.description}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end gap-2">
                        <Button variant="outline" size="sm" onClick={() => handleEdit(item)}>
                          <Edit2 size={14} className="mr-1" /> Edit
                        </Button>
                        <Button variant="destructive" size="sm" onClick={() => handleDelete(item.id)}>
                          <Trash2 size={14} className="mr-1" /> Delete
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
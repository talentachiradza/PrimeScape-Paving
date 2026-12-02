import React, { useState, useEffect } from 'react';
import pb from '@/lib/pocketbaseClient.js';
import { Button } from '@/components/ui/button.jsx';
import { Plus, Edit2, Trash2, Loader2, Image as ImageIcon } from 'lucide-react';
import { toast } from 'sonner';

export default function RecentProjectsManagement() {
  const [projects, setProjects] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    date: '',
    imageFile: null
  });

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      const records = await pb.collection('recentProjects').getFullList({
        sort: '-date,-created',
        $autoCancel: false
      });
      setProjects(records);
    } catch (error) {
      console.error('Error fetching recent projects:', error);
      toast.error('Failed to load recent projects');
    } finally {
      setIsLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({ title: '', description: '', date: '', imageFile: null });
    setEditingId(null);
    setIsFormOpen(false);
    const fileInput = document.getElementById('projectImage');
    if (fileInput) fileInput.value = '';
  };

  const handleEdit = (item) => {
    setFormData({
      title: item.title,
      description: item.description || '',
      date: item.date ? item.date.split(' ')[0] : '', // Extract YYYY-MM-DD
      imageFile: null
    });
    setEditingId(item.id);
    setIsFormOpen(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this recent project?')) return;
    try {
      await pb.collection('recentProjects').delete(id, { $autoCancel: false });
      toast.success('Recent project deleted successfully');
      fetchProjects();
    } catch (error) {
      console.error('Error deleting project:', error);
      toast.error('Failed to delete recent project');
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
    
    if (formData.date) {
      // PocketBase requires a valid datetime string. 
      // Ensure we append UTC time if user only provides YYYY-MM-DD
      data.append('date', `${formData.date} 00:00:00.000Z`);
    }

    if (formData.imageFile) {
      data.append('image', formData.imageFile);
    }

    try {
      if (editingId) {
        await pb.collection('recentProjects').update(editingId, data, { $autoCancel: false });
        toast.success('Project updated successfully');
      } else {
        await pb.collection('recentProjects').create(data, { $autoCancel: false });
        toast.success('Project created successfully');
      }
      resetForm();
      fetchProjects();
    } catch (error) {
      console.error('Error saving project:', error);
      toast.error(editingId ? 'Failed to update project' : 'Failed to create project');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-foreground">Recent Projects Management</h2>
        <Button onClick={() => setIsFormOpen(true)} className="gap-2" disabled={isFormOpen}>
          <Plus size={16} /> Add Project
        </Button>
      </div>

      {isFormOpen && (
        <div className="bg-card border border-border p-6 rounded-xl shadow-sm">
          <h3 className="text-xl font-semibold mb-4 text-card-foreground">
            {editingId ? 'Edit Recent Project' : 'Add New Recent Project'}
          </h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1 text-foreground">Title *</label>
                <input
                  type="text"
                  className="admin-input"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  required
                  placeholder="e.g. Modern Driveway Installation"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1 text-foreground">Completion Date</label>
                <input
                  type="date"
                  className="admin-input"
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-1 text-foreground">Description</label>
              <textarea
                className="admin-input min-h-[100px]"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Briefly describe the project..."
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-1 text-foreground">Project Image</label>
              <input
                id="projectImage"
                type="file"
                accept="image/*"
                className="admin-input"
                onChange={(e) => setFormData({ ...formData, imageFile: e.target.files[0] })}
              />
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
      ) : projects.length === 0 ? (
        <div className="empty-state-dashed" onClick={() => setIsFormOpen(true)}>
          <ImageIcon className="w-12 h-12 text-muted-foreground mb-4" />
          <p className="text-lg font-medium text-foreground">No recent projects found</p>
          <p className="text-sm text-muted-foreground">Click here to add your first project.</p>
        </div>
      ) : (
        <div className="bg-card rounded-xl border border-border overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-card-foreground">
              <thead className="bg-muted/50 border-b border-border">
                <tr>
                  <th className="px-6 py-4 font-semibold">Image</th>
                  <th className="px-6 py-4 font-semibold">Title</th>
                  <th className="px-6 py-4 font-semibold hidden md:table-cell">Date</th>
                  <th className="px-6 py-4 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {projects.map((item) => (
                  <tr key={item.id} className="hover:bg-muted/30 transition-colors">
                    <td className="px-6 py-4">
                      {item.image ? (
                        <img 
                          src={pb.files.getUrl(item, item.image)} 
                          alt="preview" 
                          className="w-16 h-12 object-cover rounded shadow-sm"
                        />
                      ) : (
                        <div className="w-16 h-12 bg-muted rounded flex items-center justify-center">
                          <ImageIcon size={16} className="text-muted-foreground" />
                        </div>
                      )}
                    </td>
                    <td className="px-6 py-4 font-medium">{item.title}</td>
                    <td className="px-6 py-4 hidden md:table-cell text-muted-foreground">
                      {item.date ? new Date(item.date).toLocaleDateString() : 'N/A'}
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
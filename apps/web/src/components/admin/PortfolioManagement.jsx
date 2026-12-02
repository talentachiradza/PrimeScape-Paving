import React, { useState, useEffect } from 'react';
import pb from '@/lib/pocketbaseClient.js';
import { Button } from '@/components/ui/button.jsx';
import { Input } from '@/components/ui/input.jsx';
import { Textarea } from '@/components/ui/textarea.jsx';
import { Label } from '@/components/ui/label.jsx';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog.jsx';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table.jsx';
import { Plus, Edit2, Trash2, Loader2, Briefcase } from 'lucide-react';
import { toast } from 'sonner';
import ImageUploadField from './ImageUploadField.jsx';

export default function PortfolioManagement() {
  const [items, setItems] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editId, setEditId] = useState(null);
  const [formData, setFormData] = useState({ projectTitle: '', description: '', location: '', completionDate: '' });
  const [imageFile, setImageFile] = useState(null);
  const [existingImageUrl, setExistingImageUrl] = useState(null);

  const fetchItems = async () => {
    try {
      const records = await pb.collection('portfolios').getFullList({ sort: '-created', $autoCancel: false });
      setItems(records);
    } catch (err) {
      toast.error('Failed to load portfolios');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => { fetchItems(); }, []);

  const handleOpenModal = (item = null) => {
    if (item) {
      setEditId(item.id);
      setFormData({
        projectTitle: item.projectTitle || '',
        description: item.description || '',
        location: item.location || '',
        completionDate: item.completionDate ? item.completionDate.split(' ')[0] : ''
      });
      setExistingImageUrl(item.image ? pb.files.getUrl(item, item.image) : null);
    } else {
      setEditId(null);
      setFormData({ projectTitle: '', description: '', location: '', completionDate: '' });
      setExistingImageUrl(null);
    }
    setImageFile(null);
    setIsModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.projectTitle) return toast.error('Project Title is required');
    
    setIsSaving(true);
    const data = new FormData();
    data.append('projectTitle', formData.projectTitle);
    data.append('description', formData.description);
    data.append('location', formData.location);
    if (formData.completionDate) data.append('completionDate', new Date(formData.completionDate).toISOString());
    if (imageFile) data.append('image', imageFile);

    try {
      if (editId) {
        await pb.collection('portfolios').update(editId, data, { $autoCancel: false });
        toast.success('Portfolio updated successfully');
      } else {
        await pb.collection('portfolios').create(data, { $autoCancel: false });
        toast.success('Portfolio created successfully');
      }
      setIsModalOpen(false);
      fetchItems();
    } catch (err) {
      toast.error('Operation failed: ' + err.message);
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this project?')) return;
    try {
      await pb.collection('portfolios').delete(id, { $autoCancel: false });
      toast.success('Deleted successfully');
      fetchItems();
    } catch (err) {
      toast.error('Delete failed');
    }
  };

  if (isLoading) return <div className="p-8 flex justify-center"><Loader2 className="animate-spin text-primary w-8 h-8" /></div>;

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-bold">Portfolios</h2>
        <Button onClick={() => handleOpenModal()}><Plus className="w-4 h-4 mr-2"/> Add Project</Button>
      </div>

      <div className="border rounded-md overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Image</TableHead>
              <TableHead>Project Title</TableHead>
              <TableHead>Location</TableHead>
              <TableHead>Completed</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {items.length === 0 ? (
              <TableRow><TableCell colSpan={5} className="text-center text-muted-foreground">No portfolios found.</TableCell></TableRow>
            ) : items.map(item => (
              <TableRow key={item.id}>
                <TableCell>
                  {item.image ? (
                    <img src={pb.files.getUrl(item, item.image)} alt={item.projectTitle} className="w-12 h-12 rounded object-cover" />
                  ) : <div className="w-12 h-12 bg-muted rounded flex items-center justify-center"><Briefcase className="w-4 h-4 text-muted-foreground"/></div>}
                </TableCell>
                <TableCell className="font-medium">{item.projectTitle}</TableCell>
                <TableCell>{item.location || '-'}</TableCell>
                <TableCell>{item.completionDate ? new Date(item.completionDate).toLocaleDateString() : '-'}</TableCell>
                <TableCell className="text-right space-x-2">
                  <Button variant="outline" size="sm" onClick={() => handleOpenModal(item)}><Edit2 className="w-4 h-4" /></Button>
                  <Button variant="destructive" size="sm" onClick={() => handleDelete(item.id)}><Trash2 className="w-4 h-4" /></Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editId ? 'Edit Project' : 'Add Project'}</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label>Project Title</Label>
              <Input required value={formData.projectTitle} onChange={e => setFormData({...formData, projectTitle: e.target.value})} placeholder="e.g. Borrowdale Driveway" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Location</Label>
                <Input value={formData.location} onChange={e => setFormData({...formData, location: e.target.value})} placeholder="e.g. Harare North" />
              </div>
              <div>
                <Label>Completion Date</Label>
                <Input type="date" value={formData.completionDate} onChange={e => setFormData({...formData, completionDate: e.target.value})} />
              </div>
            </div>
            <div>
              <Label>Description</Label>
              <Textarea rows={4} value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} placeholder="Project details..." />
            </div>
            <ImageUploadField existingImageUrl={existingImageUrl} onImageChange={setImageFile} />
            <DialogFooter className="mt-4">
              <Button type="button" variant="outline" onClick={() => setIsModalOpen(false)}>Cancel</Button>
              <Button type="submit" disabled={isSaving}>
                {isSaving ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : null} Save
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
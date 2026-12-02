import React, { useState, useEffect } from 'react';
import pb from '@/lib/pocketbaseClient.js';
import { Button } from '@/components/ui/button.jsx';
import { Input } from '@/components/ui/input.jsx';
import { Textarea } from '@/components/ui/textarea.jsx';
import { Label } from '@/components/ui/label.jsx';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog.jsx';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table.jsx';
import { Plus, Edit2, Trash2, Loader2, Settings } from 'lucide-react';
import { toast } from 'sonner';
import ImageUploadField from './ImageUploadField.jsx';

export default function ServicesManagement() {
  const [items, setItems] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editId, setEditId] = useState(null);
  const [formData, setFormData] = useState({ serviceName: '', description: '', pricing: '', duration: '' });
  const [imageFile, setImageFile] = useState(null);
  const [existingImageUrl, setExistingImageUrl] = useState(null);

  const fetchItems = async () => {
    try {
      const records = await pb.collection('services').getFullList({ sort: '-created', $autoCancel: false });
      setItems(records);
    } catch (err) {
      toast.error('Failed to load services');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => { fetchItems(); }, []);

  const handleOpenModal = (item = null) => {
    if (item) {
      setEditId(item.id);
      setFormData({
        serviceName: item.serviceName || '',
        description: item.description || '',
        pricing: item.pricing || '',
        duration: item.duration || ''
      });
      setExistingImageUrl(item.image ? pb.files.getUrl(item, item.image) : null);
    } else {
      setEditId(null);
      setFormData({ serviceName: '', description: '', pricing: '', duration: '' });
      setExistingImageUrl(null);
    }
    setImageFile(null);
    setIsModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.serviceName) return toast.error('Service Name is required');
    
    setIsSaving(true);
    const data = new FormData();
    data.append('serviceName', formData.serviceName);
    data.append('description', formData.description);
    data.append('duration', formData.duration);
    if (formData.pricing) data.append('pricing', parseFloat(formData.pricing));
    if (imageFile) data.append('image', imageFile);

    try {
      if (editId) {
        await pb.collection('services').update(editId, data, { $autoCancel: false });
        toast.success('Service updated successfully');
      } else {
        await pb.collection('services').create(data, { $autoCancel: false });
        toast.success('Service created successfully');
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
    if (!window.confirm('Delete this service?')) return;
    try {
      await pb.collection('services').delete(id, { $autoCancel: false });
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
        <h2 className="text-xl font-bold">Services</h2>
        <Button onClick={() => handleOpenModal()}><Plus className="w-4 h-4 mr-2"/> Add Service</Button>
      </div>

      <div className="border rounded-md overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Image</TableHead>
              <TableHead>Service Name</TableHead>
              <TableHead>Pricing</TableHead>
              <TableHead>Duration</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {items.length === 0 ? (
              <TableRow><TableCell colSpan={5} className="text-center text-muted-foreground">No services found.</TableCell></TableRow>
            ) : items.map(item => (
              <TableRow key={item.id}>
                <TableCell>
                  {item.image ? (
                    <img src={pb.files.getUrl(item, item.image)} alt={item.serviceName} className="w-12 h-12 rounded object-cover" />
                  ) : <div className="w-12 h-12 bg-muted rounded flex items-center justify-center"><Settings className="w-4 h-4 text-muted-foreground"/></div>}
                </TableCell>
                <TableCell className="font-medium">{item.serviceName}</TableCell>
                <TableCell>{item.pricing ? `$${item.pricing}` : '-'}</TableCell>
                <TableCell>{item.duration || '-'}</TableCell>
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
            <DialogTitle>{editId ? 'Edit Service' : 'Add Service'}</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label>Service Name</Label>
              <Input required value={formData.serviceName} onChange={e => setFormData({...formData, serviceName: e.target.value})} placeholder="e.g. Driveway Paving" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Starting Price ($)</Label>
                <Input type="number" step="0.01" value={formData.pricing} onChange={e => setFormData({...formData, pricing: e.target.value})} placeholder="0.00" />
              </div>
              <div>
                <Label>Duration</Label>
                <Input value={formData.duration} onChange={e => setFormData({...formData, duration: e.target.value})} placeholder="e.g. 2-3 Days" />
              </div>
            </div>
            <div>
              <Label>Description</Label>
              <Textarea rows={4} value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} placeholder="Service description..." />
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
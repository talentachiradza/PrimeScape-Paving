import React, { useState, useEffect } from 'react';
import pb from '@/lib/pocketbaseClient.js';
import { Button } from '@/components/ui/button.jsx';
import { Input } from '@/components/ui/input.jsx';
import { Textarea } from '@/components/ui/textarea.jsx';
import { Label } from '@/components/ui/label.jsx';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog.jsx';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table.jsx';
import { Plus, Edit2, Trash2, Loader2, Image as ImageIcon } from 'lucide-react';
import { toast } from 'sonner';
import ImageUploadField from './ImageUploadField.jsx';
import BulkGalleryUpload from './BulkGalleryUpload.jsx';

export default function GalleryManagement() {
  const [items, setItems] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editId, setEditId] = useState(null);
  const [formData, setFormData] = useState({ title: '', description: '', order: 0 });
  const [imageFile, setImageFile] = useState(null);
  const [existingImageUrl, setExistingImageUrl] = useState(null);

  const fetchItems = async () => {
    try {
      const records = await pb.collection('gallery').getFullList({ sort: 'order,-created', $autoCancel: false });
      setItems(records);
    } catch (err) {
      toast.error('Failed to load gallery');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => { fetchItems(); }, []);

  const handleOpenModal = (item = null) => {
    if (item) {
      setEditId(item.id);
      setFormData({
        title: item.title || '',
        description: item.description || '',
        order: item.order || 0
      });
      setExistingImageUrl(item.image ? pb.files.getUrl(item, item.image) : null);
    } else {
      setEditId(null);
      setFormData({ title: '', description: '', order: 0 });
      setExistingImageUrl(null);
    }
    setImageFile(null);
    setIsModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!editId && !imageFile) return toast.error('Image file is required for new entries');
    
    setIsSaving(true);
    const data = new FormData();
    data.append('title', formData.title);
    data.append('description', formData.description);
    data.append('order', formData.order);
    if (imageFile) data.append('image', imageFile);

    try {
      if (editId) {
        await pb.collection('gallery').update(editId, data, { $autoCancel: false });
        toast.success('Gallery item updated');
      } else {
        await pb.collection('gallery').create(data, { $autoCancel: false });
        toast.success('Gallery item created');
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
    if (!window.confirm('Delete this gallery image?')) return;
    try {
      await pb.collection('gallery').delete(id, { $autoCancel: false });
      toast.success('Deleted successfully');
      fetchItems();
    } catch (err) {
      toast.error('Delete failed');
    }
  };

  if (isLoading) return <div className="p-8 flex justify-center"><Loader2 className="animate-spin text-primary w-8 h-8" /></div>;

  return (
    <div className="space-y-6">
      
      {/* New Bulk Upload Section */}
      <BulkGalleryUpload onUploadComplete={fetchItems} />

      <div className="flex justify-between items-center">
        <h2 className="text-xl font-bold">Manage Existing Images</h2>
        <Button onClick={() => handleOpenModal()} variant="outline"><Plus className="w-4 h-4 mr-2"/> Add Single Image</Button>
      </div>

      <div className="border rounded-md overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Image</TableHead>
              <TableHead>Title</TableHead>
              <TableHead>Order</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {items.length === 0 ? (
              <TableRow><TableCell colSpan={4} className="text-center text-muted-foreground">No gallery images found.</TableCell></TableRow>
            ) : items.map(item => (
              <TableRow key={item.id}>
                <TableCell>
                  {item.image ? (
                    <img src={pb.files.getUrl(item, item.image)} alt={item.title} className="w-12 h-12 rounded object-cover" />
                  ) : <div className="w-12 h-12 bg-muted rounded flex items-center justify-center"><ImageIcon className="w-4 h-4 text-muted-foreground"/></div>}
                </TableCell>
                <TableCell className="font-medium">{item.title || 'Untitled'}</TableCell>
                <TableCell>{item.order}</TableCell>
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
            <DialogTitle>{editId ? 'Edit Image' : 'Add Single Image'}</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4">
            <ImageUploadField existingImageUrl={existingImageUrl} onImageChange={setImageFile} />
            <div>
              <Label>Title</Label>
              <Input value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} placeholder="Image title (optional)" />
            </div>
            <div>
              <Label>Description</Label>
              <Textarea rows={3} value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} placeholder="Image description..." />
            </div>
            <div>
              <Label>Display Order</Label>
              <Input type="number" value={formData.order} onChange={e => setFormData({...formData, order: parseInt(e.target.value) || 0})} />
            </div>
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
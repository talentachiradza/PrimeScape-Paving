import React, { useState, useEffect } from 'react';
import pb from '@/lib/pocketbaseClient.js';
import { Button } from '@/components/ui/button.jsx';
import { Input } from '@/components/ui/input.jsx';
import { Textarea } from '@/components/ui/textarea.jsx';
import { Label } from '@/components/ui/label.jsx';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select.jsx';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog.jsx';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table.jsx';
import { Plus, Edit2, Trash2, Loader2, Calendar } from 'lucide-react';
import { toast } from 'sonner';
import ImageUploadField from './ImageUploadField.jsx';

export default function NewsManagement() {
  const [items, setItems] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editId, setEditId] = useState(null);
  const [formData, setFormData] = useState({ title: '', description: '', date: '', author: '', category: '' });
  const [imageFile, setImageFile] = useState(null);
  const [existingImageUrl, setExistingImageUrl] = useState(null);

  const fetchItems = async () => {
    try {
      const records = await pb.collection('news').getFullList({ sort: '-created', $autoCancel: false });
      setItems(records);
    } catch (err) {
      toast.error('Failed to load news');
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
        date: item.date ? item.date.split(' ')[0] : '',
        author: item.author || '',
        category: item.category || ''
      });
      setExistingImageUrl(item.image ? pb.files.getUrl(item, item.image) : null);
    } else {
      setEditId(null);
      setFormData({ title: '', description: '', date: '', author: '', category: '' });
      setExistingImageUrl(null);
    }
    setImageFile(null);
    setIsModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title) return toast.error('Title is required');
    
    setIsSaving(true);
    const data = new FormData();
    data.append('title', formData.title);
    data.append('description', formData.description);
    data.append('author', formData.author);
    data.append('category', formData.category);
    if (formData.date) data.append('date', new Date(formData.date).toISOString());
    if (imageFile) data.append('image', imageFile);

    try {
      if (editId) {
        await pb.collection('news').update(editId, data, { $autoCancel: false });
        toast.success('News updated successfully');
      } else {
        await pb.collection('news').create(data, { $autoCancel: false });
        toast.success('News created successfully');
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
    if (!window.confirm('Delete this news item?')) return;
    try {
      await pb.collection('news').delete(id, { $autoCancel: false });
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
        <h2 className="text-xl font-bold">News & Updates</h2>
        <Button onClick={() => handleOpenModal()}><Plus className="w-4 h-4 mr-2"/> Add News</Button>
      </div>

      <div className="border rounded-md overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Image</TableHead>
              <TableHead>Title</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Author</TableHead>
              <TableHead>Date</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {items.length === 0 ? (
              <TableRow><TableCell colSpan={6} className="text-center text-muted-foreground">No news items found.</TableCell></TableRow>
            ) : items.map(item => (
              <TableRow key={item.id}>
                <TableCell>
                  {item.image ? (
                    <img src={pb.files.getUrl(item, item.image)} alt={item.title} className="w-12 h-12 rounded object-cover" />
                  ) : <div className="w-12 h-12 bg-muted rounded flex items-center justify-center"><Calendar className="w-4 h-4 text-muted-foreground"/></div>}
                </TableCell>
                <TableCell className="font-medium">{item.title}</TableCell>
                <TableCell>{item.category || '-'}</TableCell>
                <TableCell>{item.author || '-'}</TableCell>
                <TableCell>{item.date ? new Date(item.date).toLocaleDateString() : 'N/A'}</TableCell>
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
            <DialogTitle>{editId ? 'Edit News' : 'Add News'}</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label>Title</Label>
              <Input required value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} placeholder="News title" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Date</Label>
                <Input type="date" value={formData.date} onChange={e => setFormData({...formData, date: e.target.value})} />
              </div>
              <div>
                <Label>Category</Label>
                <Select value={formData.category} onValueChange={(val) => setFormData({...formData, category: val})}>
                  <SelectTrigger className="w-full text-foreground bg-background">
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Updates">Updates</SelectItem>
                    <SelectItem value="Tips">Tips</SelectItem>
                    <SelectItem value="Events">Events</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div>
              <Label>Author</Label>
              <Input value={formData.author} onChange={e => setFormData({...formData, author: e.target.value})} placeholder="Author name" />
            </div>
            <div>
              <Label>Description</Label>
              <Textarea rows={4} value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} placeholder="News content..." />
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
import React, { useState, useEffect } from 'react';
import pb from '@/lib/pocketbaseClient.js';
import { Button } from '@/components/ui/button.jsx';
import { Input } from '@/components/ui/input.jsx';
import { Textarea } from '@/components/ui/textarea.jsx';
import { Label } from '@/components/ui/label.jsx';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select.jsx';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog.jsx';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table.jsx';
import { Plus, Edit2, Trash2, Loader2, Package } from 'lucide-react';
import { toast } from 'sonner';
import ImageUploadField from './ImageUploadField.jsx';

export default function ProductsManagement() {
  const [items, setItems] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editId, setEditId] = useState(null);
  const [formData, setFormData] = useState({ productName: '', description: '', price: '', category: '', stockQuantity: '' });
  const [imageFile, setImageFile] = useState(null);
  const [existingImageUrl, setExistingImageUrl] = useState(null);

  const fetchItems = async () => {
    try {
      const records = await pb.collection('products').getFullList({ sort: '-created', $autoCancel: false });
      setItems(records);
    } catch (err) {
      toast.error('Failed to load products');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => { fetchItems(); }, []);

  const handleOpenModal = (item = null) => {
    if (item) {
      setEditId(item.id);
      setFormData({
        productName: item.productName || '',
        description: item.description || '',
        price: item.price || '',
        category: item.category || '',
        stockQuantity: item.stockQuantity !== null ? item.stockQuantity : ''
      });
      setExistingImageUrl(item.image ? pb.files.getUrl(item, item.image) : null);
    } else {
      setEditId(null);
      setFormData({ productName: '', description: '', price: '', category: '', stockQuantity: '' });
      setExistingImageUrl(null);
    }
    setImageFile(null);
    setIsModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.productName) return toast.error('Product Name is required');
    
    setIsSaving(true);
    const data = new FormData();
    data.append('productName', formData.productName);
    data.append('description', formData.description);
    data.append('category', formData.category);
    if (formData.price) data.append('price', parseFloat(formData.price));
    if (formData.stockQuantity !== '') data.append('stockQuantity', parseInt(formData.stockQuantity));
    if (imageFile) data.append('image', imageFile);

    try {
      if (editId) {
        await pb.collection('products').update(editId, data, { $autoCancel: false });
        toast.success('Product updated successfully');
      } else {
        await pb.collection('products').create(data, { $autoCancel: false });
        toast.success('Product created successfully');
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
    if (!window.confirm('Delete this product?')) return;
    try {
      await pb.collection('products').delete(id, { $autoCancel: false });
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
        <h2 className="text-xl font-bold">Products</h2>
        <Button onClick={() => handleOpenModal()}><Plus className="w-4 h-4 mr-2"/> Add Product</Button>
      </div>

      <div className="border rounded-md overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Image</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Price</TableHead>
              <TableHead>Stock</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {items.length === 0 ? (
              <TableRow><TableCell colSpan={6} className="text-center text-muted-foreground">No products found.</TableCell></TableRow>
            ) : items.map(item => (
              <TableRow key={item.id}>
                <TableCell>
                  {item.image ? (
                    <img src={pb.files.getUrl(item, item.image)} alt={item.productName} className="w-12 h-12 rounded object-cover" />
                  ) : <div className="w-12 h-12 bg-muted rounded flex items-center justify-center"><Package className="w-4 h-4 text-muted-foreground"/></div>}
                </TableCell>
                <TableCell className="font-medium">{item.productName}</TableCell>
                <TableCell>{item.category || '-'}</TableCell>
                <TableCell>{item.price ? `$${item.price}` : '-'}</TableCell>
                <TableCell>
                  {item.stockQuantity !== null && item.stockQuantity !== undefined 
                    ? <span className={`px-2 py-1 rounded-full text-xs font-medium ${item.stockQuantity > 10 ? 'bg-green-100 text-green-700' : item.stockQuantity > 0 ? 'bg-amber-100 text-amber-700' : 'bg-red-100 text-red-700'}`}>
                        {item.stockQuantity} in stock
                      </span> 
                    : '-'}
                </TableCell>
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
            <DialogTitle>{editId ? 'Edit Product' : 'Add Product'}</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Product Name</Label>
                <Input required value={formData.productName} onChange={e => setFormData({...formData, productName: e.target.value})} placeholder="e.g. Holland Paver" />
              </div>
              <div>
                <Label>Category</Label>
                <Select value={formData.category} onValueChange={(val) => setFormData({...formData, category: val})}>
                  <SelectTrigger className="w-full text-foreground bg-background">
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Materials">Materials</SelectItem>
                    <SelectItem value="Tools">Tools</SelectItem>
                    <SelectItem value="Equipment">Equipment</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Price ($) (Optional)</Label>
                <Input type="number" step="0.01" value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} placeholder="0.00" />
              </div>
              <div>
                <Label>Stock Quantity</Label>
                <Input type="number" value={formData.stockQuantity} onChange={e => setFormData({...formData, stockQuantity: e.target.value})} placeholder="0" />
              </div>
            </div>
            <div>
              <Label>Description</Label>
              <Textarea rows={3} value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} placeholder="Product details..." />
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
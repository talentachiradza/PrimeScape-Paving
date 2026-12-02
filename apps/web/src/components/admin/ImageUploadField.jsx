import React, { useState, useEffect, useRef } from 'react';
import { Upload, X, Image as ImageIcon } from 'lucide-react';
import { Button } from '@/components/ui/button.jsx';
import { Label } from '@/components/ui/label.jsx';

export default function ImageUploadField({ existingImageUrl, onImageChange, label = "Upload Image" }) {
  const [preview, setPreview] = useState(existingImageUrl || null);
  const fileInputRef = useRef(null);

  useEffect(() => {
    if (existingImageUrl) setPreview(existingImageUrl);
  }, [existingImageUrl]);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (!file.type.startsWith('image/')) {
        alert('Please upload an image file');
        return;
      }
      setPreview(URL.createObjectURL(file));
      onImageChange(file);
    }
  };

  const handleClear = () => {
    setPreview(null);
    onImageChange(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="space-y-2">
      <Label>{label}</Label>
      {preview ? (
        <div className="relative rounded-lg overflow-hidden border bg-muted group w-full max-w-sm aspect-video">
          <img src={preview} alt="Preview" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
            <Button type="button" variant="destructive" size="sm" onClick={handleClear}>
              <X className="w-4 h-4 mr-1" /> Remove
            </Button>
          </div>
        </div>
      ) : (
        <div 
          onClick={() => fileInputRef.current?.click()}
          className="border-2 border-dashed rounded-lg p-8 flex flex-col items-center justify-center text-muted-foreground bg-muted/30 hover:bg-muted/50 transition-colors cursor-pointer w-full max-w-sm aspect-video"
        >
          <ImageIcon className="w-8 h-8 mb-2 opacity-50" />
          <p className="text-sm font-medium">Click to upload image</p>
          <p className="text-xs mt-1">JPEG, PNG, WEBP</p>
        </div>
      )}
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept="image/jpeg, image/png, image/webp, image/gif"
        className="hidden"
      />
    </div>
  );
}
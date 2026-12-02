import React, { useState, useRef } from 'react';
import pb from '@/lib/pocketbaseClient.js';
import { Button } from '@/components/ui/button.jsx';
import { UploadCloud, Loader2, Image as ImageIcon } from 'lucide-react';
import { toast } from 'sonner';

export default function BulkGalleryUpload({ onUploadComplete }) {
  const [isUploading, setIsUploading] = useState(false);
  const [progress, setProgress] = useState({ current: 0, total: 0 });
  const fileInputRef = useRef(null);

  const handleFileChange = async (e) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    // Filter only images
    const imageFiles = files.filter(f => f.type.startsWith('image/'));
    if (imageFiles.length === 0) {
      toast.error('Please select valid image files (JPEG, PNG, WEBP).');
      return;
    }

    if (imageFiles.length !== files.length) {
      toast.warning(`Skipped ${files.length - imageFiles.length} non-image files.`);
    }

    setIsUploading(true);
    setProgress({ current: 0, total: imageFiles.length });

    let successCount = 0;
    let failCount = 0;

    for (let i = 0; i < imageFiles.length; i++) {
      const file = imageFiles[i];
      const data = new FormData();
      data.append('image', file);
      // Optional: Add default title or order
      data.append('title', file.name.split('.')[0]); 
      data.append('order', 0);

      try {
        await pb.collection('gallery').create(data, { $autoCancel: false });
        successCount++;
      } catch (err) {
        console.error(`Failed to upload ${file.name}:`, err);
        failCount++;
      }
      
      setProgress({ current: i + 1, total: imageFiles.length });
    }

    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }

    setIsUploading(false);
    setProgress({ current: 0, total: 0 });

    if (failCount > 0) {
      toast.warning(`Bulk upload finished: ${successCount} succeeded, ${failCount} failed.`);
    } else {
      toast.success(`Successfully uploaded ${successCount} images.`);
    }

    if (successCount > 0 && onUploadComplete) {
      onUploadComplete();
    }
  };

  return (
    <div className="bg-card border border-border rounded-xl p-6 shadow-sm mb-8">
      <div className="flex flex-col items-center justify-center text-center">
        <div className="mb-4 p-4 bg-primary/10 text-primary rounded-full">
          <UploadCloud className="w-8 h-8" />
        </div>
        <h3 className="text-lg font-semibold text-foreground mb-1">Bulk Image Upload</h3>
        <p className="text-sm text-muted-foreground mb-6 max-w-md">
          Quickly add multiple images to your gallery. Select several files at once. Supported formats: JPG, PNG, WEBP.
        </p>
        
        {isUploading ? (
          <div className="w-full max-w-sm flex flex-col items-center">
            <Loader2 className="w-8 h-8 text-primary animate-spin mb-3" />
            <div className="text-sm font-medium text-foreground">
              Uploading {progress.current} of {progress.total}...
            </div>
            <div className="w-full bg-muted rounded-full h-2 mt-3 overflow-hidden">
              <div 
                className="bg-primary h-2 rounded-full transition-all duration-300" 
                style={{ width: `${(progress.current / progress.total) * 100}%` }}
              ></div>
            </div>
          </div>
        ) : (
          <div>
            <Button 
              onClick={() => fileInputRef.current?.click()}
              className="px-8"
            >
              <ImageIcon className="w-4 h-4 mr-2" />
              Select Images
            </Button>
            <input
              type="file"
              multiple
              ref={fileInputRef}
              onChange={handleFileChange}
              accept="image/jpeg, image/png, image/webp"
              className="hidden"
            />
          </div>
        )}
      </div>
    </div>
  );
}
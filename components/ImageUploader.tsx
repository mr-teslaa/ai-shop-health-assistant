
import React, { useRef, useState } from 'react';
import { Icon } from './Icon';

interface ImageUploaderProps {
  onImageUpload: (file: File) => void;
  onScan: () => void;
  imageFile: File | null;
}

const ImageUploader: React.FC<ImageUploaderProps> = ({ onImageUpload, onScan, imageFile }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      onImageUpload(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewUrl(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="flex flex-col items-center justify-center space-y-6">
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        className="hidden"
        accept="image/*"
      />
      <div
        onClick={handleUploadClick}
        className="w-full h-64 border-2 border-dashed border-slate-300 rounded-lg flex flex-col items-center justify-center cursor-pointer hover:border-brand-blue hover:bg-slate-50 transition-colors"
      >
        {previewUrl && imageFile ? (
          <img src={previewUrl} alt="Preview" className="max-h-full max-w-full object-contain rounded-md" />
        ) : (
          <div className="text-center text-brand-text-secondary">
            <Icon name="upload" className="w-12 h-12 mx-auto text-slate-400 mb-2" />
            <p className="font-semibold">Click to upload an image</p>
            <p className="text-sm">PNG, JPG, or WEBP</p>
          </div>
        )}
      </div>
      <button
        onClick={onScan}
        disabled={!imageFile}
        className="w-full sm:w-auto flex items-center justify-center gap-2 bg-brand-green text-white font-bold py-3 px-8 rounded-lg text-lg shadow-md hover:bg-green-600 disabled:bg-slate-400 disabled:cursor-not-allowed disabled:shadow-none transition-all duration-300 transform hover:scale-105"
      >
        <Icon name="scan" className="w-6 h-6" />
        Analyze Ingredients
      </button>
    </div>
  );
};

export default ImageUploader;

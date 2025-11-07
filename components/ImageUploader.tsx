
import React, { useRef } from 'react';
import { UploadIcon, CloseIcon } from './icons';

interface ImageUploaderProps {
  title: string;
  onImageUpload: (file: File) => void;
  imagePreviewUrl: string | null | undefined;
  onClear: () => void;
  icon: React.ReactNode;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({
  title,
  onImageUpload,
  imagePreviewUrl,
  onClear,
  icon,
}) => {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      onImageUpload(file);
    }
  };

  const handleDrop = (event: React.DragEvent<HTMLLabelElement>) => {
    event.preventDefault();
    event.stopPropagation();
    const file = event.dataTransfer.files?.[0];
    if (file) {
      onImageUpload(file);
    }
  };
  
  const handleDragOver = (event: React.DragEvent<HTMLLabelElement>) => {
    event.preventDefault();
    event.stopPropagation();
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-200 flex flex-col items-center">
      <div className="flex items-center gap-3 mb-4">
        {icon}
        <h3 className="text-xl font-bold text-gray-800">{title}</h3>
      </div>
      <div className="w-full h-64">
        {!imagePreviewUrl ? (
          <label
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            className="w-full h-full border-2 border-dashed border-gray-300 rounded-lg flex flex-col items-center justify-center cursor-pointer hover:border-indigo-500 hover:bg-indigo-50 transition-colors"
          >
            <UploadIcon />
            <p className="mt-2 text-gray-600">اسحب وأفلت الصورة هنا</p>
            <p className="text-sm text-gray-500">أو</p>
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className="mt-2 font-semibold text-indigo-600 hover:text-indigo-800"
            >
              اختر ملفًا
            </button>
            <input
              type="file"
              ref={inputRef}
              onChange={handleFileChange}
              className="hidden"
              accept="image/png, image/jpeg, image/webp"
            />
          </label>
        ) : (
          <div className="relative w-full h-full group">
            <img
              src={imagePreviewUrl}
              alt="Preview"
              className="w-full h-full object-cover rounded-lg"
            />
            <button
              onClick={onClear}
              className="absolute top-2 right-2 bg-black bg-opacity-50 text-white rounded-full p-1.5 opacity-0 group-hover:opacity-100 transition-opacity"
              aria-label="Remove image"
            >
              <CloseIcon />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

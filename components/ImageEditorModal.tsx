import React, { useState, useEffect, useRef } from 'react';
import type { GeneratedImage } from '../types';

declare global {
  interface Window { Cropper: any; }
}

interface ImageEditorModalProps {
  image: GeneratedImage;
  onSave: (editedImageUrl: string) => void;
  onClose: () => void;
}

interface Filters {
  brightness: number;
  contrast: number;
  saturate: number;
  grayscale: number;
  sepia: number;
}

const defaultFilters: Filters = {
  brightness: 100,
  contrast: 100,
  saturate: 100,
  grayscale: 0,
  sepia: 0,
};

const FilterSlider: React.FC<{
    label: string;
    value: number;
    min: number;
    max: number;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}> = ({ label, ...props }) => (
    <div>
        <label className="block text-sm font-medium text-gray-400 mb-1">{label}</label>
        <input
            type="range"
            {...props}
            className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer"
        />
    </div>
);

export const ImageEditorModal: React.FC<ImageEditorModalProps> = ({ image, onSave, onClose }) => {
  const [filters, setFilters] = useState<Filters>(defaultFilters);
  const [cropper, setCropper] = useState<any | null>(null);
  const imageRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const imgElement = imageRef.current;
    if (imgElement && !cropper) {
      const cropperInstance = new window.Cropper(imgElement, {
        aspectRatio: NaN,
        viewMode: 1,
        dragMode: 'move',
        background: false,
        autoCropArea: 0.9,
        movable: true,
        zoomable: true,
        rotatable: true,
        scalable: true,
      });
      setCropper(cropperInstance);
    }

    return () => {
      if (cropper) {
        cropper.destroy();
        setCropper(null);
      }
    };
  }, [image]);

  const getCssFilterString = (f: Filters) => {
    return `brightness(${f.brightness}%) contrast(${f.contrast}%) saturate(${f.saturate}%) grayscale(${f.grayscale}%) sepia(${f.sepia}%)`;
  };

  const handleFilterChange = (filterName: keyof Filters, value: string) => {
    setFilters(prev => ({ ...prev, [filterName]: parseInt(value, 10) }));
  };
  
  const handleReset = () => {
    if (cropper) cropper.reset();
    setFilters(defaultFilters);
  }

  const handleSave = () => {
    if (!cropper) return;
    const croppedCanvas = cropper.getCroppedCanvas();
    if (!croppedCanvas) return;

    const finalCanvas = document.createElement('canvas');
    finalCanvas.width = croppedCanvas.width;
    finalCanvas.height = croppedCanvas.height;
    const ctx = finalCanvas.getContext('2d');
    if (!ctx) return;

    ctx.filter = getCssFilterString(filters);
    ctx.drawImage(croppedCanvas, 0, 0);

    const finalImageUrl = finalCanvas.toDataURL('image/png');
    onSave(finalImageUrl);
  };

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4" role="dialog" aria-modal="true">
      <div className="bg-gray-900 border border-gray-700 rounded-xl shadow-2xl w-full max-w-6xl h-full max-h-[90vh] flex flex-col overflow-hidden">
        <header className="flex items-center justify-between p-4 border-b border-gray-700 flex-shrink-0">
          <h2 className="text-xl font-bold text-white">Edit Image</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white">&times;</button>
        </header>
        
        <main className="flex-grow flex flex-col md:flex-row min-h-0">
          <div className="flex-grow bg-black/50 flex items-center justify-center p-4 min-h-0">
            <div className="w-full h-full">
              <img
                ref={imageRef}
                src={image.imageUrl}
                style={{
                  filter: getCssFilterString(filters),
                  visibility: 'hidden',
                  maxHeight: '100%',
                }}
                alt="Image editor"
              />
            </div>
          </div>
          <aside className="w-full md:w-80 bg-gray-800/50 p-6 flex-shrink-0 space-y-6 overflow-y-auto">
            <h3 className="text-lg font-semibold text-gray-200 border-b border-gray-600 pb-2">Filters</h3>
            <FilterSlider label="Brightness" min={0} max={200} value={filters.brightness} onChange={(e) => handleFilterChange('brightness', e.target.value)} />
            <FilterSlider label="Contrast" min={0} max={200} value={filters.contrast} onChange={(e) => handleFilterChange('contrast', e.target.value)} />
            <FilterSlider label="Saturation" min={0} max={200} value={filters.saturate} onChange={(e) => handleFilterChange('saturate', e.target.value)} />
            <FilterSlider label="Grayscale" min={0} max={100} value={filters.grayscale} onChange={(e) => handleFilterChange('grayscale', e.target.value)} />
            <FilterSlider label="Sepia" min={0} max={100} value={filters.sepia} onChange={(e) => handleFilterChange('sepia', e.target.value)} />
          </aside>
        </main>
        
        <footer className="flex items-center justify-end p-4 border-t border-gray-700 flex-shrink-0 gap-4">
          <button onClick={handleReset} className="px-4 py-2 bg-gray-700 text-white rounded-md hover:bg-gray-600">Reset</button>
          <button onClick={onClose} className="px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-500">Cancel</button>
          <button onClick={handleSave} className="px-6 py-2 bg-indigo-600 text-white font-bold rounded-md hover:bg-indigo-500">Save</button>
        </footer>
      </div>
       <style>{`
        .cropper-view-box, .cropper-face {
            border-radius: .25rem;
        }
       `}</style>
    </div>
  );
};

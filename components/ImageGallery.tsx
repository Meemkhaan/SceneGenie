
import React from 'react';
import type { GeneratedImage } from '../types';
import { ImageCard } from './ImageCard';
import { LoaderIcon } from './icons/LoaderIcon';

interface ImageGalleryProps {
  images: GeneratedImage[];
  isGenerating: boolean;
  currentTask: string;
}

export const ImageGallery: React.FC<ImageGalleryProps> = ({ images, isGenerating, currentTask }) => {
  const showEmptyState = !isGenerating && images.length === 0;

  return (
    <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6 min-h-[60vh] flex flex-col">
      {showEmptyState && (
        <div className="m-auto text-center text-gray-500">
          <svg xmlns="http://www.w3.org/2000/svg" className="mx-auto h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          <p className="mt-4 text-lg">Your generated images will appear here.</p>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {images.map((image) => (
          <ImageCard key={image.id} image={image} />
        ))}
      </div>

      {isGenerating && (
        <div className="mt-6 border-t border-gray-700 pt-6">
            <div className="flex flex-col items-center justify-center p-4 rounded-lg bg-gray-900/50 animate-pulse">
                <LoaderIcon className="animate-spin h-8 w-8 text-indigo-400 mb-3" />
                <p className="text-center text-gray-400 text-sm">{currentTask || "Kicking off the generation process..."}</p>
            </div>
        </div>
      )}
    </div>
  );
};

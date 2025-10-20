import React from 'react';
import type { GeneratedImage } from '../types';
import { ImageCard } from './ImageCard';
import { LoaderIcon } from './icons/LoaderIcon';
import { DownloadIcon } from './icons/DownloadIcon';

interface ImageGalleryProps {
  images: GeneratedImage[];
  isGenerating: boolean;
  currentTask: string;
  onDownloadAll: () => void;
  isZipping: boolean;
  onEditImage: (image: GeneratedImage) => void;
  onRegenerateImage: (imageId: string, newPrompt: string) => void;
  regeneratingImageId: string | null;
}

export const ImageGallery: React.FC<ImageGalleryProps> = ({ 
  images, 
  isGenerating, 
  currentTask, 
  onDownloadAll, 
  isZipping, 
  onEditImage,
  onRegenerateImage,
  regeneratingImageId
}) => {
  const showEmptyState = !isGenerating && images.length === 0;

  return (
    <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6 min-h-[60vh] flex flex-col">
       {images.length > 0 && (
        <div className="flex justify-between items-center mb-6 pb-6 border-b border-gray-700">
            <h2 className="text-xl font-semibold text-gray-300">Generated Images ({images.length})</h2>
            <button
                onClick={onDownloadAll}
                disabled={isGenerating || isZipping}
                className="flex items-center justify-center gap-2 bg-indigo-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-indigo-500 disabled:bg-indigo-800/50 disabled:cursor-not-allowed disabled:text-gray-400 transition-all duration-200"
            >
                {isZipping ? (
                    <>
                        <LoaderIcon className="animate-spin h-5 w-5" />
                        Zipping...
                    </>
                ) : (
                    <>
                        <DownloadIcon className="h-5 w-5" />
                        Download All (.zip)
                    </>
                )}
            </button>
        </div>
      )}
      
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
          <ImageCard
            key={image.id}
            image={image}
            onEdit={onEditImage}
            onRegenerate={onRegenerateImage}
            isRegenerating={regeneratingImageId === image.id}
          />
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

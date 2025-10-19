
import React from 'react';
import type { GeneratedImage } from '../types';
import { DownloadIcon } from './icons/DownloadIcon';

interface ImageCardProps {
  image: GeneratedImage;
}

export const ImageCard: React.FC<ImageCardProps> = ({ image }) => {
  const downloadFilename = `${image.prompt.replace(/[^a-z0-9]/gi, '_').toLowerCase().slice(0, 50)}.png`;

  return (
    <div className="bg-gray-900 border border-gray-700 rounded-lg overflow-hidden shadow-lg animate-fade-in group">
      <div className="relative w-full aspect-square bg-gray-800">
        <img src={image.imageUrl} alt={image.prompt} className="w-full h-full object-cover" />
         <a
          href={image.imageUrl}
          download={downloadFilename}
          className="absolute top-3 right-3 bg-gray-900/60 text-white p-2.5 rounded-full hover:bg-indigo-600 focus:bg-indigo-600 transition-all duration-200 opacity-0 group-hover:opacity-100 focus:opacity-100"
          aria-label="Download image"
          title="Download image"
        >
          <DownloadIcon className="h-5 w-5" />
        </a>
      </div>
      <div className="p-4">
        <p className="text-sm text-gray-400">{image.prompt}</p>
      </div>
       <style>{`
        @keyframes fade-in {
          0% { opacity: 0; transform: translateY(10px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 0.5s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

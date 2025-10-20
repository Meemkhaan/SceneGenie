import React, { useState } from 'react';
import type { GeneratedImage } from '../types';
import { DownloadIcon } from './icons/DownloadIcon';
import { EditIcon } from './icons/EditIcon';
import { LoaderIcon } from './icons/LoaderIcon';

interface ImageCardProps {
  image: GeneratedImage;
  onEdit: (image: GeneratedImage) => void;
  onRegenerate: (id: string, newPrompt: string) => void;
  isRegenerating: boolean;
}

export const ImageCard: React.FC<ImageCardProps> = ({ image, onEdit, onRegenerate, isRegenerating }) => {
  const downloadFilename = `${image.prompt.replace(/[^a-z0-9]/gi, '_').toLowerCase().slice(0, 50)}.png`;
  const [isEditingPrompt, setIsEditingPrompt] = useState(false);
  const [newPrompt, setNewPrompt] = useState(image.prompt);

  const handleRegenerateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedPrompt = newPrompt.trim();
    if (trimmedPrompt && trimmedPrompt !== image.prompt) {
      onRegenerate(image.id, trimmedPrompt);
    }
    setIsEditingPrompt(false);
  };
  
  const handleCancelEdit = () => {
    setNewPrompt(image.prompt);
    setIsEditingPrompt(false);
  };

  return (
    <div className="bg-gray-900 border border-gray-700 rounded-lg overflow-hidden shadow-lg animate-fade-in group">
      <div className="relative w-full aspect-square bg-gray-800">
        <img src={image.imageUrl} alt={image.prompt} className={`w-full h-full object-cover transition-opacity duration-300 ${isRegenerating ? 'opacity-30' : ''}`} />
        <div className="absolute top-3 right-3 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          <button
            onClick={() => onEdit(image)}
            className="bg-gray-900/60 text-white p-2.5 rounded-full hover:bg-indigo-600 focus:bg-indigo-600 transition-colors duration-200"
            aria-label="Edit image"
            title="Edit image"
            disabled={isRegenerating}
          >
            <EditIcon className="h-5 w-5" />
          </button>
          <a
            href={image.imageUrl}
            download={downloadFilename}
            className={`bg-gray-900/60 text-white p-2.5 rounded-full hover:bg-indigo-600 focus:bg-indigo-600 transition-colors duration-200 ${isRegenerating ? 'pointer-events-none opacity-50' : ''}`}
            aria-label="Download image"
            title="Download image"
            onClick={(e) => { if (isRegenerating) e.preventDefault(); }}
          >
            <DownloadIcon className="h-5 w-5" />
          </a>
        </div>
        {isRegenerating && (
            <div className="absolute inset-0 flex flex-col items-center justify-center text-white bg-black/50">
                <LoaderIcon className="animate-spin h-8 w-8 mb-2" />
                <p className="text-sm">Regenerating...</p>
            </div>
        )}
      </div>
      <div className="p-4 min-h-[90px] flex flex-col justify-center">
        {isEditingPrompt ? (
          <form onSubmit={handleRegenerateSubmit} className="space-y-2">
            <textarea
              value={newPrompt}
              onChange={(e) => setNewPrompt(e.target.value)}
              rows={3}
              className="w-full bg-gray-800 border border-gray-600 rounded-md p-2 text-sm text-gray-300 focus:ring-2 focus:ring-indigo-500 resize-none"
              autoFocus
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleRegenerateSubmit(e);
                }
                if (e.key === 'Escape') {
                  e.preventDefault();
                  handleCancelEdit();
                }
              }}
            />
            <div className="flex justify-end gap-2">
              <button type="button" onClick={handleCancelEdit} className="px-3 py-1 text-xs bg-gray-600 text-white rounded-md hover:bg-gray-500 transition-colors">Cancel</button>
              <button 
                type="submit" 
                className="px-3 py-1 text-xs bg-indigo-600 text-white font-semibold rounded-md hover:bg-indigo-500 disabled:bg-indigo-800/50 disabled:cursor-not-allowed transition-colors" 
                disabled={!newPrompt.trim() || newPrompt.trim() === image.prompt}
              >
                Regenerate
              </button>
            </div>
          </form>
        ) : (
          <div className="flex justify-between items-start gap-2">
            <p className="text-sm text-gray-400 flex-grow break-words">{image.prompt}</p>
            <button
              onClick={() => setIsEditingPrompt(true)}
              disabled={isRegenerating}
              className="text-gray-500 hover:text-indigo-400 disabled:opacity-50 flex-shrink-0 p-1 -mr-1 -mt-1"
              aria-label="Edit prompt and regenerate"
              title="Edit prompt and regenerate"
            >
              <EditIcon className="h-4 w-4" />
            </button>
          </div>
        )}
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

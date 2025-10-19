import React, { useState, useRef } from 'react';
import { SparklesIcon } from './icons/SparklesIcon';
import { LoaderIcon } from './icons/LoaderIcon';
import { UploadIcon } from './icons/UploadIcon';
import { TrashIcon } from './icons/TrashIcon';

interface PromptInputProps {
  onGenerate: (options: { prompts: string; aspectRatio: string }) => void;
  isGenerating: boolean;
  history: string[];
  onClearHistory: () => void;
  customWatermark: string | null;
  onWatermarkUpload: (file: File) => void;
  onWatermarkRemove: () => void;
}

export const PromptInput: React.FC<PromptInputProps> = ({
  onGenerate,
  isGenerating,
  history,
  onClearHistory,
  customWatermark,
  onWatermarkUpload,
  onWatermarkRemove,
}) => {
  const [prompts, setPrompts] = useState('');
  const [aspectRatio, setAspectRatio] = useState('1:1');
  const watermarkInputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isGenerating) {
      onGenerate({ prompts, aspectRatio });
    }
  };

  const handleSelectPrompt = (prompt: string) => {
    setPrompts(prompt);
  };

  return (
    <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6 shadow-lg sticky top-8 flex flex-col gap-6">
      <form onSubmit={handleSubmit}>
        <label htmlFor="prompts" className="block text-lg font-semibold mb-3 text-gray-300">
          Enter Your Prompts
        </label>
        <p className="text-sm text-gray-500 mb-4">
          Place each prompt on a new line. The images will be generated in order.
        </p>
        <textarea
          id="prompts"
          value={prompts}
          onChange={(e) => setPrompts(e.target.value)}
          placeholder={`A futuristic cityscape at sunset...\nA close-up of a robotic eye...\nA tranquil forest with glowing mushrooms...`}
          rows={10}
          className="w-full bg-gray-900 border border-gray-600 rounded-md p-3 text-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors duration-200 placeholder-gray-600"
          disabled={isGenerating}
        />
        <button
          type="submit"
          disabled={isGenerating || prompts.trim().length === 0}
          className="mt-6 w-full flex items-center justify-center gap-3 bg-indigo-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-indigo-500 disabled:bg-indigo-800/50 disabled:cursor-not-allowed disabled:text-gray-400 transition-all duration-200 transform hover:scale-105 active:scale-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-indigo-500"
        >
          {isGenerating ? (
            <>
              <LoaderIcon className="animate-spin h-5 w-5" />
              Generating...
            </>
          ) : (
            <>
              <SparklesIcon className="h-5 w-5" />
              Generate Images
            </>
          )}
        </button>
      </form>
      
      {/* --- Aspect Ratio --- */}
      <div>
          <h3 className="text-lg font-semibold mb-3 text-gray-300">Aspect Ratio</h3>
          <div className="grid grid-cols-3 gap-2">
              {[
                  { label: 'Square', value: '1:1' },
                  { label: 'Landscape', value: '16:9' },
                  { label: 'Portrait', value: '9:16' },
              ].map(({label, value}) => (
                  <button 
                      key={value}
                      onClick={() => setAspectRatio(value)}
                      disabled={isGenerating}
                      className={`px-2 py-2 text-sm font-medium rounded-md transition-colors duration-200 disabled:opacity-50 ${aspectRatio === value ? 'bg-indigo-600 text-white' : 'bg-gray-700/50 hover:bg-gray-600/50'}`}
                  >
                      {label}
                  </button>
              ))}
          </div>
      </div>
      
      {/* --- Custom Watermark --- */}
      <div>
          <h3 className="text-lg font-semibold mb-3 text-gray-300">Custom Watermark</h3>
          {customWatermark ? (
            <div className="flex items-center gap-4">
                <img src={customWatermark} alt="Watermark preview" className="h-12 w-12 object-contain rounded-md bg-gray-900 p-1 border border-gray-600" />
                <button
                    onClick={onWatermarkRemove}
                    disabled={isGenerating}
                    className="flex items-center justify-center gap-2 text-sm bg-red-800/80 text-white font-bold py-2 px-3 rounded-md hover:bg-red-700 disabled:bg-red-900/50 disabled:cursor-not-allowed"
                    aria-label="Remove custom watermark"
                >
                    <TrashIcon className="h-4 w-4" /> Remove
                </button>
            </div>
          ) : (
            <>
              <input 
                type="file" 
                accept="image/*"
                ref={watermarkInputRef}
                onChange={(e) => e.target.files && onWatermarkUpload(e.target.files[0])}
                className="hidden"
              />
              <button
                onClick={() => watermarkInputRef.current?.click()}
                disabled={isGenerating}
                className="w-full flex items-center justify-center gap-2 bg-gray-700/50 text-white font-bold py-2 px-4 rounded-lg hover:bg-gray-600/50 disabled:bg-gray-800/50 disabled:cursor-not-allowed disabled:text-gray-400 transition-colors duration-200"
              >
                  <UploadIcon className="h-5 w-5" />
                  Upload Watermark
              </button>
            </>
          )}
      </div>

      {/* --- Prompt History --- */}
      {history.length > 0 && (
        <div>
          <div className="flex justify-between items-center mb-3">
            <h3 className="text-lg font-semibold text-gray-300">Prompt History</h3>
            <button
              onClick={onClearHistory}
              disabled={isGenerating}
              className="text-sm text-gray-500 hover:text-red-400 disabled:opacity-50 flex items-center gap-1"
              title="Clear history"
            >
              <TrashIcon className="h-4 w-4" /> Clear
            </button>
          </div>
          <div className="max-h-48 overflow-y-auto bg-gray-900/70 rounded-md p-2 border border-gray-700">
            <ul className="space-y-1">
              {history.map((prompt, index) => (
                <li key={index}>
                  <button
                    onClick={() => handleSelectPrompt(prompt)}
                    disabled={isGenerating}
                    className="w-full text-left text-sm text-gray-400 p-2 rounded-md hover:bg-gray-700/50 hover:text-gray-200 transition-colors duration-150 truncate"
                    title={prompt}
                  >
                    {prompt}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};
import React, { useState, useCallback, useEffect } from 'react';
import { PromptInput } from './components/PromptInput';
import { ImageGallery } from './components/ImageGallery';
import { ImageEditorModal } from './components/ImageEditorModal';
import { generateImage } from './services/geminiService';
import type { GeneratedImage } from './types';

// Default watermark image encoded in Base64
const WATERMARK_BASE64 = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAfMAAADDCAMAAAC2hCKjAAABEVBMVEUAbf8Abv8Acf8Acv8AdP8Adv8Aef8AfP8A+v8Af/8AgP8Agf8Agv8Ahf8Ahv8Aiv8AjP8Ajf8Akv8AlP8Alv8Amf8Amv8AnP8Anf8Anv8Aov8Apf8Apv8Aqf8Aqv8ArP8Arf8Arv8Asf8Asv8AtP8Atf8Atv8Auf8Auv8AvP8Avf8Avv8Awf8Awv8Axf8Axv8AyP8Ayf8Ayv8Azf8Azv8A0P8A0f8A0v8A1f8A1v8A2P8A2f8A2v8A3f8A3v8A4P8A4f8A4v8A5P8A5f8A5v8A6P8A6f8A6v8A7P8A7f8A7v8A8f8A8v8A9P8A9f8A9v8A+f8A+/8A////uVnBAAAAJXRSTlMAAgMEBQYHCAkKCwwNDg8QERITFBUWFxgZGhscHR4fICEiJCUmJygJxP2QAAAP40lEQVR42u2d61sbRxrHlURMUhYxJjYJDBtE5m1SCDYxNjbGhs1iYhNDSBLiQBCSIBKg3WVPtmXbs2VZlmWJpMv2Hvfe+d53sryXvU8k7n/g9/0Z88zO7MyzzszM7AwCAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAoA/G9u4n/2u5980x78W87P/3z/W251/i23/+5d0G/i23//L/4b/f7h54X9hY2NjY2NjH/cZl7V679cWf1Gz98f//FpL3+P/93H8cZ13X6r1fbw1/fL//x+b9+p6/j+GfN1u+L20D+kH8M+M+f4f4f/99z/D/32/+c/tX7/T/Df/1l/4u5sO9/v/f5f/b/8Jv+7n9+fW/j74X9M1P/e6P/7j9//d/v+N/fH+M+N/b/Hn+M+U9n5X9+fV+/7/+L/n+v7X9jY2NjY2N/vX/3H/9X/x38l8f/f94/i21d1/X9Vuvf4f/j/4/D/o/f/5+/b+v1P7/++L/j3/X4j7/W6/364P/wP/7f/P3/f+3//o//7+v1ff5Xb++3+u//n1//98P//L/Xb+23+n8f+398f8/X9fW///+3/W/8L+P/x/97P9/v4v8f//b7D/4b/8f+9v/++v/6P/8/X+31+/h/+z///8r///f/+b/sL+lY39/8T//8a/y/5X+n//9f+/X//9v///j//f/z+P/1f//3/fX+/+//m13/+K/xf/P/2v/n+X//X/h/3/9r///v/6r///f78L/H/i/5H//+//6v//r9/V/+t/YX8L43/H9f/j7+D/+P/z7///f7X///8f+7/2f///m3/+3//z28v/9//Vf8v//+7///f78P+F/9t///v//L/gX+b+4P+F/YXNv7f/B9+b+4v+v+L/j//+39v8X//9/t3/6r+7f/1//3+v//93/9/h/7f/r79/c2Njb+b//n//X/z3f3Nvj/tf/r//f/j/+r/3v8X+7///3//n///+//z/u+P/+79+/x//X+H/a//7v3+//9//u//3//9//2/+L+4v4v//8XNjb//1/+r79/c2Njb+b///97+/2t8v+V/+//j/+P/x//F//P+//r4f/t///+/H/j//f/r/K//f///f/3v+j9/+v/S/+f+P/L/+3/e39/v5+X/+H///+L///f3/3/+79+//d/v7+//2/2P/+n+//f/9fX//v+l/8L/y///9vf/9v35///+/f/9///+v//v6///+Njb+b//n///f/7/f///f/+3+3+L//n//f/1/+P/5/+P/x//X///v4f/V/j/xf+b/3d+v///f///d/f//+//u///f///v+3v/y///f39+/37///j/+v/W///u///+v/X/y//v/1v/h/8L+/+//2/+//b///f/+///f/+//rf/X///j//+v7B/+b2xv1+P/1//+/D/j+3v/x//738P+v8b/1/+L/7//v3+//r//r+3v/38X/z/9/+z/r+P/Fv+//u+r/+v///3+//3+3/D/C//f///f/+v/f/+/+v+7///4/6///h//7+r///9f/+///73/y//f/r/K///+/X+f////1///f79/f/+3/e3+///+//7f/D/+3/e3///f/+v/V//+//S/+/+r//j9+/x///h//4/8v//n///v39///j/1f+//b/+38f/+///+r//T/+v///3v+9//vf/P/+//h//7///3//X+//rf/H/2///+/v7f/+v///7v//3v+//7f+r/+3/3v+t//+P/x/7f/C/+//+7///f///3////39+//v/+//V/+/+3//+//f/+//d/yv/3//7/+3/e//3//j/+3/+7///6///9v6v//3v+L/9/+9v7+//X+//h//v///9/h/+b//n/+P/x/9f///K//f/t//e/3//X///+3+v/7f///r///3///3/f3///rf/L///+/3///v///+v/S///+r/+3v+H//X+r/8f/+P//X/+P///39///j/+X/r/+P/V/+v/7//f+//3/+//V//t//f/xf+f+//j/1f/v///9/f//n///9/9///+39v///v///j///v+9//f4//h//v///9/3/+//e/+v///y//f/+r/+3/e/+///+/f/t//f///r/9f/h/+v///v/+L//f4//9//+//jf7D//f3b///8v3///3f//+v/+v///v//7/L/+v/1///r/39///j/+X/3//X/9v/e//3+3//f/39+//h//f///v//S///9v/h//9///+//e//3///6/8v/2v///L//X//j/3f+//3/+//rf/L/+f///v///+//xf//f3//9///+3v/y///f/v//9/+7/dfh/9f3j/9v///9//v///v///j//f+//V///y//f///j/+X/v/y//v/+v///X/+v7C/+/vH//X///9X//7/+f9r///v9///+L/7//S//X///+//jf//9///+//r//j/+/+//1/+//r///1/+v7B//+///+///+/v7+///1/+r/+3/+v//j///v9//V/+v///v///j///v/y//+/j/9X///3/+//+//+//73//+/j//f///V//e//v/9///+//f9X///7f+L///3//9v///v/+//X///S/+//S/+f////v/9//V///y//r//rf+3///f/r/8X///4//X/+/v79/j///y///h///+r/1/6///9/+3/+v///X//X9f/9X///+//f/+///+//X///+v///f/+/+//S///+//jf+/v7///f/+L////f/8L///j/+L/+L////t/+t//u///+/j///+3v//f////+/7S///9X//f////+3/+3/+f+v/x///+v/x//+/j/+r////1v/f/f///+//X////9//v/9//+/j/9f/+/+//+//+//3///v///+r//+//W/2///v/+/j///9/+3v//f//9//y///+v///3/+/+f///V//e///+v///S/+L///+//e///+v//v////9X////3///+vj////+/3//f//+//jf///+/j///3/+///+/+//e///+L///9f///3///+///+v///3v/V//9//h///+v//v////+/r///+/j//r/+/+3/+7////+///e///f///j/9f///r///3///v/8X///3v/h///+v///v///+//r/3///3///v//f///9///+///e///v///9//v/+/v////9f//e///+///+///+/j/+L///7////+L////+/v/+h///+v/x////f/7//d//r///1///+//3v/+///+//1/9f///3///+3v///9f///3v//f//+//S//d//r///1/+r//f///v///+r///+//r/+//3///j///+r//X///3///+///r////+/+f///+//e///v///v/+///+f///+///+///+/r///9//v+//e///+//X///+//jf///+//X///+r////9f///7f/D/+v///v///7f/D///+v/1//e///j///+L////+//jf///v/+v///r///1v/V///+/+L/+v////+//S///+//S/+//V///+//e//v/+v/x//+/9v/h///+v//v/+///+///+///+///+//S//X/+//rf/D/+v///e//3v//v/+///+v///+//xf///v//f///v///+//3/+/v7////+/f/+v///7f/L/+f///+///+/f//+/+//r//jf+/j/+f///+L///+/v/+v///7v/+v///+///+/+v///9f//e///3v//f///+r/+//+///v/9///9v////f//e///+f///+/+//r////+//h//e///+///+v///j////j/+/j/+/v///+//j/+f///9f//e///+/j//X/+L///+//S/+P/r/+///3/9f///1v/V//+//xf///r/+L////3///+v/V//e//3v/+v///9X//f///r////+v/r/+r/+v/9f//e/+//r///j////3//v//h///+/r///7f//v/+v///7f///v///+//r/+///e///j///+/+//e///3v//+//9//+//1/7f///v//+///v/7v////+/+//j///+///+/+//r/9//V///+v///+/+//+//xf///v///3///+v///+///r//e///+///+/+//V//r///v///1v/V////+/j////+v///e//3v///+f////+/+//r/+v////+//h//+//V////f///e//j/+v///1v////+//rf+//+//r///7///j/+///+/j/+v//e//f+//r///v//7/L///v/+/j///+/j//3/+/v////+/+///r///+//X///+///v/9//r/+///+/j///9f//e///r///v///3///+///r///9v//e//j////+//rf+/+r///+L/7/+///+v///+///+///e/7+///v///j///+L////+//e///9//j/9///v/7/f/t///+/+//9///+/j/+///v/+///+//X///+//r/+///+//j///+//S/+P////3/+v//v///r/+/+//jf///r///3/+L///+//S///+/+//v///+///+///9f/v/7//r///1v/V///+/j///+r/1v/h///+/j///+///r///7/+v///+//jf//+/j/+///+/j///+//e///+v////+///+/j////+/j/+r/+//S/+v//+/j/+v///7/f/+//S/+r////+//7///9v/h///+f///+//1/+v///7///+v////j/+/v7///v///7//f/+/f////+///+/v////v////+//h//X///+v///7f/D/+v///v/+///+/j/+r/9///+v///+//xf/D/+/j/+f///+//r////+/v///r///+///+v/+/+//7f///v///+v///+///9f//e///3v///+/j///+//r/+v///+/j/+v///+/j////+/+//e//v///+///+///+v/+///+/v///j///+///+/j/+f///+/+//r///7v/+///+///+v///+//r/3///7///+//e///+/v////+/v7///+///+/j/+///+v/+///+//9//v///j/9f/h///+///+/j///+//e///+/+//S/+v/x///+///+/r///3///+L/7/f/9///+v///7f/D/+///+/j///+/v7f///+/v//f///j///+/+//X///+//j/+v///+///+v///+///e///+///+/j///+/j///+v/e//3///+v///+L////+/+//rf+//+//S///+///+v//v///e/+//r///+/+//v/9v/e///+/v7f////+/j/+///+/+//e///3v///3/+///+/j/+///+//e///+/v7///+///+//7///9f//e//3v///v///j/+///+///+v//v///j///+///+/j///+L////+/v///9//v/+/v////9///+/+//h///+///+/v///7/f/9//j/+///+/j///9///+//e///+//1//v///3v///v/7f//v///e///r///+v/x///+L////+/+f///+/+//9//v///v///j///+f///+/v///+///+/j///+///+/j/+v/7v///j///+f///3/+///+/v///v/+v/7////+//v///3v//f////+/+//1/+v///7v//f///+/j/+f///+/v///v/+/j////+//rf+/+///+/v///r///j/+///+/j///+v/7//r///3///v/8X///+/j///+///+/+//e//r///v///+/j///9v//e/7+/j////+//e///+//e///+/+//X///+/v//f////+/j/+f///+/v////+//r/+/+//1/+r///+///e/+//r/+v///3///+v/7v///+/v///7f/L/+f///+///+/v////v///9//v/9///e///+//S/+P/r///+/+//v///j/+v///+/+//r/9v/h///+/v///+/j/+f///9f//e///r///+L///3/+L////+///+//S/+P/x//+/9v/e///+/v7///+///+/j/+r////+///+/v///+///e/7v///+/v///+/v7///+//rf+//+//v/+v/+///+r////9f//e/7v///+/j/+///+/v7////+//rf//+//S//+/+v/+///+/j////+/v///+///+/j///+///+/j///+///+/v///+v///+/j/+f///+/j/+v///+/j/+f///+/j/+f///+L////+///+//S/+P///+/j/+v/+v///+/j/+v///+/v7///+/v///+/j/+f///+L////+/v///+/v///+///+///+/+//S/+v///+/v7///+/v///+v///+/v7f///+/j/+f///+/j/+///+/v///+///+v///+///+/v///+/j/+v///+/v///+/j/+f///+/v7f///+/v///+/j/+f///+/j/+v/+///+/j/+f///+/v7///+/j/+f///+/j/+v/+v///+/j/+///+/+//rf+/j////+///+/v///+L////+/j/+///+/v///+v///+///+/v///+L////+/j/+f///+///+/j/+f///+///+/j/+v/+///+/v///+/j/+v/+///+/j/+v/+///+/v///+/v7///+/j/+v///+/j/+///+///+/j/+///+/v///+/j/+v/+v///+/j/+v/+v///+/v///+/v7///+/j/+v/+v///+/v///+/j////+/v///+/j/+///+/j/+///+/v///+L////+/v///+///+/j/+///+/j/+///+/j/+f///+/j/+v///+///+/v7f///+/j/+v///+/j/+///+/j/+///+v/+///+/j/+///+/j/+///+/j/+f///+/j/+///+/v7///+/j/+f///+/j/+v///+/v7///+/j/+v/+v///+/j/+///+/j/+f///+/j/+v/+v///+/v7///+/v///+///+/j/+///+/j/+///+v7///+/j/+///+v///+/j/+f///+/j////+/v///+///+L////+/j/+v///+/j/+v///+/v///+/j/+v///+L///+/v///+/j/+v///+/j/+f///+/j/+v///+///+///+/v///+///+L///+/v///+/v7///+/j/+///+/v///+/v///+/j/+v///+/v///+///+///+/j/+f///+/j/+///+///+/j/+f///+/v7f///+/j/+///+/j/+f///+/v7///+/v///+L///+/v///+/v///+v///+/j/+///+/v7///+/v///+/v///+v///+/j/+///+/v7///+/v///+/v///+/v///+/j/+v///+/v7///+/v///+/j/+f///+/v7///+/j/+v/+///+/j/+v///+///+/v///+/v///+///+L///+/v7///+/j/+v/+v///+/j/+///+/j/+v///+///+L////+/v///+/j/+f///+/v///+/j/+///+/j/+f///+///+/v///+/v///+///+/v///+///+/j/+v///+///+/j/+v///+///+///+///+/v///+///+/v7f///+///+/j/+f///+/v///+///+/v7f///+///+L///+/v///+/j/+f///+v///+/j/+///+/v///+/v///+v///+/j/+///+///+v///+/j/+f///+/v///+/j/+///+/v///-v-k-93uAAAAAElFT SuQmCC';

/**
* Applies a watermark to a given image URL.
* @param baseImageUrl The URL of the image to watermark.
* @param watermarkSrc The data URL of the watermark image.
* @returns A Promise that resolves with the data URL of the watermarked image.
*/
const applyWatermark = (baseImageUrl: string, watermarkSrc: string): Promise<string> => {
  return new Promise((resolve, reject) => {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      return reject(new Error('Could not get canvas context'));
    }

    const baseImage = new Image();
    baseImage.crossOrigin = 'anonymous'; 
    baseImage.onload = () => {
      canvas.width = baseImage.width;
      canvas.height = baseImage.height;
      ctx.drawImage(baseImage, 0, 0);

      const watermark = new Image();
      watermark.onload = () => {
        const padding = Math.max(20, baseImage.width * 0.02); // 2% padding or 20px min
        const watermarkMaxWidth = baseImage.width * 0.20; // Watermark is max 20% of image width
        const scale = Math.min(watermarkMaxWidth / watermark.width, 1);
        const wWidth = watermark.width * scale;
        const wHeight = watermark.height * scale;
        
        const x = canvas.width - wWidth - padding;
        const y = padding;
        
        ctx.globalAlpha = 0.8; // Make it slightly transparent
        ctx.drawImage(watermark, x, y, wWidth, wHeight);
        ctx.globalAlpha = 1.0;

        resolve(canvas.toDataURL('image/png'));
      };
      watermark.onerror = (err) => reject(new Error('Watermark image failed to load.'));
      watermark.src = watermarkSrc;
    };
    baseImage.onerror = (err) => reject(new Error('Base image failed to load.'));
    baseImage.src = baseImageUrl;
  });
};


const App: React.FC = () => {
  const [generatedImages, setGeneratedImages] = useState<GeneratedImage[]>([]);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [isZipping, setIsZipping] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [currentTask, setCurrentTask] = useState<string>('');
  const [promptHistory, setPromptHistory] = useState<string[]>([]);
  const [customWatermark, setCustomWatermark] = useState<string | null>(null);
  const [editingImage, setEditingImage] = useState<GeneratedImage | null>(null);
  const [regeneratingImageId, setRegeneratingImageId] = useState<string | null>(null);
  
  useEffect(() => {
    try {
      const storedHistory = localStorage.getItem('promptHistory');
      if (storedHistory) {
        setPromptHistory(JSON.parse(storedHistory));
      }
    } catch (e) {
        console.error("Failed to parse prompt history from localStorage", e);
        localStorage.removeItem('promptHistory');
    }
  }, []);

  const handleGenerate = useCallback(async ({ prompts, aspectRatio }: { prompts: string, aspectRatio: string }) => {
    const promptsList = prompts.split('\n').map(p => p.trim()).filter(p => p.length > 0);
    if (promptsList.length === 0) {
      setError("Please enter at least one prompt.");
      return;
    }

    setIsGenerating(true);
    setError(null);
    setGeneratedImages([]);
    
    setPromptHistory(prevHistory => {
        const newHistory = [...promptsList, ...prevHistory];
        const uniqueHistory = [...new Set(newHistory)].slice(0, 50);
        localStorage.setItem('promptHistory', JSON.stringify(uniqueHistory));
        return uniqueHistory;
    });

    let imageCount = 0;
    for (const prompt of promptsList) {
      imageCount++;
      try {
        setCurrentTask(`Generating image ${imageCount} of ${promptsList.length}: "${prompt}"`);
        const imageUrl = await generateImage(prompt, aspectRatio);
        
        if (imageUrl) {
          setCurrentTask(`Applying watermark to image ${imageCount}...`);
          const watermarkSrc = customWatermark || WATERMARK_BASE64;
          const watermarkedUrl = await applyWatermark(imageUrl, watermarkSrc);
          setGeneratedImages(prev => [
            ...prev,
            { id: self.crypto.randomUUID(), prompt, imageUrl: watermarkedUrl, aspectRatio },
          ]);
        } else {
            throw new Error('Failed to generate image. The service returned an empty URL.');
        }
      } catch (e) {
        const errorMessage = e instanceof Error ? e.message : "An unknown error occurred.";
        setError(`Failed on prompt "${prompt}": ${errorMessage}`);
        break; 
      }
    }

    setIsGenerating(false);
    setCurrentTask('');
  }, [customWatermark]);

  const handleRegenerateImage = useCallback(async (imageId: string, newPrompt: string) => {
    const imageToRegen = generatedImages.find(img => img.id === imageId);
    if (!imageToRegen) {
      console.error("Image to regenerate not found");
      return;
    }

    setRegeneratingImageId(imageId);
    setError(null);

    try {
      const imageUrl = await generateImage(newPrompt, imageToRegen.aspectRatio);
      
      if (!imageUrl) {
          throw new Error('Failed to regenerate image. The service returned an empty URL.');
      }
      
      const watermarkSrc = customWatermark || WATERMARK_BASE64;
      const watermarkedUrl = await applyWatermark(imageUrl, watermarkSrc);
      
      setGeneratedImages(prev =>
        prev.map(img =>
          img.id === imageId
            ? { ...img, imageUrl: watermarkedUrl, prompt: newPrompt }
            : img
        )
      );

      setPromptHistory(prevHistory => {
        const newHistory = [newPrompt, ...prevHistory];
        const uniqueHistory = [...new Set(newHistory)].slice(0, 50);
        localStorage.setItem('promptHistory', JSON.stringify(uniqueHistory));
        return uniqueHistory;
      });

    } catch (e) {
      const errorMessage = e instanceof Error ? e.message : "An unknown error occurred.";
      setError(`Failed to regenerate image for prompt "${newPrompt}": ${errorMessage}`);
    } finally {
      setRegeneratingImageId(null);
    }
  }, [generatedImages, customWatermark]);
  
  const handleWatermarkUpload = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
        if(e.target?.result) {
            setCustomWatermark(e.target.result as string);
        }
    };
    reader.onerror = () => {
        setError("Failed to read the watermark file.");
    };
    if (file.type.startsWith('image/')) {
        reader.readAsDataURL(file);
    } else {
        setError("Please upload a valid image file for the watermark.");
    }
  };
  
  const handleClearHistory = useCallback(() => {
    setPromptHistory([]);
    localStorage.removeItem('promptHistory');
  }, []);

  const handleDownloadAll = useCallback(async () => {
    if (generatedImages.length === 0) return;
    
    const JSZip = (window as any).JSZip;
    if (!JSZip) {
      setError("Download library (JSZip) not found. Please check your internet connection and refresh.");
      return;
    }

    setIsZipping(true);
    setError(null);

    try {
      const zip = new JSZip();

      for (const image of generatedImages) {
        const response = await fetch(image.imageUrl);
        const blob = await response.blob();
        const filename = `${image.prompt.replace(/[^a-z0-9]/gi, '_').toLowerCase().slice(0, 50)}.png`;
        zip.file(filename, blob);
      }

      const content = await zip.generateAsync({ type: 'blob' });
      
      const link = document.createElement('a');
      link.href = URL.createObjectURL(content);
      link.download = 'SceneGenie_Images.zip';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(link.href);

    } catch (e) {
      const errorMessage = e instanceof Error ? e.message : "An unknown error occurred while creating the zip file.";
      setError(`Failed to create zip file: ${errorMessage}`);
    } finally {
      setIsZipping(false);
    }
  }, [generatedImages]);
  
  const handleOpenEditor = (image: GeneratedImage) => {
    setEditingImage(image);
  };

  const handleCloseEditor = () => {
    setEditingImage(null);
  };

  const handleSaveEditedImage = (editedImageUrl: string) => {
    if (!editingImage) return;

    setGeneratedImages(prevImages =>
      prevImages.map(img =>
        img.id === editingImage.id
          ? { ...img, imageUrl: editedImageUrl }
          : img
      )
    );
    handleCloseEditor();
  };

  return (
    <>
      <div className="min-h-screen bg-gray-900 text-gray-200 font-sans">
        <div className="container mx-auto px-4 py-8">
          <header className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-indigo-600">
              AI Image Sequence Generator
            </h1>
            <p className="mt-4 text-lg text-gray-400">
              Create visuals for your projects by generating images from a list of prompts, one by one.
            </p>
          </header>

          <main className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-1">
              <PromptInput 
                onGenerate={handleGenerate} 
                isGenerating={isGenerating}
                history={promptHistory}
                onClearHistory={handleClearHistory}
                customWatermark={customWatermark}
                onWatermarkUpload={handleWatermarkUpload}
                onWatermarkRemove={() => setCustomWatermark(null)}
              />
            </div>
            <div className="lg:col-span-2">
              {error && (
                <div className="bg-red-900/50 border border-red-700 text-red-300 px-4 py-3 rounded-lg mb-4" role="alert">
                  <strong className="font-bold">Error: </strong>
                  <span className="block sm:inline">{error}</span>
                </div>
              )}
              <ImageGallery 
                images={generatedImages} 
                isGenerating={isGenerating} 
                currentTask={currentTask}
                onDownloadAll={handleDownloadAll}
                isZipping={isZipping}
                onEditImage={handleOpenEditor}
                onRegenerateImage={handleRegenerateImage}
                regeneratingImageId={regeneratingImageId}
              />
            </div>
          </main>
        </div>
      </div>
      {editingImage && (
        <ImageEditorModal
          image={editingImage}
          onSave={handleSaveEditedImage}
          onClose={handleCloseEditor}
        />
      )}
    </>
  );
};

export default App;
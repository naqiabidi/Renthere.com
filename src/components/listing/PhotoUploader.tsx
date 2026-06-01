'use client';

import React, { useState, useRef, useEffect } from 'react';
import { UploadCloud, Image, Trash2, CheckCircle, ArrowLeftRight, ChevronLeft, ChevronRight, HelpCircle } from 'lucide-react';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

interface PhotoUploaderProps {
  category: string;
  images: string[];
  onChange: (images: string[]) => void;
  onNext: () => void;
  onPrev: () => void;
  onSaveDraft: () => void;
}

// Custom Stock mock appliance images depending on category selected in Step 1
const MOCK_STOCK_IMAGES: Record<string, string[]> = {
  'Air Conditioner': [
    'https://images.unsplash.com/photo-1585338107529-13afc5f02586?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1601058268499-e52658bdf587?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1590001155093-a3c66ab0c3ff?auto=format&fit=crop&w=600&q=80'
  ],
  'Refrigerator': [
    'https://images.unsplash.com/photo-1571175432247-5c86c478631c?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1536331004928-897ea4fdf9bc?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1565538810844-1e119de1f122?auto=format&fit=crop&w=600&q=80'
  ],
  'Washing Machine': [
    'https://images.unsplash.com/photo-1582730147233-ac81111d044e?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1545173168-9f1947eebd01?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1610557892470-7661873f9a8a?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1517646287270-a5a9ca602e5c?auto=format&fit=crop&w=600&q=80'
  ],
  'Television': [
    'https://images.unsplash.com/photo-1593305841991-05c297ba4575?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1461151304267-38cd89a7f917?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1509281373149-e957c6296406?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1552250575-e508473b090f?auto=format&fit=crop&w=600&q=80'
  ],
  'Cooler': [
    'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1618944050266-49194d31ab2b?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=600&q=80'
  ],
  'Microwave': [
    'https://images.unsplash.com/photo-1574269909862-7e1d70bb8078?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1584622781564-1d987f7333c1?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1536331190569-875a574a2b93?auto=format&fit=crop&w=600&q=80'
  ],
  'Water Purifier': [
    'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1608222351212-18fe0ec7b13b?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1618944913480-b67ee16d7b77?auto=format&fit=crop&w=600&q=80'
  ],
  'Generator': [
    'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=600&q=80'
  ]
};

const DEFAULT_MOCK_IMAGES = [
  'https://images.unsplash.com/photo-1558317374-067fb5f30001?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1585338107529-13afc5f02586?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1582730147233-ac81111d044e?auto=format&fit=crop&w=600&q=80'
];

export default function PhotoUploader({
  category,
  images,
  onChange,
  onNext,
  onPrev,
  onSaveDraft,
}: PhotoUploaderProps) {
  const [photoList, setPhotoList] = useState<string[]>(images);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  const dragCounterRef = useRef(0);
  const [isDragging, setIsDragging] = useState(false);

  // Sync component state upward
  useEffect(() => {
    onChange(photoList);
  }, [photoList]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      processFiles(e.target.files);
    }
  };

  const processFiles = (files: FileList) => {
    const spaceLeft = 10 - photoList.length;
    if (spaceLeft <= 0) {
      toast.error('Maximum limit reached', {
        description: 'You can upload a maximum of 10 photos.'
      });
      return;
    }

    setUploading(true);
    setUploadProgress(10);
    
    // Simulate premium upload progress loader
    const interval = setInterval(() => {
      setUploadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setUploading(false);
            setUploadProgress(0);
            
            // Add files to preview grid
            const newPhotos: string[] = [];
            const countToTake = Math.min(files.length, spaceLeft);
            for (let i = 0; i < countToTake; i++) {
              const url = URL.createObjectURL(files[i]);
              newPhotos.push(url);
            }
            
            setPhotoList((prevPhotos) => [...prevPhotos, ...newPhotos]);
            toast.success(`Successfully uploaded ${countToTake} photos!`);
          }, 300);
          return 100;
        }
        return prev + 25;
      });
    }, 200);
  };

  const handleDragEnter = (e: React.DragEvent) => {
    e.preventDefault();
    dragCounterRef.current++;
    if (e.dataTransfer.items && e.dataTransfer.items.length > 0) {
      setIsDragging(true);
    }
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    dragCounterRef.current--;
    if (dragCounterRef.current === 0) {
      setIsDragging(false);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    dragCounterRef.current = 0;
    
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      processFiles(e.dataTransfer.files);
    }
  };

  // Simulate mock uploads with category specific stock photos
  const handleAutoMockUpload = () => {
    const stockList = MOCK_STOCK_IMAGES[category] || DEFAULT_MOCK_IMAGES;
    const spaceLeft = 10 - photoList.length;
    
    if (spaceLeft <= 0) {
      toast.error('Limit reached', { description: 'Remove existing pictures first.' });
      return;
    }

    setUploading(true);
    setUploadProgress(20);
    
    const interval = setInterval(() => {
      setUploadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setUploading(false);
          
          const itemsToAdd = stockList.filter(img => !photoList.includes(img)).slice(0, spaceLeft);
          if (itemsToAdd.length === 0) {
            // Duplicate item with randomized parameter to bypass keys
            const sourceImg = stockList[Math.floor(Math.random() * stockList.length)];
            itemsToAdd.push(`${sourceImg}&rand=${Math.random()}`);
          }
          
          setPhotoList((prev) => [...prev, ...itemsToAdd]);
          toast.success(`Simulated uploads of ${itemsToAdd.length} stock appliance photos!`);
          return 100;
        }
        return prev + 40;
      });
    }, 150);
  };

  const handleDeletePhoto = (index: number) => {
    setPhotoList(photoList.filter((_, idx) => idx !== index));
    toast.success('Photo removed.');
  };

  // Reordering / Swapping photos
  const handleMovePhoto = (index: number, direction: 'left' | 'right') => {
    const targetIdx = direction === 'left' ? index - 1 : index + 1;
    if (targetIdx < 0 || targetIdx >= photoList.length) return;
    
    const updated = [...photoList];
    const temp = updated[index];
    updated[index] = updated[targetIdx];
    updated[targetIdx] = temp;
    setPhotoList(updated);
  };

  const handleMakeCoverPhoto = (index: number) => {
    // Moves designated index to position 0 (Main/Cover Image)
    const updated = [...photoList];
    const coverItem = updated.splice(index, 1)[0];
    setPhotoList([coverItem, ...updated]);
    toast.success('Cover image updated successfully!', {
      description: 'This image will be displayed primary on product cards.'
    });
  };

  const handleNextClick = () => {
    if (photoList.length < 3) {
      toast.error('Insufficient photos', {
        description: `Please upload at least 3 photos. Add ${3 - photoList.length} more.`
      });
      return;
    }
    onNext();
  };

  return (
    <div className="space-y-6">
      
      {/* 1. Header Details */}
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-sm font-extrabold text-gray-900 dark:text-white">
            Add Appliance Photos <span className="text-red-500">*</span>
          </h3>
          <p className="text-[11px] text-gray-450 dark:text-gray-400 mt-0.5">
            Minimum 3 photos required. Maximum 10. First photo is your Cover image.
          </p>
        </div>
        
        <span className="text-xs font-black text-gray-400">
          {photoList.length} / 10 added
        </span>
      </div>

      {/* 2. Drag & Drop Upload Portal */}
      <div
        onDragEnter={handleDragEnter}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        className={cn(
          "border-2 border-dashed rounded-3xl p-8 text-center cursor-pointer transition-all duration-200 bg-white dark:bg-gray-900 flex flex-col items-center justify-center min-h-[180px] gap-3 group relative select-none",
          isDragging
            ? "border-blue-600 bg-blue-500/[0.03] scale-[0.99] ring-4 ring-blue-500/5"
            : "border-gray-250 hover:border-gray-350 dark:border-gray-800 dark:hover:border-gray-700"
        )}
      >
        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept="image/*"
          onChange={handleFileChange}
          className="hidden"
        />

        {uploading ? (
          <div className="space-y-4 w-full max-w-[240px] animate-pulse">
            <div className="flex justify-center text-blue-600 dark:text-blue-400 animate-spin">
              <UploadCloud className="h-10 w-10 shrink-0" />
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between text-[10px] font-black text-gray-450 uppercase">
                <span>Uploading...</span>
                <span>{uploadProgress}%</span>
              </div>
              <div className="w-full h-1.5 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-blue-600 transition-all duration-200"
                  style={{ width: `${uploadProgress}%` }}
                />
              </div>
            </div>
          </div>
        ) : (
          <>
            <div className="h-12 w-12 rounded-2xl bg-blue-50 dark:bg-blue-900/10 text-blue-600 dark:text-blue-400 flex items-center justify-center transition-transform group-hover:scale-105">
              <UploadCloud className="h-6 w-6" />
            </div>
            
            <div className="space-y-1">
              <p className="text-sm font-extrabold text-gray-900 dark:text-white">
                Drag & Drop Photos Here
              </p>
              <p className="text-xs text-gray-450 dark:text-gray-500">
                or <span className="text-blue-600 dark:text-blue-400 font-bold group-hover:underline">browse files</span> on your computer
              </p>
            </div>

            <p className="text-[10px] text-gray-400">
              Supports JPEG, PNG, WEBP (Max 5MB each)
            </p>
          </>
        )}
      </div>

      {/* Dynamic auto generator mock button */}
      <div className="flex items-center justify-between p-3.5 rounded-2xl bg-gray-50/50 dark:bg-[#070a14]/40 border border-gray-150 dark:border-gray-850">
        <span className="text-xs font-bold text-gray-600 dark:text-gray-300 flex items-center gap-1.5">
          <HelpCircle className="h-4.5 w-4.5 text-blue-500 shrink-0" />
          <span>Don&apos;t have real photos on hand?</span>
        </span>
        <button
          type="button"
          onClick={handleAutoMockUpload}
          className="h-9 px-4 rounded-xl border border-blue-200 dark:border-blue-900/50 hover:bg-blue-50 dark:hover:bg-blue-950/20 text-blue-600 dark:text-blue-400 text-xs font-black cursor-pointer active:scale-98 transition-all flex items-center gap-1"
        >
          ✨ Simulate Category Photos
        </button>
      </div>

      {/* 3. Photo Grid Previews with cover overlays */}
      {photoList.length > 0 && (
        <div className="space-y-3">
          <span className="text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest block">
            Uploaded Photos Layout ({photoList.length})
          </span>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {photoList.map((img, idx) => {
              const isCover = idx === 0;
              return (
                <div
                  key={idx}
                  className={cn(
                    "group/card relative aspect-[4/3] rounded-2xl overflow-hidden border border-gray-150 dark:border-gray-800 bg-gray-50 dark:bg-gray-900 shadow-xs flex flex-col items-center justify-center animate-in fade-in zoom-in duration-200",
                    isCover && "ring-4 ring-blue-500/20 border-blue-500"
                  )}
                >
                  <img
                    src={img}
                    alt={`Preview ${idx + 1}`}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover/card:scale-102"
                  />

                  {/* COVER IMAGE BADGE */}
                  {isCover ? (
                    <span className="absolute top-2.5 left-2.5 bg-blue-600 text-white text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded-lg shadow-sm flex items-center gap-0.5 animate-in slide-in-from-left duration-250 select-none">
                      <CheckCircle className="h-3 w-3 fill-white text-blue-600" />
                      Cover Image
                    </span>
                  ) : (
                    // Make Cover Overlay button
                    <button
                      type="button"
                      onClick={() => handleMakeCoverPhoto(idx)}
                      className="absolute top-2.5 left-2.5 bg-black/55 hover:bg-black/85 backdrop-blur-xs text-white text-[9px] font-extrabold uppercase tracking-wide px-2 py-1 rounded-lg opacity-0 group-hover/card:opacity-100 transition-opacity cursor-pointer duration-200 select-none"
                    >
                      Make Cover
                    </button>
                  )}

                  {/* Actions overlay panel */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover/card:opacity-100 transition-opacity duration-200 flex flex-col justify-end p-2.5">
                    <div className="flex items-center justify-between gap-1.5 w-full">
                      
                      {/* Swipe / Index Shift controls */}
                      <div className="flex items-center bg-black/40 backdrop-blur-xs rounded-lg p-0.5 border border-white/10 shrink-0">
                        <button
                          type="button"
                          onClick={() => handleMovePhoto(idx, 'left')}
                          disabled={idx === 0}
                          className="p-1 hover:text-blue-400 disabled:text-gray-600 disabled:hover:text-gray-600 transition-colors cursor-pointer text-white"
                          title="Move Left"
                        >
                          <ChevronLeft className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleMovePhoto(idx, 'right')}
                          disabled={idx === photoList.length - 1}
                          className="p-1 hover:text-blue-400 disabled:text-gray-600 disabled:hover:text-gray-600 transition-colors cursor-pointer text-white"
                          title="Move Right"
                        >
                          <ChevronRight className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      {/* Delete */}
                      <button
                        type="button"
                        onClick={() => handleDeletePhoto(idx)}
                        className="h-7 w-7 rounded-lg bg-red-600/90 hover:bg-red-600 text-white flex items-center justify-center cursor-pointer transition-colors shadow-sm shrink-0"
                        title="Delete Image"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>

                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Button Controls */}
      <div className="mt-8 pt-6 border-t border-gray-100 dark:border-gray-850 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={onPrev}
          className="h-11 px-5 rounded-xl border border-gray-250 hover:bg-gray-50 dark:border-gray-800 dark:hover:bg-gray-850 text-gray-750 dark:text-gray-200 text-xs font-black cursor-pointer active:scale-98 transition-all flex items-center gap-1"
        >
          <span>← Back</span>
        </button>

        <button
          type="button"
          onClick={onSaveDraft}
          className="h-11 px-5 rounded-xl border border-gray-250 hover:bg-gray-50 dark:border-gray-800 dark:hover:bg-gray-850 text-gray-750 dark:text-gray-200 text-xs font-black cursor-pointer active:scale-98 transition-all"
        >
          📁 Save Draft
        </button>

        <button
          type="button"
          onClick={handleNextClick}
          className="h-11 px-6 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-black shadow-md shadow-blue-500/10 cursor-pointer active:scale-98 transition-all flex items-center gap-1.5"
        >
          <span>Continue</span>
          <span>→</span>
        </button>
      </div>

    </div>
  );
}

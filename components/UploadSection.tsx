'use client';

import { useCallback, useState } from 'react';
import { Upload, Video, FileVideo } from 'lucide-react';

interface UploadSectionProps {
  onUpload: (file: File) => void;
}

export default function UploadSection({ onUpload }: UploadSectionProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setIsDragging(true);
    } else if (e.type === 'dragleave') {
      setIsDragging(false);
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    const files = Array.from(e.dataTransfer.files);
    const videoFile = files.find(file => file.type.startsWith('video/'));
    
    if (videoFile) {
      setSelectedFile(videoFile);
    }
  }, []);

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files[0]) {
      setSelectedFile(files[0]);
    }
  };

  const handleSubmit = () => {
    if (selectedFile) {
      onUpload(selectedFile);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="font-serif-display text-5xl md:text-6xl font-normal text-white mb-4">
          Upload Reel for Moderation
        </h2>
        <p className="text-lg text-gray-400">
          Our AI will analyze the content for offensive language, tone, and context
        </p>
      </div>

      <div
        className={`relative border-2 border-dashed rounded-2xl p-12 transition-all duration-300 ${
          isDragging
            ? 'border-purple-700 bg-purple-950 scale-105'
            : 'border-zinc-700 bg-zinc-900 hover:border-purple-800'
        }`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <div className="flex flex-col items-center justify-center space-y-6">
          {selectedFile ? (
            <>
              <div className="w-20 h-20 bg-purple-900 rounded-full flex items-center justify-center">
                <FileVideo className="w-10 h-10 text-purple-300" />
              </div>
              <div className="text-center">
                <p className="text-xl font-semibold text-white mb-2">
                  {selectedFile.name}
                </p>
                <p className="text-sm text-gray-400">
                  {(selectedFile.size / (1024 * 1024)).toFixed(2)} MB
                </p>
              </div>
              <div className="flex gap-4">
                <button
                  onClick={handleSubmit}
                  className="px-8 py-3 bg-purple-800 text-white rounded-lg font-semibold hover:bg-purple-700 transition-all transform hover:scale-105"
                >
                  Analyze Content
                </button>
                <button
                  onClick={() => setSelectedFile(null)}
                  className="px-8 py-3 bg-zinc-800 text-white rounded-lg font-semibold hover:bg-zinc-700 transition-all"
                >
                  Remove
                </button>
              </div>
            </>
          ) : (
            <>
              <div className="w-20 h-20 bg-purple-900 rounded-full flex items-center justify-center">
                <Upload className="w-10 h-10 text-purple-300" />
              </div>
              <div className="text-center">
                <p className="text-xl font-semibold text-white mb-2">
                  Drop your video reel here
                </p>
                <p className="text-sm text-gray-400">
                  or click to browse files
                </p>
              </div>
              <label className="cursor-pointer">
                <input
                  type="file"
                  accept="video/*"
                  onChange={handleFileInput}
                  className="hidden"
                />
                <span className="px-8 py-3 bg-purple-800 text-white rounded-lg font-semibold hover:bg-purple-700 transition-all transform hover:scale-105 inline-block">
                  Select Video
                </span>
              </label>
            </>
          )}
        </div>
      </div>

      {/* Feature Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 hover:border-red-900 transition-colors">
          <div className="w-12 h-12 bg-red-950 rounded-lg flex items-center justify-center mb-4">
            <div className="w-6 h-6 bg-red-700 rounded"></div>
          </div>
          <h3 className="text-lg font-semibold text-white mb-2">Hot Zone</h3>
          <p className="text-sm text-gray-400">
            High-risk content immediately removed from platform
          </p>
        </div>

        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 hover:border-yellow-900 transition-colors">
          <div className="w-12 h-12 bg-yellow-950 rounded-lg flex items-center justify-center mb-4">
            <div className="w-6 h-6 bg-yellow-700 rounded"></div>
          </div>
          <h3 className="text-lg font-semibold text-white mb-2">Warm Zone</h3>
          <p className="text-sm text-gray-400">
            Moderate risk sent to human reviewers for analysis
          </p>
        </div>

        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 hover:border-green-900 transition-colors">
          <div className="w-12 h-12 bg-green-950 rounded-lg flex items-center justify-center mb-4">
            <div className="w-6 h-6 bg-green-700 rounded"></div>
          </div>
          <h3 className="text-lg font-semibold text-white mb-2">Cool Zone</h3>
          <p className="text-sm text-gray-400">
            Low risk content monitored but remains published
          </p>
        </div>
      </div>
    </div>
  );
}

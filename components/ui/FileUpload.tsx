"use client";

import React, { useCallback, useState } from "react";

interface FileUploadProps {
  onFileSelect: (file: File | null) => void;
  accept?: string;
  label?: string;
}

const FileUpload: React.FC<FileUploadProps> = ({ onFileSelect, accept = "*/*", label = "Upload File" }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const handleDragOver = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);

    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const file = e.dataTransfer.files[0];
      setSelectedFile(file);
      onFileSelect(file);
      e.dataTransfer.clearData();
    }
  }, [onFileSelect]);

  const handleFileInput = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      setSelectedFile(file);
      onFileSelect(file);
    }
  }, [onFileSelect]);

  const clearFile = (e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedFile(null);
    onFileSelect(null);
  };

  return (
    <div className="w-full">
      <label className="text-xs font-semibold uppercase tracking-wider text-text-secondary mb-2 block">
        {label}
      </label>
      
      <div 
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`relative flex flex-col items-center justify-center w-full h-40 border border-dashed rounded-2xl transition-all duration-200 cursor-pointer bg-bg-surface group ${
          isDragging 
            ? "border-accent-primary bg-accent-primary/5" 
            : "border-border-subtle hover:bg-bg-surface-hover hover:border-zinc-700"
        }`}
      >
        <input 
          type="file" 
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-20" 
          onChange={handleFileInput}
          accept={accept}
        />
        
        {selectedFile ? (
          <div className="flex flex-col items-center justify-center p-4 text-center z-10 w-full">
            <div className="p-3 bg-accent-primary/10 text-accent-primary rounded-full mb-3">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"></path><polyline points="14 2 14 8 20 8"></polyline></svg>
            </div>
            <p className="text-sm font-semibold text-text-primary truncate w-full max-w-[240px]">
              {selectedFile.name}
            </p>
            <p className="text-xs text-text-tertiary mt-1 mb-3">
              {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
            </p>
            <button 
              onClick={clearFile}
              className="text-xs font-semibold text-status-rejected-text hover:text-red-400 px-3 py-1.5 bg-status-rejected-bg border border-status-rejected-border rounded-lg transition-colors pointer-events-auto relative z-30"
            >
              Remove File
            </button>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center p-6 text-center z-10 pointer-events-none">
            <div className={`p-3 rounded-full mb-3 text-text-tertiary bg-bg-surface-hover border border-border-subtle transition-transform duration-200 group-hover:scale-110 ${isDragging ? "text-accent-primary scale-110" : ""}`}>
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="17 8 12 3 7 8"></polyline><line x1="12" x2="12" y1="3" y2="15"></line></svg>
            </div>
            <p className="mb-1 text-sm font-semibold text-text-secondary">
              <span className="text-accent-primary">Click to upload</span> or drag and drop
            </p>
            <p className="text-xs text-text-tertiary">
              PDF, JPG, PNG (Max 10MB)
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default FileUpload;

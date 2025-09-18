// File upload component with drag & drop and validation

import React, { useState, useRef } from 'react';
import { Upload, FileText, AlertCircle, CheckCircle } from 'lucide-react';
import { UploadedFile } from '../types';

interface FileUploadProps {
  onFileUpload: (file: UploadedFile) => Promise<void>;
  uploading: boolean;
}

export const FileUpload: React.FC<FileUploadProps> = ({ onFileUpload, uploading }) => {
  const [dragOver, setDragOver] = useState(false);
  const [uploadStatus, setUploadStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState<string>('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      handleFileSelection(files[0]);
    }
  };

  const handleFileSelection = async (file: File) => {
    const uploadedFile: UploadedFile = {
      file,
      name: file.name,
      size: file.size,
      type: file.type
    };

    try {
      setUploadStatus('idle');
      setErrorMessage('');
      await onFileUpload(uploadedFile);
      setUploadStatus('success');
    } catch (error) {
      setUploadStatus('error');
      setErrorMessage(error instanceof Error ? error.message : 'Upload failed');
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      handleFileSelection(files[0]);
    }
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <div className="w-full max-w-md mx-auto">
      <div
        className={`
          relative border-2 border-dashed rounded-lg p-6 text-center transition-colors
          ${dragOver ? 'border-blue-400 bg-blue-50' : 'border-gray-300'}
          ${uploading ? 'opacity-50 pointer-events-none' : 'hover:border-gray-400'}
        `}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept=".csv,.pdf,.txt"
          onChange={handleInputChange}
          className="hidden"
          disabled={uploading}
        />

        <div className="flex flex-col items-center">
          {uploading ? (
            <>
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mb-3"></div>
              <p className="text-sm font-medium text-gray-600">Processing your file...</p>
              <p className="text-xs text-gray-400 mt-1">AI is parsing your bank statement</p>
            </>
          ) : (
            <>
              <Upload className="h-8 w-8 text-gray-400 mb-3" />
              <p className="text-sm font-medium text-gray-700 mb-1">
                Drop your bank statement here
              </p>
              <p className="text-xs text-gray-500 mb-4">
                Or click to browse (CSV, PDF, TXT)
              </p>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="px-4 py-2 bg-blue-500 text-white text-sm font-medium rounded-lg hover:bg-blue-600 transition-colors"
              >
                Choose File
              </button>
            </>
          )}
        </div>
      </div>

      {/* Status Messages */}
      {uploadStatus === 'success' && (
        <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-lg flex items-center">
          <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
          <p className="text-sm font-medium text-green-800">
            File uploaded and processed successfully!
          </p>
        </div>
      )}

      {uploadStatus === 'error' && (
        <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg flex items-center">
          <AlertCircle className="h-5 w-5 text-red-500 mr-2" />
          <div>
            <p className="text-sm font-medium text-red-800">Upload failed</p>
            <p className="text-xs text-red-600 mt-1">{errorMessage}</p>
          </div>
        </div>
      )}

      {/* File Format Guide */}
      <div className="mt-6 text-xs text-gray-500">
        <p className="font-medium mb-2">Supported formats:</p>
        <div className="space-y-1">
          <div className="flex items-center">
            <FileText className="h-3 w-3 mr-2" />
            <span>CSV - Comma separated values</span>
          </div>
          <div className="flex items-center">
            <FileText className="h-3 w-3 mr-2" />
            <span>PDF - Bank statement documents</span>
          </div>
          <div className="flex items-center">
            <FileText className="h-3 w-3 mr-2" />
            <span>TXT - Plain text files</span>
          </div>
        </div>
        <p className="mt-2 text-gray-400">Maximum file size: 5MB</p>
      </div>
    </div>
  );
};
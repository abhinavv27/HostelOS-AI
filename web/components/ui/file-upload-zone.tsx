"use client";

import { useState, useRef } from "react";
import { Upload, X, FileText, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/cn";

interface FileUploadZoneProps {
  onFilesChange?: (files: File[]) => void;
  accept?: string;
  maxSizeMB?: number;
  label?: string;
}

export function FileUploadZone({
  onFilesChange,
  accept = "image/*,application/pdf",
  maxSizeMB = 5,
  label = "Upload attachments (photos, documents, etc.)"
}: FileUploadZoneProps) {
  const [files, setFiles] = useState<File[]>([]);
  const [isDragActive, setIsDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setIsDragActive(true);
    } else if (e.type === "dragleave") {
      setIsDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const validFiles = Array.from(e.dataTransfer.files).filter(
        (file) => file.size <= maxSizeMB * 1024 * 1024
      );
      const newFiles = [...files, ...validFiles];
      setFiles(newFiles);
      onFilesChange?.(newFiles);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const validFiles = Array.from(e.target.files).filter(
        (file) => file.size <= maxSizeMB * 1024 * 1024
      );
      const newFiles = [...files, ...validFiles];
      setFiles(newFiles);
      onFilesChange?.(newFiles);
    }
  };

  const removeFile = (indexToRemove: number) => {
    const newFiles = files.filter((_, idx) => idx !== indexToRemove);
    setFiles(newFiles);
    onFilesChange?.(newFiles);
  };

  const triggerInputClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="space-y-2">
      <label className="text-sm font-medium text-primary">{label}</label>
      <div
        onDragEnter={handleDrag}
        onDragOver={handleDrag}
        onDragLeave={handleDrag}
        onDrop={handleDrop}
        onClick={triggerInputClick}
        className={cn(
          "relative flex flex-col items-center justify-center rounded-xl border-2 border-dashed p-6 text-center cursor-pointer transition-all duration-300",
          isDragActive
            ? "border-accent bg-accent/5 scale-[0.99]"
            : "border-border bg-surface hover:border-border-hover hover:bg-elevated"
        )}
      >
        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept={accept}
          onChange={handleFileInput}
          className="hidden"
        />

        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-base text-secondary mb-3">
          <Upload className="h-5 w-5 text-accent" />
        </div>

        <p className="text-sm font-medium text-primary mb-1">
          Drag & drop files here, or <span className="text-accent hover:underline">browse</span>
        </p>
        <p className="text-xs text-tertiary">
          Supports PNG, JPG, or PDF (Max size {maxSizeMB}MB)
        </p>
      </div>

      {files.length > 0 && (
        <div className="space-y-2 pt-2">
          {files.map((file, idx) => (
            <div
              key={idx}
              className="flex items-center justify-between rounded-lg border border-border bg-surface p-2.5 text-sm transition-all"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-accent/10 text-accent">
                  <FileText className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <p className="truncate font-medium text-primary">{file.name}</p>
                  <p className="text-xs text-tertiary">{(file.size / 1024).toFixed(1)} KB</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-success shrink-0" />
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    removeFile(idx);
                  }}
                  className="flex h-7 w-7 items-center justify-center rounded-md text-tertiary hover:bg-elevated hover:text-danger transition-colors"
                  title="Remove file"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

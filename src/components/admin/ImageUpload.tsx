import { useState, useRef, useCallback } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Upload, X, Loader2, ImageIcon } from "lucide-react";

interface ImageUploadProps {
  /** Current image URL (from CMS or static fallback) */
  value: string;
  /** Called with the new public URL after upload, or "" on remove */
  onChange: (url: string) => void;
  /** Storage path inside the site-media bucket, e.g. "hero/photo" */
  storagePath: string;
  /** Label shown above the upload area */
  label: string;
  className?: string;
}

const ImageUpload = ({ value, onChange, storagePath, label, className = "" }: ImageUploadProps) => {
  const [uploading, setUploading] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const upload = useCallback(
    async (file: File) => {
      if (!file.type.startsWith("image/")) return;
      setUploading(true);
      try {
        const ext = file.name.split(".").pop() || "png";
        const path = `${storagePath}.${ext}`;

        // Upsert: remove old file first (ignore errors if not exists)
        await supabase.storage.from("site-media").remove([path]);

        const { error } = await supabase.storage.from("site-media").upload(path, file, {
          cacheControl: "3600",
          upsert: true,
        });
        if (error) throw error;

        const { data: urlData } = supabase.storage.from("site-media").getPublicUrl(path);
        // Append cache-bust param
        onChange(`${urlData.publicUrl}?t=${Date.now()}`);
      } catch (err) {
        console.error("Upload failed:", err);
      } finally {
        setUploading(false);
      }
    },
    [storagePath, onChange]
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragOver(false);
      const file = e.dataTransfer.files?.[0];
      if (file) upload(file);
    },
    [upload]
  );

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) upload(file);
    e.target.value = "";
  };

  const remove = () => onChange("");

  const hasImage = value && value.length > 0;

  return (
    <div className={className}>
      <label className="text-xs text-muted-foreground uppercase tracking-wider mb-1.5 block">{label}</label>

      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={handleDrop}
        onClick={() => !uploading && inputRef.current?.click()}
        className={`
          relative border-2 border-dashed rounded-lg cursor-pointer transition-all overflow-hidden
          ${dragOver ? "border-primary bg-primary/5" : "border-border hover:border-primary/50"}
          ${hasImage ? "p-0" : "p-6"}
        `}
      >
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleFileChange}
        />

        {uploading && (
          <div className="absolute inset-0 bg-background/80 flex items-center justify-center z-10">
            <Loader2 className="h-6 w-6 animate-spin text-primary" />
          </div>
        )}

        {hasImage ? (
          <div className="relative group">
            <img
              src={value}
              alt={label}
              className="w-full h-48 object-cover"
            />
            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  inputRef.current?.click();
                }}
                className="bg-primary text-primary-foreground p-2 rounded-lg hover:brightness-90 transition-all"
              >
                <Upload className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  remove();
                }}
                className="bg-destructive text-destructive-foreground p-2 rounded-lg hover:brightness-90 transition-all"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-2 text-muted-foreground">
            <ImageIcon className="h-8 w-8" />
            <p className="text-xs">Click or drag image here</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ImageUpload;

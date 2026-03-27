"use client";

import Image from "next/image";
import { useRef, type ChangeEvent } from "react";
import { Loader2, Trash2, UploadCloud } from "lucide-react";

import { useUploadThing } from "@/lib/uploadthing-client";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { toast } from "@/components/ui/toast";

interface ImageUploadFieldProps {
  value: string | string[];
  onChange: (value: string | string[]) => void;
  multiple?: boolean;
  label?: string;
}

function asArray(value: string | string[]) {
  return Array.isArray(value) ? value : value ? [value] : [];
}

export function ImageUploadField({
  value,
  onChange,
  multiple = false,
  label = "Upload image",
}: ImageUploadFieldProps) {
  const images = asArray(value);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const { startUpload, isUploading } = useUploadThing("imageUploader", {
    onClientUploadComplete: (response) => {
      const uploaded = response.map((item) => item.serverData.url);
      if (multiple) {
        onChange([...images, ...uploaded]);
      } else {
        onChange(uploaded[0] ?? "");
      }
      if (inputRef.current) {
        inputRef.current.value = "";
      }
      toast("Upload complete");
    },
    onUploadError: (error) => {
      if (inputRef.current) {
        inputRef.current.value = "";
      }
      toast(error.message || "Upload failed");
    },
  });

  async function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    const selectedFiles = Array.from(event.target.files ?? []);
    if (selectedFiles.length === 0) {
      return;
    }

    try {
      await startUpload(selectedFiles);
    } catch (error) {
      toast(error instanceof Error ? error.message : "Upload failed");
    }
  }

  return (
    <div className="space-y-4">
      <div className="rounded-[24px] border border-dashed border-[var(--admin-border)] bg-[var(--admin-bg)] p-4">
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          multiple={multiple}
          className="sr-only"
          onChange={handleFileChange}
        />
        <div className="flex flex-col items-start gap-3 text-left">
          <Button
            type="button"
            onClick={() => inputRef.current?.click()}
            disabled={isUploading}
            className="rounded-xl bg-[var(--admin-primary)] px-4 py-2 text-white hover:bg-[var(--admin-primary-hover)] disabled:bg-[var(--admin-bg-elevated)] disabled:text-[var(--admin-text)]"
          >
            {isUploading ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <UploadCloud className="mr-2 h-4 w-4" />
            )}
            {isUploading ? "Uploading..." : label}
          </Button>
          <p className="text-xs text-[var(--admin-text-muted)]">
            {multiple
              ? "Upload one or more images for this section."
              : "Upload a single image for this field."}
          </p>
        </div>
      </div>

      {images.length > 0 ? (
        <div
          className={cn(
            "grid gap-3",
            multiple ? "grid-cols-2 lg:grid-cols-3" : "grid-cols-1",
          )}
        >
          {images.map((imageUrl, index) => (
            <div
              key={`${imageUrl}-${index}`}
              className="relative overflow-hidden rounded-[24px] border border-[var(--admin-border-subtle)] bg-[var(--admin-bg)]"
            >
              <Image
                src={imageUrl}
                alt=""
                width={960}
                height={720}
                sizes={multiple ? "(min-width: 1024px) 20vw, 45vw" : "100vw"}
                className="h-44 w-full object-cover"
              />
              <div className="flex items-center justify-between gap-2 border-t border-[var(--admin-border-subtle)] px-3 py-2">
                <p className="truncate text-xs text-[var(--admin-text-secondary)]">
                  {imageUrl}
                </p>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-sm"
                  className="text-[var(--admin-text-muted)] hover:bg-white/5 hover:text-white"
                  onClick={() => {
                    if (multiple) {
                      onChange(images.filter((_, imageIndex) => imageIndex !== index));
                    } else {
                      onChange("");
                    }
                  }}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
}

import { useRef, ChangeEvent } from 'react';
import { Upload, Camera } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ImageUploadProps {
  onImageSelect: (file: File) => void;
  isLoading?: boolean;
  className?: string;
}

export function ImageUpload({ onImageSelect, isLoading, className }: ImageUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleClick = () => {
    inputRef.current?.click();
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onImageSelect(file);
    }
    // Reset input so same file can be selected again
    e.target.value = '';
  };

  return (
    <div className={cn('w-full', className)}>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        capture="environment"
        onChange={handleChange}
        className="hidden"
        disabled={isLoading}
      />
      <button
        onClick={handleClick}
        disabled={isLoading}
        className={cn(
          'upload-zone w-full cursor-pointer',
          isLoading && 'opacity-50 cursor-not-allowed'
        )}
      >
        <div className="flex items-center justify-center gap-3 text-primary">
          <Camera className="w-8 h-8" />
          <Upload className="w-8 h-8" />
        </div>
        <p className="text-lg font-medium text-foreground">
          {isLoading ? 'Analyserar...' : 'Tryck för att ladda upp bild'}
        </p>
        <p className="text-sm text-muted-foreground">
          Ta en bild eller välj från galleriet
        </p>
      </button>
    </div>
  );
}

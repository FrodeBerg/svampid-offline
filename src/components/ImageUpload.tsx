import { useRef, ChangeEvent } from 'react';
import { Upload, Camera } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from './ui/button';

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
    <div >
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        onChange={handleChange}
        className="hidden"
        disabled={isLoading}
      />
      <Button
        variant="secondary"
        size="icon"
        className="h-14 w-14 rounded-full"
        onClick={handleClick}
      >
        <Upload className="h-7 w-7" />
      </Button>

    </div>
  );
}

import { Loader2 } from 'lucide-react';

export function AnalysisLoader() {
  return (
    <div className="flex flex-col items-center justify-center py-12 gap-4">
      <div className="relative">
        <div className="w-16 h-16 rounded-full border-4 border-muted" />
        <Loader2 className="w-16 h-16 text-primary animate-spin absolute inset-0" />
      </div>
      <div className="text-center">
        <p className="font-medium text-foreground">Analyserar bild...</p>
        <p className="text-sm text-muted-foreground mt-1">
          Söker igenom svampbiblioteket
        </p>
      </div>
    </div>
  );
}

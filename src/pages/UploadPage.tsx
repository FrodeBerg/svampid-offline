import { useState, useCallback, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, RotateCcw } from 'lucide-react';
import { PageLayout } from '@/components/PageLayout';
import { BottomNav } from '@/components/BottomNav';
import { ImageUpload } from '@/components/ImageUpload';
import { Mushroom } from '@/data/mushrooms';
import { AnalysisLoader } from '@/components/AnalysisLoader';
import { Disclaimer } from '@/components/Warnings';
import { analyzeImage, createImagePreview, revokeImagePreview, AnalysisResult } from '@/services/analyzer';

type UploadState = 'idle' | 'analyzing' | 'results';

export default function UploadPage() {
  const navigate = useNavigate();
  const [state, setState] = useState<UploadState>('idle');
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [results, setResults] = useState<AnalysisResult[]>([]);

  // Cleanup preview URL on unmount
  useEffect(() => {
    return () => {
      if (previewUrl) {
        revokeImagePreview(previewUrl);
      }
    };
  }, [previewUrl]);

  const handleImageSelect = useCallback(async (file: File) => {
    // Create preview
    const url = createImagePreview(file);
    setPreviewUrl(url);
    setState('analyzing');

    try {
      const analysisResults = await analyzeImage(file);
      setResults(analysisResults);
      setState('results');
    } catch (error) {
      console.error('Analysis failed:', error);
      setState('idle');
    }
  }, []);

  const handleReset = useCallback(() => {
    if (previewUrl) {
      revokeImagePreview(previewUrl);
    }
    setPreviewUrl(null);
    setResults([]);
    setState('idle');
  }, [previewUrl]);

  return (
    <>
      <PageLayout>
        {/* Header */}
        <div className="flex items-center gap-4 mb-6">
          <button
            onClick={() => navigate(-1)}
            className="p-2 -ml-2 rounded-xl hover:bg-muted transition-colors touch-manipulation"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
          <h1 className="text-2xl font-bold">Identifiera svamp</h1>
        </div>

        {/* Content based on state */}
        {state === 'idle' && (
          <div className="animate-fade-in">
            <ImageUpload onImageSelect={handleImageSelect} />
            <div className="mt-6">
              <Disclaimer />
            </div>
          </div>
        )}

        {previewUrl && (
          <div className="mb-6">
            <img
              src={previewUrl}
              alt="Analyserad bild"
              className="w-full h-48 object-cover rounded-3xl"
            />
          </div>
        )}

        {state === 'analyzing' && (
          <div className="animate-fade-in">
            <AnalysisLoader />
          </div>
        )}

        {state === 'results' && (
          <div className="animate-fade-in space-y-6">
            {/* Results Header */}
            <div>
              <h2 className="text-lg font-semibold mb-1">Möjliga matchningar</h2>
              <p className="text-sm text-muted-foreground">
                Baserat på bildanalys hittades {Math.min(results.length, 2)} möjliga svampar
              </p>
            </div>

            {/* Results List */}
            <div className="space-y-4">
              {results.slice(0, 2).map((result) => (
                <ResultCard
                  key={result.mushroom.id}
                  mushroom={result.mushroom}
                  probability={result.probability}
                />
              ))}
            </div>

            {/* Disclaimer */}
            <Disclaimer />
          </div>
        )}
      </PageLayout>
      <BottomNav />
    </>
  );
}

function ResultCard({ mushroom, probability }: { mushroom: Mushroom; probability: number }) {
  return (
    <div className="card-nature w-full text-left">
      <div className="flex gap-4">
        <img
          src={mushroom.image}
          alt={mushroom.name}
          className="w-28 h-28 rounded-2xl object-contain bg-muted/40 flex-shrink-0"
        />
        <div className="space-y-2">
          <h3 className="font-semibold text-foreground text-lg">
            {mushroom.name}
          </h3>
          <p className="text-sm text-muted-foreground">
            Sannolikhet: {probability.toFixed(2)}
          </p>
          <p className="text-sm text-muted-foreground">
            {mushroom.description}
          </p>
          <div className="text-sm text-muted-foreground">
            <span className="font-medium text-foreground">Utseende:</span>{' '}
            {mushroom.color}. Hatt: {mushroom.capShape}.
          </div>
        </div>
      </div>
    </div>
  );
}

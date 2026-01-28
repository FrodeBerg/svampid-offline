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

        {state === 'analyzing' && (
          <div className="animate-fade-in">
            {/* Preview Image */}
            {previewUrl && (
              <div className="mb-6">
                <img
                  src={previewUrl}
                  alt="Uppladdad bild"
                  className="w-full h-48 object-cover rounded-3xl"
                />
              </div>
            )}
            <AnalysisLoader />
          </div>
        )}

        {state === 'results' && (
          <div className="animate-fade-in space-y-6">
            {/* Preview Image */}
            {previewUrl && (
              <div className="relative">
                <img
                  src={previewUrl}
                  alt="Analyserad bild"
                  className="w-full h-40 object-cover rounded-3xl"
                />
                <button
                  onClick={handleReset}
                  className="absolute top-3 right-3 p-2 bg-card/90 backdrop-blur rounded-xl shadow-soft hover:bg-card transition-colors touch-manipulation"
                >
                  <RotateCcw className="w-5 h-5" />
                </button>
              </div>
            )}

            {/* Results Header */}
            <div>
              <h2 className="text-lg font-semibold mb-1">Möjliga matchningar</h2>
              <p className="text-sm text-muted-foreground">
                Baserat på bildanalys hittades {Math.min(results.length, 2)} möjliga svampar
              </p>
            </div>

            {/* Results List */}
            <div className="grid grid-cols-2 gap-4">
              {results.slice(0, 2).map((result) => (
                <ResultCard key={result.mushroom.id} mushroom={result.mushroom} />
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

function ResultCard({ mushroom }: { mushroom: Mushroom }) {
  return (
    <div className="card-nature w-full text-left">
      <img
        src={mushroom.image}
        alt={mushroom.name}
        className="w-full h-44 rounded-2xl object-cover"
      />
      <div className="mt-4 space-y-2">
        <h3 className="font-semibold text-foreground text-lg">
          {mushroom.name}
        </h3>
        <p className="text-sm text-muted-foreground">
          {mushroom.description}
        </p>
        <div className="text-sm text-muted-foreground">
          <span className="font-medium text-foreground">Utseende:</span>{' '}
          {mushroom.color}. Hatt: {mushroom.capShape}.
        </div>
      </div>
    </div>
  );
}

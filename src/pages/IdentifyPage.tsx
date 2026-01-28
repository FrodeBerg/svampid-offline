import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { PageLayout } from '@/components/PageLayout';
import { Mushroom } from '@/data/mushrooms';
import { AnalysisLoader } from '@/components/AnalysisLoader';
import { Disclaimer } from '@/components/Warnings';
import { analyzeImage, createImagePreview, revokeImagePreview, AnalysisResult } from '@/services/analyzer';

type UploadState = 'analyzing' | 'results';

export default function IdentifyRoute() {
  const navigate = useNavigate();
  const location = useLocation();
  const imageFile: File | null = (location.state as any)?.image || null;

  const [state, setState] = useState<UploadState>('analyzing');
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [results, setResults] = useState<AnalysisResult[]>([]);

  // Create preview and analyze image on mount
  useEffect(() => {
    if (!imageFile) {
      // If no image was passed, navigate back immediately
      navigate(-1);
      return;
    }

    const url = createImagePreview(imageFile);
    setPreviewUrl(url);
    setState('analyzing');

    analyzeImage(imageFile)
      .then((res) => {
        setResults(res);
        setState('results');
      })
      .catch((err) => {
        console.error('Analysis failed:', err);
        navigate(-1); // Go back on error
      });

    return () => {
      if (url) revokeImagePreview(url);
    };
  }, [imageFile, navigate]);

  return (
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

      {/* Content */}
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
          <div>
            <h2 className="text-lg font-semibold mb-1">Möjliga matchningar</h2>
            <p className="text-sm text-muted-foreground">
              Baserat på bildanalys hittades {Math.min(results.length, 2)} möjliga svampar
            </p>
          </div>

          <div className="space-y-4">
            {results.slice(0, 2).map((result) => (
              <ResultCard key={result.mushroom.id} mushroom={result.mushroom} />
            ))}
          </div>

          <Disclaimer />
        </div>
      )}
    </PageLayout>
  );
}

function ResultCard({ mushroom }: { mushroom: Mushroom }) {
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
          {mushroom.description}
        </p>
        <div className="text-sm text-muted-foreground">
          <span className="font-medium text-foreground">Utseende:</span>{' '}
          {mushroom.color}. Hatt: {mushroom.capShape}. Växtplats: {mushroom.habitat}
        </div>
        </div>
      </div>
    </div>
  );
}

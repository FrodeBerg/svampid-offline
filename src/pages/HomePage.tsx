import { useNavigate } from 'react-router-dom';
import { Upload, BookOpen, Leaf } from 'lucide-react';
import { PageLayout } from '@/components/PageLayout';
import { BottomNav } from '@/components/BottomNav';
import { Button } from '@/components/ui/button';
import { useState, useCallback, useEffect } from 'react';
import { ArrowLeft, RotateCcw } from 'lucide-react';
import { ImageUpload } from '@/components/ImageUpload';
import { MushroomCard } from '@/components/MushroomCard';
import { ConfidenceBadge } from '@/components/ConfidenceBadge';
import { AnalysisLoader } from '@/components/AnalysisLoader';
import { Disclaimer } from '@/components/Warnings';
import { analyzeImage, createImagePreview, revokeImagePreview, AnalysisResult } from '@/services/analyzer';

type UploadState = 'idle' | 'analyzing' | 'results';
export default function HomePage() {
  const navigate = useNavigate();
  const [state, setState] = useState<UploadState>('idle');
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [results, setResults] = useState<AnalysisResult[]>([]);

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
      <PageLayout className="flex flex-col">
        {/* Hero Section */}
        
        <div className="flex-1 flex flex-col items-center justify-center text-center py-8">


          <div className="w-full flex flex-row items-center justify-center gap-8 mt-auto pb-6">
              
              {/* Upload */}

              <ImageUpload onImageSelect={(file) => navigate('/identify', { state: { image: file } })} />

              <button
                className="
                  h-20 w-20 rounded-full
                  border-4 border-white
                  bg-transparent
                  shadow-lg
                  active:scale-95
                  transition
                "
                aria-label="Take photo"
              />

              {/* Library */}
              <Button
                variant="outline"
                size="icon"
                className="h-14 w-14 rounded-full"
                onClick={() => navigate('/library')}  
              >
                <BookOpen className="h-7 w-7" />
              </Button>

            </div>
        </div>
      </PageLayout>
    </>
  );
}

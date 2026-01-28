import { useNavigate } from 'react-router-dom';
import { Upload, BookOpen, Leaf } from 'lucide-react';
import { PageLayout } from '@/components/PageLayout';
import { BottomNav } from '@/components/BottomNav';

export default function HomePage() {
  const navigate = useNavigate();

  return (
    <>
      <PageLayout className="flex flex-col">
        {/* Hero Section */}
        <div className="flex-1 flex flex-col items-center justify-center text-center py-8">
          {/* App Icon */}
          <div className="w-24 h-24 rounded-3xl bg-primary flex items-center justify-center mb-6 shadow-lifted animate-fade-in">
            <Leaf className="w-12 h-12 text-primary-foreground" />
          </div>

          {/* Title */}
          <h1 className="text-3xl font-bold text-foreground mb-3 animate-fade-in">
            SvampID
            <span className="text-primary"> (Offline)</span>
          </h1>

          {/* Description */}
          <p className="text-muted-foreground text-lg max-w-xs mx-auto mb-10 animate-fade-in">
            Ladda upp en bild på en svamp och få en offline-baserad identifiering.
          </p>

          {/* Action Buttons */}
          <div className="w-full max-w-xs space-y-4 animate-fade-in">
            <button
              onClick={() => navigate('/upload')}
              className="btn-primary w-full flex items-center justify-center gap-3"
            >
              <Upload className="w-5 h-5" />
              Ladda upp bild
            </button>

            <button
              onClick={() => navigate('/library')}
              className="btn-secondary w-full flex items-center justify-center gap-3"
            >
              <BookOpen className="w-5 h-5" />
              Svampbibliotek
            </button>
          </div>
        </div>

        {/* Footer Info */}
        <div className="text-center text-xs text-muted-foreground pb-4">
          <p>Fungerar 100% offline • Ingen internetanslutning krävs</p>
        </div>
      </PageLayout>
      <BottomNav />
    </>
  );
}

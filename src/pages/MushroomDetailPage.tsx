import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, MapPin, Palette, Circle } from 'lucide-react';
import { PageLayout } from '@/components/PageLayout';
import { BottomNav } from '@/components/BottomNav';
import { EdibleBadge } from '@/components/EdibleBadge';
import { PoisonWarning } from '@/components/Warnings';
import { mushrooms } from '@/data/mushrooms';

export default function MushroomDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const mushroom = mushrooms.find((m) => m.id === id);

  if (!mushroom) {
    return (
      <>
        <PageLayout>
          <div className="flex items-center gap-4 mb-6">
            <button
              onClick={() => navigate(-1)}
              className="p-2 -ml-2 rounded-xl hover:bg-muted transition-colors touch-manipulation"
            >
              <ArrowLeft className="w-6 h-6" />
            </button>
          </div>
          <div className="text-center py-12">
            <p className="text-muted-foreground">Svampen hittades inte</p>
          </div>
        </PageLayout>
        <BottomNav />
      </>
    );
  }

  return (
    <>
      <PageLayout className="!px-0 !pt-0">
        {/* Hero Image */}
        <div className="relative">
          <img
            src={mushroom.image}
            alt={mushroom.name}
            className="w-full h-64 object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
          <button
            onClick={() => navigate(-1)}
            className="absolute top-4 left-4 p-2 bg-card/80 backdrop-blur rounded-xl shadow-soft hover:bg-card transition-colors touch-manipulation safe-top"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="px-5 -mt-8 relative z-10 animate-fade-in">
          {/* Title Card */}
          <div className="card-nature mb-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h1 className="text-2xl font-bold text-foreground">
                  {mushroom.name}
                </h1>
                <p className="text-muted-foreground italic">
                  {mushroom.latinName}
                </p>
              </div>
              <EdibleBadge edible={mushroom.edible} />
            </div>
          </div>

          {/* Warning for poisonous mushrooms */}
          {mushroom.warning && (
            <div className="mb-6">
              <PoisonWarning warning={mushroom.warning} />
            </div>
          )}

          {/* Description */}
          <div className="mb-6">
            <h2 className="text-lg font-semibold mb-2">Beskrivning</h2>
            <p className="text-muted-foreground leading-relaxed">
              {mushroom.description}
            </p>
          </div>

          {/* Details */}
          <div className="space-y-4 mb-8">
            <h2 className="text-lg font-semibold">Kännetecken</h2>

            <div className="card-nature space-y-4">
              <div className="flex items-start gap-3">
                <Palette className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-sm">Färg</p>
                  <p className="text-sm text-muted-foreground">{mushroom.color}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Circle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-sm">Hattform</p>
                  <p className="text-sm text-muted-foreground">{mushroom.capShape}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-sm">Växtplats</p>
                  <p className="text-sm text-muted-foreground">{mushroom.habitat}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </PageLayout>
      <BottomNav />
    </>
  );
}

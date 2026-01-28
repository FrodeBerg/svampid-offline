import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Search } from 'lucide-react';
import { useState } from 'react';
import { PageLayout } from '@/components/PageLayout';
import { BottomNav } from '@/components/BottomNav';
import { MushroomCard } from '@/components/MushroomCard';
import { mushrooms } from '@/data/mushrooms';

export default function LibraryPage() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');

  const filteredMushrooms = mushrooms.filter(
    (m) =>
      m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.latinName.toLowerCase().includes(searchQuery.toLowerCase())
  );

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
          <h1 className="text-2xl font-bold">Svampbibliotek</h1>
        </div>

        {/* Search Bar */}
        <div className="relative mb-6">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Sök svamp..."
            className="w-full pl-12 pr-4 py-3 rounded-2xl bg-card border border-border focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all"
          />
        </div>

        {/* Info Text */}
        <p className="text-sm text-muted-foreground mb-4">
          {filteredMushrooms.length} svampar i biblioteket
        </p>

        {/* Mushroom List */}
        <div className="space-y-3 animate-fade-in">
          {filteredMushrooms.map((mushroom) => (
            <MushroomCard key={mushroom.id} mushroom={mushroom} />
          ))}
        </div>

        {filteredMushrooms.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">Inga svampar hittades</p>
          </div>
        )}
      </PageLayout>
      <BottomNav />
    </>
  );
}

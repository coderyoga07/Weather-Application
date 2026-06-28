import { useLocationStore } from '@/store/location';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { MapPin, X } from 'lucide-react';
import { motion } from 'framer-motion';

export function FavoritesList() {
  const { favorites, setCurrentLocation, removeFavorite, currentLocation } = useLocationStore();

  if (favorites.length === 0) return null;

  return (
    <Card className="bg-card/60 backdrop-blur-md border-white/10 shadow-lg mt-6">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg flex items-center gap-2">
          <MapPin className="h-5 w-5 text-primary" />
          Saved Locations
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-wrap gap-3">
          {favorites.map((fav) => {
            const isActive = currentLocation?.latitude === fav.latitude && currentLocation?.longitude === fav.longitude;
            
            return (
              <motion.div 
                key={`${fav.latitude}-${fav.longitude}`}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                layout
              >
                <div 
                  className={`
                    group flex items-center gap-2 px-3 py-2 rounded-full cursor-pointer transition-colors border
                    ${isActive 
                      ? 'bg-primary text-primary-foreground border-primary' 
                      : 'bg-background/50 hover:bg-accent border-border'}
                  `}
                  onClick={() => setCurrentLocation(fav)}
                >
                  <span className="text-sm font-medium">{fav.name}</span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      removeFavorite(fav.latitude, fav.longitude);
                    }}
                    className={`
                      ml-1 p-0.5 rounded-full transition-colors opacity-70 hover:opacity-100
                      ${isActive ? 'hover:bg-primary-foreground/20' : 'hover:bg-background'}
                    `}
                  >
                    <X className="h-3 w-3" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}

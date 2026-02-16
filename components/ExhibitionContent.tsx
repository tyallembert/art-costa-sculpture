import React from 'react';
import { Exhibition } from '@/types/exhibitions';
import { MapPin, Calendar } from 'lucide-react';

type Props = {
  exhibitions: Exhibition[];
};

function ExhibitionContent({ exhibitions }: Props) {
  // Sort exhibitions by date (newest first)
  const sortedExhibitions = [...exhibitions].sort((a, b) => {
    const dateA = new Date(a.date).getTime();
    const dateB = new Date(b.date).getTime();
    return dateB - dateA;
  });

  return (
    <div className="relative">
      {/* Timeline line */}
      <div className="absolute left-4 md:left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-muted-foreground/40 via-muted-foreground/20 to-transparent" />

      <div className="space-y-8">
        {sortedExhibitions.map((exhibition, index) => {
          const year = new Date(exhibition.date).getUTCFullYear();
          const isValidYear = !isNaN(year);

          return (
            <div key={exhibition.id} className="relative flex gap-6 md:gap-8">
              {/* Timeline dot */}
              <div className="relative z-10 flex-shrink-0">
                <div className="w-8 h-8 md:w-12 md:h-12 rounded-full bg-background border-2 border-muted-foreground/30 flex items-center justify-center">
                  <div className="w-3 h-3 md:w-4 md:h-4 rounded-full bg-muted-foreground/60" />
                </div>
              </div>

              {/* Content card */}
              <div className="flex-1 pb-2">
                <div className="group p-4 md:p-5 rounded-xl bg-card border border-border/50 hover:border-border hover:shadow-md transition-all duration-300">
                  {/* Year badge */}
                  {isValidYear && (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-muted text-xs font-medium text-muted-foreground mb-3">
                      <Calendar className="w-3 h-3" />
                      {year}
                    </span>
                  )}

                  {/* Title */}
                  <h3 className="font-semibold text-lg md:text-xl text-foreground group-hover:text-foreground/90 transition-colors">
                    {exhibition.title}
                  </h3>

                  {/* Location */}
                  <div className="flex items-center gap-1.5 mt-2 text-muted-foreground">
                    <MapPin className="w-4 h-4 flex-shrink-0" />
                    <span className="text-sm">{exhibition.location}</span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default ExhibitionContent;

import { Sparkles } from 'lucide-react';

interface AnnouncementBarProps {
  text: string;
}

export function AnnouncementBar({ text }: AnnouncementBarProps) {
  return (
    <div className="border-b border-gold/30 bg-maroon px-4 py-1.5 text-center text-ivory">
      <div className="mx-auto flex max-w-7xl items-center justify-center gap-2 text-[11px] font-medium tracking-[0.14em] uppercase sm:text-xs">
        <Sparkles className="hidden h-3.5 w-3.5 shrink-0 text-gold-light sm:inline-block" aria-hidden="true" />
        <p className="leading-snug text-ivory/95">{text}</p>
        <Sparkles className="hidden h-3.5 w-3.5 shrink-0 text-gold-light sm:inline-block" aria-hidden="true" />
      </div>
    </div>
  );
}

interface AnnouncementBarProps {
  text: string;
}

export function AnnouncementBar({ text }: AnnouncementBarProps) {
  if (!text?.trim()) return null;

  return (
    <div className="border-b border-gold/25 bg-maroon-deep px-3 py-1 text-center text-ivory">
      <p className="mx-auto max-w-7xl truncate text-[10px] font-medium uppercase tracking-[0.14em] text-gold-light/95 sm:text-[11px]">
        {text}
      </p>
    </div>
  );
}

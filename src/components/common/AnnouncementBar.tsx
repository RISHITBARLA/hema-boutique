interface AnnouncementBarProps {
  text: string;
}

export function AnnouncementBar({ text }: AnnouncementBarProps) {
  return (
    <div className="bg-maroon px-4 py-2 text-center text-ivory">
      <p className="mx-auto max-w-7xl text-balance text-[11px] font-medium leading-snug tracking-[0.04em] sm:text-xs sm:tracking-[0.08em]">
        {text}
      </p>
    </div>
  );
}

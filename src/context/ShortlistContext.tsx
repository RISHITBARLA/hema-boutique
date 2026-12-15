import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';

const STORAGE_KEY = 'hema_bridal_shortlist_v1';

interface ShortlistContextValue {
  shortlistedIds: string[];
  isShortlisted: (designId: string) => boolean;
  toggleShortlist: (designId: string) => void;
  removeShortlist: (designId: string) => void;
  clearShortlist: () => void;
  isDrawerOpen: boolean;
  setDrawerOpen: (open: boolean) => void;
}

const ShortlistContext = createContext<ShortlistContextValue | null>(null);

function readStoredIds(): string[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter((item): item is string => typeof item === 'string')
      : [];
  } catch {
    return [];
  }
}

export function ShortlistProvider({ children }: { children: ReactNode }) {
  const [shortlistedIds, setShortlistedIds] = useState<string[]>(() =>
    typeof window !== 'undefined' ? readStoredIds() : [],
  );
  const [isDrawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(shortlistedIds));
    } catch {
      // Ignore storage quota or private mode failures
    }
  }, [shortlistedIds]);

  const isShortlisted = useCallback(
    (designId: string) => shortlistedIds.includes(designId),
    [shortlistedIds],
  );

  const toggleShortlist = useCallback((designId: string) => {
    setShortlistedIds((prev) =>
      prev.includes(designId)
        ? prev.filter((id) => id !== designId)
        : [...prev, designId],
    );
  }, []);

  const removeShortlist = useCallback((designId: string) => {
    setShortlistedIds((prev) => prev.filter((id) => id !== designId));
  }, []);

  const clearShortlist = useCallback(() => {
    setShortlistedIds([]);
  }, []);

  const value = useMemo(
    () => ({
      shortlistedIds,
      isShortlisted,
      toggleShortlist,
      removeShortlist,
      clearShortlist,
      isDrawerOpen,
      setDrawerOpen,
    }),
    [
      shortlistedIds,
      isShortlisted,
      toggleShortlist,
      removeShortlist,
      clearShortlist,
      isDrawerOpen,
    ],
  );

  return (
    <ShortlistContext.Provider value={value}>
      {children}
    </ShortlistContext.Provider>
  );
}

export function useShortlist(): ShortlistContextValue {
  const ctx = useContext(ShortlistContext);
  if (!ctx) {
    throw new Error('useShortlist must be used within a ShortlistProvider');
  }
  return ctx;
}

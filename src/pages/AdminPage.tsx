import {
  ExternalLink,
  Grid,
  Loader2,
  LogOut,
  PlusCircle,
  Settings,
} from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AddDesignTab } from '@/components/admin/AddDesignTab';
import { AdminLogin } from '@/components/admin/AdminLogin';
import { ManageDesignsTab } from '@/components/admin/ManageDesignsTab';
import { ShopSettingsTab } from '@/components/admin/ShopSettingsTab';
import { BrandCrest } from '@/components/common/BrandCrest';
import { useSiteData } from '@/context/SiteDataContext';
import { resetPageMeta, setPageMeta, setRobotsNoIndex } from '@/lib/seo';
import {
  type AdminCategory,
  type AdminDesign,
  type AdminSettings,
  checkAdminSession,
  fetchAdminCatalogue,
  fetchAdminSettings,
  loginAdmin,
  logoutAdmin,
} from '@/services/adminApi';

type AdminTab = 'add' | 'designs' | 'settings';

const EMPTY_SETTINGS: AdminSettings = {
  whatsappNumber: '',
  contactPhone: '',
  instagramUrl: '',
  instagramHandle: '',
  businessHours: '',
  address: '',
  announcementText: '',
};

export function AdminPage() {
  const { retry: refreshPublicStore } = useSiteData();
  const [checkingSession, setCheckingSession] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);
  const [serverConfigured, setServerConfigured] = useState(true);

  const [activeTab, setActiveTab] = useState<AdminTab>('add');
  const [loadingData, setLoadingData] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);

  const [designs, setDesigns] = useState<AdminDesign[]>([]);
  const [categories, setCategories] = useState<AdminCategory[]>([]);
  const [settings, setSettings] = useState<AdminSettings>(EMPTY_SETTINGS);

  useEffect(() => {
    setPageMeta({
      title: 'Owner Portal',
      description: 'HEMA BOUTIQUE private shopkeeper management portal.',
      canonicalPath: '/admin',
      noIndex: true,
    });
    return () => {
      setRobotsNoIndex(false);
      resetPageMeta();
    };
  }, []);

  const loadPortalData = useCallback(async () => {
    setLoadingData(true);
    setLoadError(null);
    try {
      const [catalogueRes, settingsRes] = await Promise.all([
        fetchAdminCatalogue(),
        fetchAdminSettings(),
      ]);
      setDesigns(catalogueRes.designs);
      setCategories(catalogueRes.categories);
      setSettings(settingsRes.settings);
    } catch (err: unknown) {
      setLoadError(
        err instanceof Error
          ? err.message
          : 'Unable to load your boutique data right now.',
      );
    } finally {
      setLoadingData(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    checkAdminSession()
      .then((res) => {
        if (cancelled) return;
        setServerConfigured(res.configured);
        setAuthenticated(res.authenticated);
        setCheckingSession(false);
        if (res.authenticated) {
          void loadPortalData();
        }
      })
      .catch(() => {
        if (cancelled) return;
        setServerConfigured(false);
        setAuthenticated(false);
        setCheckingSession(false);
      });

    return () => {
      cancelled = true;
    };
  }, [loadPortalData]);

  const handleLogin = async (password: string) => {
    await loginAdmin(password);
    setAuthenticated(true);
    await loadPortalData();
  };

  const handleLogout = async () => {
    await logoutAdmin();
    setAuthenticated(false);
  };

  if (checkingSession) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-ivory px-4 text-ink">
        <Loader2 className="h-8 w-8 animate-spin text-maroon" aria-hidden="true" />
        <p className="mt-3 text-sm font-medium text-ink-muted">
          Opening Owner Portal...
        </p>
      </div>
    );
  }

  if (!authenticated) {
    return (
      <AdminLogin
        serverConfigured={serverConfigured}
        onLogin={handleLogin}
      />
    );
  }

  return (
    <div className="min-h-screen overflow-x-clip bg-ivory pb-24 text-ink sm:pb-12">
      <a
        href="#admin-main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-sm focus:bg-maroon focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:uppercase focus:tracking-widest focus:text-ivory"
      >
        Skip to owner portal content
      </a>
      {/* Owner Portal Header */}
      <header className="sticky top-0 z-30 border-b border-gold-hairline bg-maroon text-ivory shadow-sm">
        <div className="mx-auto flex max-w-4xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <BrandCrest
              brandName="HEMA BOUTIQUE"
              tone="dark"
              variant="mark"
              size="compact"
            />
            <span className="rounded-full border border-gold/40 bg-maroon-deep px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-gold-light">
              Owner Portal
            </span>
          </div>

          <div className="flex items-center gap-2">
            <Link
              to="/"
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-sm border border-gold/40 px-3 text-xs font-semibold uppercase tracking-[0.1em] text-gold-light transition-colors hover:bg-maroon-hover"
            >
              <span>Live Site</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>

            <button
              type="button"
              onClick={handleLogout}
              aria-label="Log out of Owner Portal"
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-sm border border-ivory/25 bg-maroon-deep px-3 text-xs font-semibold uppercase tracking-[0.1em] text-ivory transition-colors hover:border-gold"
            >
              <LogOut className="h-3.5 w-3.5 text-gold-light" aria-hidden="true" />
              <span className="hidden sm:inline">Log Out</span>
            </button>
          </div>
        </div>

        {/* Desktop / Tablet Top Tabs */}
        <nav
          aria-label="Owner portal tabs"
          className="hidden border-t border-gold/20 bg-ivory sm:block"
        >
          <div className="mx-auto grid max-w-4xl grid-cols-3 gap-2 px-6 py-2">
            {[
              { id: 'add' as const, label: 'Add Design', icon: PlusCircle },
              {
                id: 'designs' as const,
                label: `My Designs (${designs.length})`,
                icon: Grid,
              },
              { id: 'settings' as const, label: 'Shop Settings', icon: Settings },
            ].map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={[
                    'flex min-h-[44px] items-center justify-center gap-2 rounded-sm border text-xs font-semibold uppercase tracking-[0.12em] transition-colors',
                    active
                      ? 'border-gold bg-maroon text-gold-light shadow-sm'
                      : 'border-transparent text-ink-muted hover:bg-ivory-surface hover:text-maroon',
                  ].join(' ')}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </nav>
      </header>

      {/* Main Content */}
      <main id="admin-main" className="mx-auto max-w-4xl px-4 py-6 sm:px-6 sm:py-8">
        <h1 className="sr-only">HEMA BOUTIQUE Owner Portal</h1>
        {loadError ? (
          <div
            role="alert"
            className="mb-6 rounded-sm border border-red-300 bg-white p-5 shadow-luxury"
          >
            <p className="font-serif text-xl font-semibold text-maroon">
              Unable to Load Boutique Data
            </p>
            <p className="mt-1 text-sm text-ink-muted">{loadError}</p>
            <button
              type="button"
              onClick={() => void loadPortalData()}
              className="mt-4 inline-flex min-h-[42px] items-center rounded-sm bg-maroon px-4 text-xs font-semibold uppercase tracking-[0.12em] text-ivory hover:bg-maroon-hover"
            >
              Try Again
            </button>
          </div>
        ) : null}

        {loadingData ? (
          <div className="flex flex-col items-center justify-center rounded-sm border border-gold-hairline bg-white py-16 shadow-luxury">
            <Loader2 className="h-7 w-7 animate-spin text-maroon" aria-hidden="true" />
            <p className="mt-3 text-sm text-ink-muted">
              Loading your boutique collection...
            </p>
          </div>
        ) : activeTab === 'add' ? (
          <AddDesignTab
            categories={categories}
            onCategoryCreated={(category) =>
              setCategories((prev) => [...prev, category])
            }
            onDesignCreated={(design) =>
              setDesigns((prev) => [design, ...prev])
            }
            onStoreRefresh={refreshPublicStore}
          />
        ) : activeTab === 'designs' ? (
          <ManageDesignsTab
            designs={designs}
            categories={categories}
            onDesignUpdated={(updated) =>
              setDesigns((prev) =>
                prev.map((item) => (item.id === updated.id ? updated : item)),
              )
            }
            onDesignDeleted={(deletedId) =>
              setDesigns((prev) => prev.filter((item) => item.id !== deletedId))
            }
            onStoreRefresh={refreshPublicStore}
          />
        ) : (
          <ShopSettingsTab
            initialSettings={settings}
            onSettingsSaved={setSettings}
            onStoreRefresh={refreshPublicStore}
          />
        )}
      </main>

      {/* Mobile Bottom Tab Bar */}
      <nav
        aria-label="Mobile owner navigation"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-gold-hairline bg-white/95 backdrop-blur-md sm:hidden"
      >
        <div className="grid grid-cols-3">
          {[
            { id: 'add' as const, label: 'Add Design', icon: PlusCircle },
            { id: 'designs' as const, label: 'My Designs', icon: Grid },
            { id: 'settings' as const, label: 'Settings', icon: Settings },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={[
                  'flex min-h-[60px] flex-col items-center justify-center gap-1 px-2 py-2 text-[11px] font-semibold uppercase tracking-[0.08em] transition-colors',
                  active
                    ? 'border-t-2 border-maroon bg-ivory-surface text-maroon'
                    : 'text-ink-muted hover:text-maroon',
                ].join(' ')}
              >
                <Icon className="h-5 w-5" aria-hidden="true" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}

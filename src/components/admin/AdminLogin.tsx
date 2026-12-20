import { Eye, EyeOff, Lock, ExternalLink } from 'lucide-react';
import { type FormEvent, useState } from 'react';
import { Button } from '@/components/ui/Button';

interface AdminLoginProps {
  serverConfigured: boolean;
  onLogin: (password: string) => Promise<void>;
}

export function AdminLogin({ serverConfigured, onLogin }: AdminLoginProps) {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!password.trim()) {
      setErrorMessage('Please enter your owner passcode.');
      return;
    }

    setIsSubmitting(true);
    setErrorMessage(null);
    try {
      await onLogin(password);
    } catch (err: unknown) {
      setErrorMessage(
        err instanceof Error ? err.message : 'Unable to sign in. Please try again.',
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-ivory px-4 py-10 text-ink">
      <div className="w-full max-w-md rounded-sm border border-gold-hairline bg-white p-6 shadow-luxury sm:p-9">
        <div className="flex flex-col items-center text-center">
          <img
            src="/brand/hemaas-wordmark.svg"
            alt="Hemaas Boutique"
            width={1120}
            height={336}
            className="h-auto w-56"
          />
          <div className="mt-5 inline-flex items-center gap-1.5 rounded-full border border-gold-hairline bg-ivory-surface px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-maroon">
            <Lock className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
            <span>Owner Portal</span>
          </div>
          <h1 className="mt-3 font-serif text-3xl font-semibold text-ink">
            Boutique Management
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-ink-muted">
            Sign in with your passcode to add new designs from your phone or update shop details.
          </p>
        </div>

        {!serverConfigured ? (
          <div
            role="alert"
            className="mt-6 rounded-sm border border-maroon/30 bg-ivory-surface p-4 text-xs leading-relaxed text-maroon"
          >
            <p className="font-semibold uppercase tracking-[0.1em]">
              Portal Setup Pending
            </p>
            <p className="mt-1">
              Owner portal login is not active on this server yet. Please finish configuring the server security settings in Netlify (or launch locally with Netlify Dev).
            </p>
          </div>
        ) : null}

        {errorMessage ? (
          <div
            role="alert"
            className="mt-5 rounded-sm border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800"
          >
            {errorMessage}
          </div>
        ) : null}

        <form onSubmit={handleSubmit} className="mt-6 space-y-5">
          <div>
            <label
              htmlFor="admin-passcode"
              className="mb-2 block text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted"
            >
              Owner Passcode
            </label>
            <div className="relative">
              <input
                id="admin-passcode"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Enter passcode"
                className="min-h-[48px] w-full rounded-sm border border-gold-hairline bg-ivory px-4 pr-12 text-base text-ink placeholder:text-ink-muted/70 focus:border-gold focus:bg-white focus:outline-none focus:ring-1 focus:ring-gold"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Hide passcode' : 'Show passcode'}
                className="absolute right-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-sm text-ink-muted transition-colors hover:bg-ivory-surface hover:text-maroon"
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Eye className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          <Button
            type="submit"
            variant="maroon"
            size="lg"
            fullWidth
            disabled={isSubmitting}
            className="min-h-[50px]"
          >
            {isSubmitting ? 'Signing In...' : 'Open Owner Portal'}
          </Button>
        </form>

        <div className="mt-6 border-t border-gold-hairline pt-5 text-center">
          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted transition-colors hover:text-maroon"
          >
            <span>View live site</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}

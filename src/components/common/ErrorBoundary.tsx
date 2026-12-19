import { MessageCircle, RotateCcw } from 'lucide-react';
import { Component, type ErrorInfo, type ReactNode } from 'react';
import { BrandCrest } from '@/components/common/BrandCrest';
import { sanitizeWhatsAppNumber } from '@/lib/whatsapp';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  public state: ErrorBoundaryState = {
    hasError: false,
  };

  public static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    console.error('HEMA BOUTIQUE ErrorBoundary caught:', error, errorInfo);
  }

  private handleReload = () => {
    window.location.reload();
  };

  public render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    const fallbackNumber = sanitizeWhatsAppNumber(
      import.meta.env.VITE_WHATSAPP_NUMBER,
    );
    const whatsappHref = `https://wa.me/${fallbackNumber}?text=${encodeURIComponent(
      'Hello HEMA BOUTIQUE, I would like to enquire about your Maggam & Aari embroidery designs.',
    )}`;

    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-ivory px-4 py-12 text-ink">
        <div className="w-full max-w-lg rounded-sm border border-gold-hairline bg-white p-8 text-center shadow-luxury sm:p-10">
          <div className="flex justify-center">
            <BrandCrest brandName="HEMA BOUTIQUE" tone="light" size="card" />
          </div>

          <h1 className="mt-6 font-serif text-3xl font-semibold text-ink sm:text-4xl">
            Something Went Wrong
          </h1>

          <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
            We experienced an unexpected display issue while loading this page. Please reload the page, or message HEMA BOUTIQUE directly on WhatsApp.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <button
              type="button"
              onClick={this.handleReload}
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-sm bg-maroon px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-ivory transition-colors hover:bg-maroon-hover"
            >
              <RotateCcw className="h-4 w-4 text-gold-light" aria-hidden="true" />
              <span>Reload Page</span>
            </button>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-sm bg-whatsapp-emerald px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-whatsapp-emerald-hover"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Enquire on WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    );
  }
}

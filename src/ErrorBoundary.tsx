import { Component, type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

/**
 * Last-resort guard: a render crash anywhere in the tree degrades to a
 * minimal branded screen with the phone number instead of a white page.
 */
export default class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('FARC site render error:', error, info.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <main
          style={{
            minHeight: '100vh',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '1rem',
            background: '#0c0c0c',
            color: '#fff',
            fontFamily: "'Inter', system-ui, sans-serif",
            textAlign: 'center',
            padding: '2rem',
          }}
        >
          <h1 style={{ fontSize: '2rem', fontWeight: 800, letterSpacing: '-0.02em' }}>
            FARC Fabrications
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.7)', maxWidth: '28rem', lineHeight: 1.6 }}>
            Something went wrong loading the page. Refresh to try again, or call us directly —
            we&rsquo;re here Mon&ndash;Fri 8AM&ndash;6PM AEST.
          </p>
          <a
            href="tel:+61401354129"
            style={{
              color: '#A4F4FD',
              fontWeight: 600,
              textDecoration: 'none',
              padding: '0.75rem 1.5rem',
              border: '1px solid rgba(255,255,255,0.2)',
              borderRadius: '9999px',
            }}
          >
            +61 401 354 129
          </a>
        </main>
      );
    }
    return this.props.children;
  }
}

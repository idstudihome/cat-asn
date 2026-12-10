import React from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';

type ErrorBoundaryProps = {
  children: React.ReactNode;
};

type ErrorBoundaryState = {
  hasError: boolean;
  message: string;
};

export default class ErrorBoundary extends React.Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: unknown): ErrorBoundaryState {
    return {
      hasError: true,
      message:
        error instanceof Error
          ? error.message
          : 'Terjadi gangguan teknis pada tampilan halaman.'
    };
  }

  handleReset = () => {
    this.setState({ hasError: false, message: '' });
  };

  render() {
    if (this.state.hasError) {
      return (
        <main
          className="content"
          style={{
            minHeight: '100dvh',
            display: 'grid',
            placeItems: 'center',
            padding: '24px'
          }}
        >
          <section
            className="question-card"
            role="alert"
            style={{ maxWidth: '520px', textAlign: 'center' }}
          >
            <div
              style={{
                width: '48px',
                height: '48px',
                margin: '0 auto 14px',
                display: 'grid',
                placeItems: 'center',
                borderRadius: '14px',
                background: '#fef3c7',
                color: '#b45309'
              }}
            >
              <AlertTriangle size={24} />
            </div>
            <h2>Tampilan Sedang Dipulihkan</h2>
            <p style={{ margin: '8px 0 18px' }}>
              Progres latihan dan jawaban Anda tetap tersimpan aman di perangkat.
              Silakan muat ulang tampilan untuk melanjutkan sesi.
            </p>
            <div
              className="question-actions"
              style={{ justifyContent: 'center' }}
            >
              <button
                type="button"
                className="btn"
                onClick={this.handleReset}
              >
                <RotateCcw size={16} /> Lanjutkan Sesi
              </button>
              <button
                type="button"
                className="btn secondary"
                onClick={() => window.location.reload()}
              >
                Muat Ulang Halaman
              </button>
            </div>
          </section>
        </main>
      );
    }
    return this.props.children;
  }
}

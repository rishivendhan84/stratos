import { Component } from 'react';

/* Last-resort guard: a render error anywhere in the tree shows a graceful
   reload prompt instead of a blank page. */
export default class ErrorBoundary extends Component {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error('[stratos] render error:', error, info?.componentStack);
  }

  render() {
    if (!this.state.hasError) return this.props.children;
    return (
      <div
        role="alert"
        style={{
          minHeight: '100vh',
          display: 'grid',
          placeContent: 'center',
          gap: 12,
          textAlign: 'center',
          padding: 24,
          fontFamily: 'inherit',
        }}
      >
        <h1 style={{ margin: 0 }}>Something went wrong.</h1>
        <p style={{ margin: 0, opacity: 0.7 }}>
          An unexpected error occurred. Reloading usually fixes it.
        </p>
        <button
          className="btn btn-primary"
          style={{ justifySelf: 'center' }}
          onClick={() => window.location.reload()}
        >
          Reload page
        </button>
      </div>
    );
  }
}

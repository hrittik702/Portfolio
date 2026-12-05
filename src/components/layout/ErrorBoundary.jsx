import { Component } from "react";

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidUpdate(prevProps) {
    if (this.state.hasError && prevProps.resetKey !== this.props.resetKey) {
      this.setState({ hasError: false });
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        <section className="shell py-20">
          <div className="surface-panel max-w-xl rounded-xl p-8">
            <p className="eyebrow text-[var(--accent-signal)]">SYS.ERR // RUNTIME</p>
            <h1 className="mt-2 text-2xl font-bold">
              View encountered an unexpected error.
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
              Navigation and static routes remain available. Reload or return to the homepage.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="/" className="btn-primary">
                Return to Home
              </a>
              <a href="/#projects" className="btn-secondary">
                Browse Projects
              </a>
            </div>
          </div>
        </section>
      );
    }
    return this.props.children;
  }
}

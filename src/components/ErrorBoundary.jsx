import React from 'react';
import { AlertCircle, RefreshCcw } from 'lucide-react';

export class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error("Visualizer Crash:", error, errorInfo);
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null });
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex flex-col items-center justify-center h-full w-full p-8 bg-slate-950/50 backdrop-blur-xl rounded-3xl border border-red-500/20 text-center">
          <div className="p-4 rounded-full bg-red-500/10 border border-red-500/20 mb-6">
            <AlertCircle size={48} className="text-red-500" />
          </div>
          
          <h2 className="text-2xl font-bold text-white mb-4">
            Visualization Crashed
          </h2>
          
          <p className="text-slate-400 mb-8 max-w-md">
            Something went wrong while rendering the data structure. Please try reloading or resetting the state.
          </p>

          <button
            onClick={this.handleReset}
            className="flex items-center gap-2 px-6 py-3 bg-red-500 hover:bg-red-600 text-white rounded-xl font-medium transition-colors shadow-lg shadow-red-500/20"
          >
            <RefreshCcw size={18} />
            Reset & Reload
          </button>

          {process.env.NODE_ENV === 'development' && (
            <pre className="mt-8 p-4 bg-black/50 rounded-lg text-xs text-red-400 text-left overflow-auto max-w-full">
              {this.state.error?.toString()}
            </pre>
          )}
        </div>
      );
    }

    return this.props.children;
  }
}

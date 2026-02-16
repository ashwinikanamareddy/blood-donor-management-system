import React from 'react';

class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false, error: null, errorInfo: null };
    }

    static getDerivedStateFromError(error) {
        return { hasError: true, error };
    }

    componentDidCatch(error, errorInfo) {
        console.error("Uncaught error:", error, errorInfo);
        this.setState({ error, errorInfo });
    }

    render() {
        if (this.state.hasError) {
            return (
                <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center justify-center p-8 text-center">
                    <h1 className="text-4xl font-bold text-red-500 mb-4">Something went wrong.</h1>
                    <p className="text-xl text-gray-300 mb-8">The application encountered a critical error.</p>
                    <div className="bg-gray-800 p-6 rounded-lg text-left max-w-2xl w-full overflow-auto border border-gray-700">
                        <h2 className="text-red-400 font-mono text-lg mb-2">Error Details:</h2>
                        <pre className="text-sm font-mono text-gray-300 whitespace-pre-wrap">
                            {this.state.error && this.state.error.toString()}
                        </pre>
                        <br />
                        <h2 className="text-red-400 font-mono text-lg mb-2">Component Stack:</h2>
                        <pre className="text-xs font-mono text-gray-500 whitespace-pre-wrap">
                            {this.state.errorInfo && this.state.errorInfo.componentStack}
                        </pre>
                    </div>
                    <button
                        onClick={() => window.location.reload()}
                        className="mt-8 px-6 py-3 bg-blue-600 hover:bg-blue-500 rounded-lg font-bold transition"
                    >
                        Reload Application
                    </button>
                </div>
            );
        }

        return this.props.children;
    }
}

export default ErrorBoundary;

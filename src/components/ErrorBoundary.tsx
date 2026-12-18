import React from "react";
import { RefreshCw, TriangleAlert } from "lucide-react";

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false, message: "" };

  static getDerivedStateFromError(error: unknown): ErrorBoundaryState {
    return {
      hasError: true,
      message:
        error instanceof Error
          ? error.message
          : "Terjadi kesalahan tak terduga saat merender halaman.",
    };
  }

  render() {
    if (!this.state.hasError) return this.props.children;

    return (
      <div className="min-h-screen flex items-center justify-center p-6 bg-[#eef0f7] text-slate-900">
        <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-6 text-center shadow-xl">
          <div className="w-12 h-12 mx-auto rounded-2xl bg-rose-100 text-rose-600 flex items-center justify-center mb-4">
            <TriangleAlert className="w-6 h-6" />
          </div>
          <h1 className="text-lg font-extrabold tracking-tight">
            Ups, ada yang tersandung.
          </h1>
          <p className="text-sm text-slate-500 mt-2 leading-relaxed">
            {this.state.message}
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-5 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#14151a] text-[#c8f542] text-xs font-bold cursor-pointer hover:opacity-95 transition"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Muat Ulang Halaman
          </button>
        </div>
      </div>
    );
  }
}

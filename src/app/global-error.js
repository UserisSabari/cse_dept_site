'use client';

export default function GlobalError({ reset }) {
    return (
        <html lang="en">
            <body className="min-h-screen bg-white text-black flex flex-col items-center justify-center px-6 text-center font-sans">
                <h1 className="text-3xl md:text-5xl font-bold uppercase tracking-wide mb-3">
                    Application Error
                </h1>
                <p className="text-neutral-700 text-sm md:text-base max-w-md mb-6">
                    We encountered an unexpected application error.
                </p>
                <button
                    type="button"
                    onClick={() => reset()}
                    className="px-5 py-2.5 bg-black text-white text-xs font-bold uppercase tracking-wider"
                >
                    Reload Page
                </button>
            </body>
        </html>
    );
}

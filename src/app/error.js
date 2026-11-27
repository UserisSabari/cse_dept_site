'use client';

import Link from 'next/link';

export default function Error({ reset }) {
    return (
        <div className="min-h-screen bg-white text-black flex flex-col items-center justify-center px-6 text-center">
            <span className="w-3 h-3 bg-black mb-4" />
            <h1 className="font-bebasneue text-4xl md:text-6xl uppercase tracking-wide mb-3">
                Something Went Wrong
            </h1>
            <p className="text-neutral-700 text-sm md:text-base max-w-md mb-8">
                An unexpected error occurred while loading this page. You can retry or return to the homepage.
            </p>
            <div className="flex flex-wrap gap-3 justify-center">
                <button
                    type="button"
                    onClick={() => reset()}
                    className="px-5 py-2.5 bg-black text-white text-xs font-bold uppercase tracking-wider hover:bg-[#DD846E] hover:text-black transition-colors"
                >
                    Try Again
                </button>
                <Link
                    href="/"
                    className="px-5 py-2.5 border border-black bg-white text-black text-xs font-bold uppercase tracking-wider hover:bg-black hover:text-white transition-colors"
                >
                    Back to Home
                </Link>
            </div>
        </div>
    );
}

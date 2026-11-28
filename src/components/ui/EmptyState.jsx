'use client';
import React from 'react';

/**
 * EmptyState — a reusable empty / no-content indicator.
 *
 * Props:
 *   icon        — a React element to show as the visual (e.g. an SVG or emoji)
 *   title       — short heading text
 *   description — supporting paragraph text
 *   action      — optional { label, onClick } for a CTA button
 */
export default function EmptyState({ icon, title, description, action }) {
    return (
        <div className="flex flex-col items-center justify-center border border-black/15 bg-[#F6F6F5] py-16 px-6 text-center">
            {icon && (
                <div className="mb-5 text-[#595959]">
                    {icon}
                </div>
            )}
            <h2 className="text-2xl md:text-3xl font-normal tracking-wide font-bebasneue text-black mb-2">
                {title}
            </h2>
            {description && (
                <p className="text-[#595959] text-sm md:text-base max-w-md">
                    {description}
                </p>
            )}
            {action && (
                <button
                    type="button"
                    onClick={action.onClick}
                    className="mt-6 px-6 py-2.5 bg-black text-white font-bold uppercase tracking-wider text-xs hover:bg-[#DD846E] hover:text-black transition-colors duration-300"
                >
                    {action.label}
                </button>
            )}
        </div>
    );
}

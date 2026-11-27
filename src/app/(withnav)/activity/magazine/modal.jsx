'use client';
import React, { useEffect } from 'react';

const Modal = ({ children, onClose }) => {
    useEffect(() => {
        const onKey = (e) => {
            if (e.key === 'Escape') onClose?.();
        };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [onClose]);

    return (
        <div
            role="dialog"
            aria-modal="true"
            className="fixed inset-0 flex justify-center items-center bg-black/70 z-50 p-4"
            onClick={onClose}
        >
            <div
                className="relative bg-white border-2 border-black p-4 sm:p-6 max-w-4xl w-full max-h-[90vh] overflow-auto"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="flex justify-end mb-3">
                    <button
                        type="button"
                        onClick={onClose}
                        className="px-3 py-1.5 bg-black text-white text-xs font-bold uppercase tracking-wider hover:bg-[#DD846E] hover:text-black transition-colors"
                    >
                        Close
                    </button>
                </div>
                {children}
            </div>
        </div>
    );
};

export default Modal;

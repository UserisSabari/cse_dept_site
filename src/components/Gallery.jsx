'use client';
import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import ColoredSection from './ColoredSection';

// Static fallback shown while DB is empty or unreachable
const STATIC_IMAGES = [
    { alt: 'Department activity — campus event', caption: 'Department Activity', src: '/gallery/1.jpg' },
    { alt: 'Students at a college event', caption: 'College Event', src: '/gallery/2.jpg' },
    { alt: 'Lab session and technical activities', caption: 'Lab Session', src: '/gallery/3.jpg' },
    { alt: 'Workshop and hands-on session', caption: 'Workshop', src: '/gallery/4.jpg' },
    { alt: 'Campus gathering and cultural activities', caption: 'Campus Life', src: '/gallery/5.jpg' },
    { alt: 'Department seminar and presentations', caption: 'Seminar', src: '/gallery/6.jpg' },
    { alt: 'Annual fest and student activities', caption: 'Annual Fest', src: '/gallery/gallery1.png' },
    { alt: 'Technical symposium and project expo', caption: 'Tech Symposium', src: '/gallery/gallery2.png' },
    { alt: 'Graduation ceremony', caption: 'Graduation Day', src: '/gallery/gallery3.png' },
];

export default function Gallery({ images }) {
    const imagesArray =
        images && images.length > 0
            ? images.map((g, idx) => ({
                  alt: g.imgDescription || g.name || `Gallery photo ${idx + 1}`,
                  caption: g.name || '',
                  src: g.image,
              }))
            : STATIC_IMAGES;

    const [activeIdx, setActiveIdx] = useState(null);

    useEffect(() => {
        if (activeIdx === null) return;
        const onKey = (e) => {
            if (e.key === 'Escape') setActiveIdx(null);
            if (e.key === 'ArrowRight')
                setActiveIdx((i) => (i + 1) % imagesArray.length);
            if (e.key === 'ArrowLeft')
                setActiveIdx((i) => (i - 1 + imagesArray.length) % imagesArray.length);
        };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [activeIdx, imagesArray.length]);

    return (
        <ColoredSection color="BLACK" id="gallery">
            <div className="min-h-screen bg-white text-black">
                <div className="bg-white border-b-2 border-black">
                    <div className="container max-w-7xl mx-auto px-4 md:px-8 pt-28 pb-10">
                        <div className="flex items-end mb-3">
                            <span className="w-3.5 h-3.5 bg-black mb-3 mr-3 shrink-0" />
                            <h1 className="font-bebasneue text-[44px] md:text-[60px] leading-none uppercase tracking-wide text-black">
                                Gallery
                            </h1>
                        </div>
                        <p className="text-neutral-700 text-sm md:text-base max-w-2xl">
                            A glimpse into life, labs, events, and student milestones at the CSE Department, GEC Palakkad.
                        </p>
                    </div>
                </div>

                <div className="container max-w-7xl mx-auto px-4 md:px-8 py-12">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {imagesArray.map((item, idx) => (
                            <button
                                key={`${item.src}-${idx}`}
                                type="button"
                                onClick={() => setActiveIdx(idx)}
                                className="w-full group border border-black bg-white text-left overflow-hidden hover:border-[#DD846E] transition-colors flex flex-col h-full"
                            >
                                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F6F6F5]">
                                    <Image
                                        src={item.src || '/ui/placeholder-image.jpeg'}
                                        alt={item.alt}
                                        fill
                                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                        unoptimized={
                                            typeof item.src === 'string' &&
                                            item.src.startsWith('http') &&
                                            !item.src.includes('utfs.io') &&
                                            !item.src.includes('ufs.sh')
                                        }
                                        className="object-cover object-[50%_25%] grayscale group-hover:grayscale-0 group-hover:scale-105 transition duration-500"
                                    />
                                </div>
                                {item.caption && (
                                    <div className="px-4 py-3 border-t border-black/15 flex items-center justify-between">
                                        <span className="font-bebasneue text-xl tracking-wide uppercase text-black group-hover:text-[#DD846E] transition-colors">
                                            {item.caption}
                                        </span>
                                        <span className="text-xs font-bold uppercase tracking-wider text-black/60">
                                            View →
                                        </span>
                                    </div>
                                )}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {activeIdx !== null && imagesArray[activeIdx] && (
                <div
                    role="dialog"
                    aria-modal="true"
                    className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4"
                    onClick={() => setActiveIdx(null)}
                >
                    <div
                        className="bg-white border-2 border-black max-w-4xl w-full p-4 relative"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex items-center justify-between mb-3">
                            <span className="font-bebasneue text-2xl uppercase tracking-wide text-black">
                                {imagesArray[activeIdx].caption || imagesArray[activeIdx].alt}
                            </span>
                            <button
                                type="button"
                                onClick={() => setActiveIdx(null)}
                                className="bg-black text-white text-xs font-bold uppercase tracking-wider px-3 py-1.5 hover:bg-[#DD846E] hover:text-black transition-colors"
                            >
                                Close
                            </button>
                        </div>
                        <div className="max-h-[75vh] overflow-hidden flex items-center justify-center bg-black">
                            <img
                                src={imagesArray[activeIdx].src}
                                alt={imagesArray[activeIdx].alt}
                                className="max-h-[75vh] w-auto object-contain"
                            />
                        </div>
                    </div>
                </div>
            )}
        </ColoredSection>
    );
}

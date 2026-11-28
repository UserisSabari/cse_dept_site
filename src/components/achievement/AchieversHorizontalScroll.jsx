'use client';

import React from 'react';
import Link from 'next/link';

const highlights = [
    {
        src: '/gallery/1.jpg',
        title: 'Department Initiatives',
        caption: 'Technical workshops, hackathons, and peer-led learning circles.',
    },
    {
        src: '/gallery/2.jpg',
        title: 'Academic Excellence',
        caption: 'Consistent university rank holders and GATE qualifiers.',
    },
    {
        src: '/gallery/3.jpg',
        title: 'Research & Labs',
        caption: 'Hands-on systems, AI, and computational linguistics projects.',
    },
    {
        src: '/gallery/4.jpg',
        title: 'Campus Community',
        caption: 'Active IEEE, IEDC, TinkerHub, MuLearn, and Void Minds chapters.',
    },
];

export default function AchieversHorizontalScrollCarousel() {
    return (
        <section className="bg-black text-white w-full py-16 md:py-20">
            <div className="container max-w-7xl mx-auto px-4 md:px-8">
                <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/25 pb-3 mb-8">
                    <div className="flex items-end">
                        <span className="w-3 h-3 bg-white mb-2.5 mr-3 shrink-0" />
                        <h2 className="font-bebasneue text-3xl md:text-5xl uppercase tracking-wide">
                            . Campus Highlights
                        </h2>
                    </div>
                    <Link
                        href="/gallery"
                        className="text-xs font-bold uppercase tracking-wider text-white hover:text-[#DD846E] transition-colors pb-1"
                    >
                        Explore Gallery →
                    </Link>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {highlights.map((item) => (
                        <div
                            key={item.title}
                            className="border border-white/20 bg-black flex flex-col overflow-hidden group hover:border-[#DD846E] transition-colors"
                        >
                            <div className="h-[260px] w-full overflow-hidden border-b border-white/15 bg-black">
                                <img
                                    src={item.src}
                                    alt={item.title}
                                    loading="lazy"
                                    onError={(e) => {
                                        e.currentTarget.onerror = null;
                                        e.currentTarget.src = '/ui/placeholder-image.jpeg';
                                    }}
                                    className="w-full h-full object-contain grayscale group-hover:grayscale-0 group-hover:scale-105 transition duration-500"
                                />
                            </div>
                            <div className="p-4">
                                <h3 className="font-bebasneue text-2xl tracking-wide uppercase text-white group-hover:text-[#DD846E] transition-colors">
                                    {item.title}
                                </h3>
                                <p className="text-xs text-white/75 mt-1 leading-relaxed">
                                    {item.caption}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

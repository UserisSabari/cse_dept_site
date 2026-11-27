'use client';

import React, { useState } from 'react';
import Link from 'next/link';

const PAGE_SIZE = 8;

function TopperCard({ topper }) {
    return (
        <div className="flex flex-col border border-black bg-white">
            <div className="w-full aspect-[3/4] overflow-hidden border-b border-black/15 bg-[#F6F6F5]">
                <img
                    loading="lazy"
                    src={topper.imageUrl || '/people/student-1.jpg'}
                    alt={topper.name}
                    onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = '/images/anonymous.png';
                    }}
                    className="object-cover object-[50%_20%] w-full h-full"
                />
            </div>
            <div className="flex flex-col p-4">
                <h3 className="font-bebasneue text-2xl tracking-wide uppercase text-black mb-1">
                    {topper.name}
                </h3>
                <div className="text-xs sm:text-sm text-neutral-700 space-y-0.5">
                    {topper.batch && <div>{topper.batch} Batch</div>}
                    {topper.cgpa > 0 && <div>CGPA {topper.cgpa}</div>}
                    {topper.sem && <div>{topper.sem}</div>}
                </div>
            </div>
        </div>
    );
}

function CategorySection({ category, toppers }) {
    const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
    const visible = toppers.slice(0, visibleCount);

    return (
        <section className="py-10 w-full">
            <div className="flex flex-col p-6 md:p-8 w-full bg-[#F6F6F5] border border-black">
                <div className="flex items-end border-b-2 border-black pb-3 mb-8">
                    <span className="w-3 h-3 bg-black mb-2.5 mr-3 shrink-0" />
                    <h2 className="text-black font-bebasneue text-3xl md:text-5xl uppercase tracking-wide">
                        . {category}
                    </h2>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {visible.map((t, i) => (
                        <TopperCard key={t._id || i} topper={t} />
                    ))}
                </div>
                {visibleCount < toppers.length && (
                    <button
                        type="button"
                        onClick={() =>
                            setVisibleCount((n) => Math.min(n + PAGE_SIZE, toppers.length))
                        }
                        className="mt-8 w-full py-3 bg-black text-white text-xs sm:text-sm font-bold uppercase tracking-wider hover:bg-[#DD846E] hover:text-black transition-colors"
                    >
                        Load More
                    </button>
                )}
            </div>
        </section>
    );
}

export default function MoreAchieversClient({ byCategory }) {
    const categories = Object.keys(byCategory);

    return (
        <div className="min-h-screen bg-white text-black">
            <div className="bg-white border-b-2 border-black">
                <div className="container max-w-7xl mx-auto px-4 md:px-8 pt-28 pb-10">
                    <Link
                        href="/achievement"
                        className="inline-block text-xs font-bold uppercase tracking-wider text-black hover:text-[#DD846E] mb-4"
                    >
                        ← Back to Achievements
                    </Link>
                    <div className="flex items-end mb-3">
                        <span className="w-3.5 h-3.5 bg-black mb-3 mr-3 shrink-0" />
                        <h1 className="font-bebasneue text-[44px] md:text-[60px] leading-none uppercase tracking-wide text-black">
                            All Achievers
                        </h1>
                    </div>
                    <p className="text-neutral-700 text-sm md:text-base max-w-2xl">
                        A showcase of excellence — students who have distinguished themselves as top performers, GATE qualifiers, researchers, and industry leaders.
                    </p>
                </div>
            </div>

            <div className="container max-w-7xl mx-auto px-4 md:px-8 py-6">
                {categories.length === 0 ? (
                    <p className="text-neutral-700 text-center py-12">
                        No achievers to display yet.
                    </p>
                ) : (
                    categories.map((cat) => (
                        <CategorySection
                            key={cat}
                            category={cat}
                            toppers={byCategory[cat]}
                        />
                    ))
                )}
            </div>
        </div>
    );
}

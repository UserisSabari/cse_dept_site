'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import { HiArrowLeft, HiArrowRight } from 'react-icons/hi2';

function NextArrow({ onClick }) {
    return (
        <button
            type="button"
            onClick={onClick}
            aria-label="Next topper"
            className="absolute top-3 right-3 z-10 w-8 h-8 bg-black text-white flex items-center justify-center hover:bg-[#DD846E] hover:text-black transition-colors"
        >
            <HiArrowRight size={16} />
        </button>
    );
}

function PrevArrow({ onClick }) {
    return (
        <button
            type="button"
            onClick={onClick}
            aria-label="Previous topper"
            className="absolute top-3 right-12 z-10 w-8 h-8 bg-black text-white flex items-center justify-center hover:bg-[#DD846E] hover:text-black transition-colors"
        >
            <HiArrowLeft size={16} />
        </button>
    );
}

function TopperCard({ topper, category }) {
    return (
        <div className="flex flex-col bg-white border border-black justify-start items-center h-auto w-full max-w-[280px] mx-auto overflow-hidden">
            <div className="w-full aspect-[3/4] overflow-hidden border-b border-black/15 bg-[#F6F6F5]">
                <img
                    src={topper.imageUrl || '/people/student-1.jpg'}
                    alt={topper.name}
                    onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = '/images/anonymous.png';
                    }}
                    className="w-full h-full object-cover object-[50%_20%]"
                />
            </div>
            <div className="w-full h-auto text-center flex flex-col p-4">
                <p className="text-black font-bebasneue text-2xl tracking-wide uppercase mb-1">
                    {topper.name}
                </p>
                <div className="w-full min-h-[54px] mb-3 text-neutral-700 text-xs sm:text-sm space-y-0.5">
                    {topper.batch && <p>{topper.batch}</p>}
                    {topper.cgpa > 0 && <p>CGPA: {topper.cgpa}</p>}
                    {topper.sem && <p>{topper.sem}</p>}
                </div>
                <p className="text-black font-bold text-xs uppercase tracking-wider w-full bg-[#DD846E] py-1.5">
                    {category}
                </p>
            </div>
        </div>
    );
}

function CategoryCarousel({ category, toppers, autoplay }) {
    const sliderSettings = {
        dots: false,
        infinite: true,
        speed: 600,
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay,
        autoplaySpeed: 2800,
        nextArrow: <NextArrow />,
        prevArrow: <PrevArrow />,
    };

    return (
        <div className="relative w-full">
            <Slider {...sliderSettings}>
                {toppers.map((t, i) => (
                    <div key={t._id || i} className="px-1">
                        <TopperCard topper={t} category={category} />
                    </div>
                ))}
            </Slider>
        </div>
    );
}

export default function AchieversClient({ byCategory }) {
    const categories = Object.keys(byCategory);
    const [autoplay, setAutoplay] = useState(true);

    useEffect(() => {
        const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
        const update = () => setAutoplay(!mq.matches);
        update();
        mq.addEventListener('change', update);
        return () => mq.removeEventListener('change', update);
    }, []);

    return (
        <div className="container max-w-7xl mx-auto bg-white py-10 px-4 md:px-8">
            <div className="bg-[#F6F6F5] border border-black w-full p-6 md:p-8">
                <div className="flex items-end border-b-2 border-black pb-3 mb-8">
                    <span className="w-3 h-3 bg-black mb-2.5 mr-3 shrink-0" />
                    <h2 className="text-black font-bebasneue text-3xl sm:text-4xl lg:text-5xl uppercase tracking-wide">
                        . Achievers
                    </h2>
                </div>

                {categories.length === 0 ? (
                    <p className="text-neutral-700 text-center py-10">
                        No achievers to display yet.
                    </p>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {categories.map((category) => (
                            <CategoryCarousel
                                key={category}
                                category={category}
                                toppers={byCategory[category]}
                                autoplay={autoplay}
                            />
                        ))}
                    </div>
                )}

                <div className="text-center w-full pt-10">
                    <Link
                        href="/achievement/achievers"
                        className="inline-block bg-black text-white px-6 py-2.5 text-xs sm:text-sm font-bold uppercase tracking-wider hover:bg-[#DD846E] hover:text-black transition-colors"
                    >
                        View All Achievers →
                    </Link>
                </div>
            </div>
        </div>
    );
}

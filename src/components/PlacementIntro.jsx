'use client';

import React from 'react';
import Image from 'next/image';
import ColoredSection from './ColoredSection';

const PlacementIntro = () => {
    return (
        <ColoredSection color="BLACK">
            <section className="bg-white w-full px-6 sm:px-12 md:px-16 lg:px-20 pt-24 pb-12 lg:pt-28 lg:pb-16 border-b border-black/10">
                <div className="w-full max-w-7xl mx-auto">
                    <div className="mb-8 md:mb-10">
                        <h1 className="text-black text-3xl sm:text-4xl md:text-5xl font-normal tracking-wide font-bebasneue">
                            . TRAINING & PLACEMENT
                        </h1>
                        <p className="text-[#595959] text-sm sm:text-base mt-1 max-w-3xl">
                            Connecting Computer Science and Engineering graduates at GEC Sreekrishnapuram with industry recruiters, internships, and career preparation programs.
                        </p>
                    </div>
                    <div className="grid md:grid-cols-[260px_1fr] grid-cols-1 gap-8 md:gap-12 items-start">
                        <div className="w-full flex justify-center md:justify-start bg-[#F6F6F5] p-6 border border-black/15">
                            <Image
                                src="/icons/placement-cell-logo.svg"
                                alt="Training & Placement Cell Logo — GEC Palakkad"
                                width={220}
                                height={132}
                                className="w-full max-w-[220px] h-auto object-contain"
                            />
                        </div>
                        <div className="flex-auto w-full">
                            <p className="text-[#404040] text-base sm:text-lg leading-relaxed">
                            The Training and Placement Cell of the Computer Science and
                            Engineering Department at Government Engineering College,
                            Sreekrishnapuram, Palakkad, serves as the bridge between our
                            talented graduates and leading organisations across the country.
                            We work closely with industry partners to facilitate campus
                            recruitment drives, internships, and technical training programmes
                            that prepare our students for the demands of the modern workforce.
                            Our dedicated team coordinates with companies ranging from top
                            IT services firms to innovative startups, ensuring our students
                            have access to diverse career opportunities. We also organise
                            pre-placement workshops, mock interviews, and aptitude-training
                            sessions throughout the academic year to give every student the
                            best possible chance of securing a rewarding placement.
                        </p>
                    </div>
                </div>
                </div>
            </section>
        </ColoredSection>
    );
};

export default PlacementIntro;

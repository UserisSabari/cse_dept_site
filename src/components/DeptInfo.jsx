'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import { DeptConstants } from '@/constants/DeptConstants';
import { FaAngleRight, FaArrowRightLong } from 'react-icons/fa6';
import { FiArrowUpRight } from 'react-icons/fi';
import { motion, useInView } from 'framer-motion';
import ColoredSection from './ColoredSection';

const slideIn = {
    hidden: { x: -32, opacity: 0 },
    visible: (delay = 0) => ({
        x: 0,
        opacity: 1,
        transition: {
            delay,
            duration: 0.6,
            ease: [0.16, 1, 0.3, 1],
        },
    }),
};

const fadeUp = {
    hidden: { y: 20, opacity: 0 },
    visible: (delay = 0) => ({
        y: 0,
        opacity: 1,
        transition: {
            delay,
            duration: 0.55,
            ease: [0.16, 1, 0.3, 1],
        },
    }),
};

const drawRule = {
    hidden: { scaleX: 0 },
    visible: {
        scaleX: 1,
        transition: {
            delay: 0.15,
            duration: 0.7,
            ease: [0.16, 1, 0.3, 1],
        },
    },
};

const quickLinks = [
    {
        title: 'Faculty & Staff',
        subtitle: 'Professors, researchers & lab staff',
        href: '/people',
    },
    {
        title: 'Placements',
        subtitle: 'Recruiters & career outcomes',
        href: '/placements',
    },
    {
        title: 'Labs & Syllabus',
        subtitle: 'Curriculum, courses & facilities',
        href: '/academics',
    },
    {
        title: 'Events & Clubs',
        subtitle: 'Workshops, fests & student bodies',
        href: '/activity/events',
    },
];

const DeptInfo = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, amount: 0.15 });
    const anim = isInView ? 'visible' : 'hidden';

    return (
        <ColoredSection color="BLACK">
            <section
                className="bg-white w-full px-6 sm:px-10 lg:px-16 py-16 sm:py-20 lg:py-24 overflow-x-clip text-black"
                id="dept"
            >
                <div ref={ref} className="max-w-7xl mx-auto">
                    {/* Display Heading */}
                    <h2 className="font-medium text-3xl sm:text-5xl lg:text-[3.25rem] leading-[1.15] text-black tracking-tight max-w-4xl">
                        <motion.span
                            custom={0}
                            variants={slideIn}
                            initial="hidden"
                            animate={anim}
                            className="block"
                        >
                            The Department of Computer
                        </motion.span>
                        <motion.span
                            custom={0.12}
                            variants={slideIn}
                            initial="hidden"
                            animate={anim}
                            className="block"
                        >
                            Science and Engineering
                        </motion.span>
                    </h2>

                    {/* Animated Architectural Rule */}
                    <motion.div
                        variants={drawRule}
                        initial="hidden"
                        animate={anim}
                        className="h-[2px] w-full bg-black origin-left mt-6 mb-10"
                    />

                    {/* Main 12-Column Editorial Split */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
                        {/* Left Column: Overview + CTAs */}
                        <motion.div
                            custom={0.24}
                            variants={fadeUp}
                            initial="hidden"
                            animate={anim}
                            className="lg:col-span-7 flex flex-col justify-between h-full"
                        >
                            <p className="text-neutral-700 text-base sm:text-lg lg:text-[1.1rem] leading-relaxed font-montserrat">
                                {DeptConstants.desc}
                            </p>

                            {/* Dual CTAs */}
                            <div className="flex flex-wrap items-center gap-3 mt-6 lg:mt-0 lg:pt-4">
                                <Link
                                    href="/aboutus"
                                    className="inline-flex items-center group bg-black hover:bg-[#DD846E] text-white hover:text-black border-2 border-black hover:border-[#DD846E] px-5 py-2.5 text-xs sm:text-sm font-bold uppercase tracking-wider transition-all duration-300 ease-in-out hover:pr-6"
                                >
                                    Read More
                                    <span className="inline-flex items-center justify-center ml-2 transform group-hover:translate-x-1.5 transition-all duration-300 ease-in-out">
                                        <FaAngleRight className="group-hover:hidden" />
                                        <FaArrowRightLong className="hidden group-hover:inline-flex" />
                                    </span>
                                </Link>
                                <Link
                                    href="/academics"
                                    className="inline-flex items-center bg-white hover:bg-black text-black hover:text-white border-2 border-black px-5 py-2.5 text-xs sm:text-sm font-bold uppercase tracking-wider transition-colors duration-300"
                                >
                                    Explore Academics
                                </Link>
                            </div>
                        </motion.div>

                        {/* Right Column: 2x2 Quick Navigation Grid */}
                        <motion.div
                            custom={0.34}
                            variants={fadeUp}
                            initial="hidden"
                            animate={anim}
                            className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-3"
                        >
                            {quickLinks.map((item) => (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    className="group border border-black bg-[#F6F6F5] hover:bg-[#DD846E] p-3.5 sm:p-4 flex flex-col justify-between transition-colors duration-200"
                                >
                                    <div className="flex items-center justify-between gap-2">
                                        <span className="font-montserrat font-bold text-xs uppercase tracking-wider text-black">
                                            {item.title}
                                        </span>
                                        <FiArrowUpRight className="w-4 h-4 text-black shrink-0 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                                    </div>
                                    <p className="text-xs text-neutral-600 group-hover:text-black/85 mt-1.5 font-montserrat leading-snug">
                                        {item.subtitle}
                                    </p>
                                </Link>
                            ))}
                        </motion.div>
                    </div>
                </div>
            </section>
        </ColoredSection>
    );
};

export default DeptInfo;

'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { DeptConstants } from '@/constants/DeptConstants';
import { FaAngleRight, FaArrowRightLong } from 'react-icons/fa6';
import { motion, useScroll, useTransform } from 'framer-motion';
import ColoredSection from './ColoredSection';

const DeptInfo = () => {
    const containerRef = useRef(null);
    const [width, setWidth] = useState(1024);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ['start end', 'end end'],
    });

    function changeWidth() {
        setWidth(containerRef.current?.getBoundingClientRect().width ?? 1024);
    }

    useEffect(() => {
        changeWidth();
        window.addEventListener('resize', changeWidth);

        return () => {
            window.removeEventListener('resize', changeWidth);
        };
    }, []);

    const ANIMATION_START = 0.1;
    const ANIMATION_END = 0.5;
    const SCALEFACTOR = 512;

    const scaleBy = width / SCALEFACTOR;

    const scale = useTransform(
        scrollYProgress,
        [ANIMATION_START, ANIMATION_END],
        [Math.max(1, scaleBy), 1]
    );
    const y = useTransform(
        scrollYProgress,
        [ANIMATION_START, ANIMATION_END],
        [-120, 0]
    );

    return (
        <ColoredSection color="BLACK">
            <div
                className="bg-white w-full px-6 sm:px-12 md:px-20 py-16 md:py-24"
                id="dept"
            >
                <div
                    ref={containerRef}
                    className="max-w-7xl mx-auto"
                >
                    <div className="w-full relative">
                        <div>
                            <motion.h1
                                style={{
                                    scale: scale,
                                    y: y,
                                }}
                                className="font-medium text-4xl origin-left leading-[1.32] hidden nav-md:block text-black"
                            >
                                The Department of Computer <br /> Science and
                                Engineering
                            </motion.h1>
                            <h1 className="font-medium text-xl sm:text-2xl md:text-3xl leading-snug block nav-md:hidden text-black">
                                The Department of Computer <br /> Science and
                                Engineering
                            </h1>
                            <p className="text-neutral-700 sm:text-xl md:text-2xl pt-6 text-lg leading-relaxed">
                                {DeptConstants.desc}
                            </p>
                            <Link
                                href="/aboutus"
                                className="inline-flex items-center group bg-black hover:bg-[#DD846E] text-white hover:text-black border-2 border-black hover:border-[#DD846E] px-4 py-2 mt-6 text-sm font-bold uppercase tracking-wider transition-all duration-300 ease-in-out hover:pr-6"
                            >
                                Read More
                                <span className="inline-flex items-center justify-center ml-2 w-auto h-auto transform group-hover:translate-x-2 transition-all duration-300 ease-in-out">
                                    <FaAngleRight className="group-hover:hidden transition-all duration-300 ease-in-out" />
                                    <FaArrowRightLong className="hidden group-hover:inline-flex transition-all duration-300 ease-in-out" />
                                </span>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </ColoredSection>
    );
};

export default DeptInfo;

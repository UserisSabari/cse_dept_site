'use client';

import React, { useRef } from 'react';
import { hodData } from '../constants/contents';
import Image from 'next/image';
import { motion, useInView } from 'framer-motion';
import ColoredSection from './ColoredSection';

const fadeUp = {
    hidden: { y: 24, opacity: 0 },
    visible: (delay = 0) => ({
        y: 0,
        opacity: 1,
        transition: {
            delay,
            duration: 0.6,
            ease: [0.16, 1, 0.3, 1],
        },
    }),
};

const HodMessage = () => {
    const hod = hodData[0];
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, amount: 0.15 });
    const anim = isInView ? 'visible' : 'hidden';

    return (
        <ColoredSection color="BLACK">
            <section className="bg-white w-full px-6 sm:px-10 lg:px-16 py-16 sm:py-20 lg:py-24 overflow-x-clip">
                <div ref={ref} className="max-w-7xl mx-auto">
                    <motion.div
                        custom={0}
                        variants={fadeUp}
                        initial="hidden"
                        animate={anim}
                        className="border-b-2 border-black pb-3 mb-10 flex items-baseline justify-between"
                    >
                        <h2 className="text-black text-4xl sm:text-5xl font-bebasneue tracking-wide">
                            . HOD MESSAGE
                        </h2>
                        <span className="hidden sm:inline-block text-xs font-montserrat font-bold uppercase tracking-[0.16em] text-neutral-600">
                            Leadership &amp; Perspective
                        </span>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-[240px_1fr] gap-8 sm:gap-10 lg:gap-14 items-start">
                        {/* HOD Portrait & Identity */}
                        <motion.div
                            custom={0.12}
                            variants={fadeUp}
                            initial="hidden"
                            animate={anim}
                            className="flex flex-col items-start md:items-stretch"
                        >
                            <div className="w-[180px] sm:w-[220px] md:w-full border border-black shadow-[6px_6px_0_#DD846E] overflow-hidden bg-neutral-100">
                                <Image
                                    src={hod.image}
                                    alt={`${hod.name} — ${hod.designation}`}
                                    width={300}
                                    height={380}
                                    className="w-full h-auto object-cover"
                                />
                            </div>
                            <div className="mt-5">
                                <p className="text-2xl font-normal font-bebasneue tracking-wide text-black">
                                    {hod.name}
                                </p>
                                <p className="text-xs font-montserrat font-bold uppercase tracking-wider text-neutral-600 mt-0.5">
                                    {hod.designation}
                                </p>
                            </div>
                        </motion.div>

                        {/* HOD Message Body */}
                        <motion.div
                            custom={0.24}
                            variants={fadeUp}
                            initial="hidden"
                            animate={anim}
                            className="w-full"
                        >
                            <p className="whitespace-pre-line text-neutral-700 font-montserrat text-base sm:text-[17px] leading-relaxed max-w-4xl">
                                {hod.message}
                            </p>
                        </motion.div>
                    </div>
                </div>
            </section>
        </ColoredSection>
    );
};

export default HodMessage;

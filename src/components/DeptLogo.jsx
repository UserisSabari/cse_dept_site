'use client';

import { DeptConstants } from '@/constants/DeptConstants';
import Image from 'next/image';
import ColoredSection from './ColoredSection';
import { motion, useInView } from 'framer-motion';
import { useRef, useEffect } from 'react';
import gsap from 'gsap';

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

const scaleReveal = {
    hidden: { scale: 0.94, opacity: 0 },
    visible: {
        scale: 1,
        opacity: 1,
        transition: {
            duration: 0.65,
            ease: [0.16, 1, 0.3, 1],
        },
    },
};

const DeptLogo = () => {
    const containerRef = useRef(null);
    const isInView = useInView(containerRef, { once: true, amount: 0.15 });
    const anim = isInView ? 'visible' : 'hidden';

    const itemsRef = useRef([]);

    const xPercent = useRef(0);
    const isPaused = useRef(false);
    const animationFrame = useRef(null);

    useEffect(() => {
        const prefersReduced =
            typeof window !== 'undefined' &&
            window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        if (prefersReduced) return;

        const animate = () => {
            const targets = itemsRef.current.filter(Boolean);
            if (targets.length < 4) {
                animationFrame.current = requestAnimationFrame(animate);
                return;
            }

            if (!isPaused.current) {
                if (xPercent.current <= -100) {
                    xPercent.current = 0;
                }

                gsap.set(targets, {
                    xPercent: xPercent.current,
                });

                xPercent.current -= 0.12;
            }

            animationFrame.current = requestAnimationFrame(animate);
        };

        animationFrame.current = requestAnimationFrame(animate);

        return () => {
            if (animationFrame.current) {
                cancelAnimationFrame(animationFrame.current);
            }
        };
    }, []);

    const handleMouseEnter = () => {
        isPaused.current = true;
    };

    const handleMouseLeave = () => {
        isPaused.current = false;
    };

    return (
        <ColoredSection color="BLACK">
            <section
                ref={containerRef}
                className="bg-white w-full px-6 sm:px-10 lg:px-16 py-16 sm:py-20 lg:py-24 scroll-mt-24 overflow-x-clip"
                id="mission"
            >
                <div className="max-w-7xl mx-auto flex flex-col items-center">
                    {/* CSE Logo + Graduation Cap */}
                    <motion.div
                        variants={scaleReveal}
                        initial="hidden"
                        animate={anim}
                        className="relative flex justify-center items-center my-6 sm:my-10"
                    >
                        <Image
                            src="/branding/cse.png"
                            width={420}
                            height={245}
                            alt="Department of Computer Science and Engineering emblem"
                            className="w-[240px] sm:w-[320px] md:w-[380px] h-auto select-none"
                        />
                        <motion.div
                            initial={{ y: -18, opacity: 0, rotate: -6 }}
                            animate={
                                isInView
                                    ? { y: 0, opacity: 1, rotate: 0 }
                                    : { y: -18, opacity: 0, rotate: -6 }
                            }
                            transition={{
                                delay: 0.25,
                                duration: 0.65,
                                ease: [0.16, 1, 0.3, 1],
                            }}
                            className="absolute -top-[38%] -left-[12%] sm:-left-[18%]"
                        >
                            <Image
                                src="/icons/cap.png"
                                width={170}
                                height={170}
                                alt="Graduation cap illustration"
                                className="w-[95px] sm:w-[135px] md:w-[165px] h-auto select-none"
                            />
                        </motion.div>
                    </motion.div>

                    {/* Vision & Mission Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16 w-full mt-10 sm:mt-14">
                        <motion.div
                            custom={0.15}
                            variants={fadeUp}
                            initial="hidden"
                            animate={anim}
                        >
                            <h2 className="font-bebasneue text-4xl sm:text-5xl tracking-wide uppercase text-black border-b-2 border-black pb-2 mb-4">
                                . VISION
                            </h2>
                            <p className="text-neutral-700 text-base sm:text-lg leading-relaxed font-montserrat">
                                {DeptConstants.vision}
                            </p>
                        </motion.div>

                        <motion.div
                            custom={0.28}
                            variants={fadeUp}
                            initial="hidden"
                            animate={anim}
                        >
                            <h2 className="font-bebasneue text-4xl sm:text-5xl tracking-wide uppercase text-black border-b-2 border-black pb-2 mb-4 md:text-right">
                                . MISSION
                            </h2>
                            <p className="text-neutral-700 text-base sm:text-lg leading-relaxed font-montserrat md:text-right">
                                {DeptConstants.mission}
                            </p>
                        </motion.div>
                    </div>
                </div>

                {/* NBA Accreditation Marquee */}
                <div
                    className="max-w-7xl mx-auto overflow-hidden flex flex-row items-center w-full mt-14 sm:mt-20 border-y border-neutral-300 py-5 select-none"
                    onMouseEnter={handleMouseEnter}
                    onMouseLeave={handleMouseLeave}
                >
                    {[0, 1, 2, 3].map((idx) => (
                        <div
                            key={idx}
                            ref={(el) => {
                                itemsRef.current[idx] = el;
                            }}
                            aria-hidden={idx > 0}
                            className="flex items-center whitespace-nowrap gap-5 shrink-0 pr-5"
                        >
                            <p className="text-2xl sm:text-3xl lg:text-4xl text-neutral-700 font-normal font-bebasneue tracking-wide">
                                NATIONAL BOARD OF ACCREDITATION ACCREDITED
                            </p>
                            <div className="border-x-2 border-neutral-400 px-3">
                                <img
                                    src="/branding/nba.svg"
                                    alt={idx === 0 ? 'NBA Logo' : ''}
                                    className="w-7 h-7 sm:w-8 sm:h-8"
                                />
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </ColoredSection>
    );
};

export default DeptLogo;

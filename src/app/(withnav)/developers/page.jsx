'use client';
import ColoredSection from '@/components/ColoredSection';
import Image from 'next/image';
import React, { useEffect, useRef, useState } from 'react';
import { ImLinkedin2 } from 'react-icons/im';
import { FaGithub } from 'react-icons/fa6';
import { FaBehance } from 'react-icons/fa';
import { isSafeUrl } from '@/lib/security';

const iconMap = {
    ImLinkedin2,
    FaGithub,
    FaBehance,
};

const data = [
    {
        img: '/people/ali.jpeg',
        name: 'Muhammad Ali',
        position: 'UI-UX Designer',
        links: [
            { url: 'https://www.linkedin.com/in/muhammadalima', icon: 'ImLinkedin2', label: 'LinkedIn' },
            { url: 'https://behance.com/muhammadalima', icon: 'FaBehance', label: 'Behance' },
            { url: 'https://github.com/muhammadalima', icon: 'FaGithub', label: 'GitHub' },
        ],
    },
    {
        img: '/people/hashiq.jpg',
        name: 'Muhammad Hashiq',
        position: 'Full-Stack Developer',
        links: [
            { url: 'https://www.linkedin.com/in/muhammad-hashiq', icon: 'ImLinkedin2', label: 'LinkedIn' },
            { url: 'https://github.com/muhammad-hashiq', icon: 'FaGithub', label: 'GitHub' },
        ],
    },
    {
        img: '/people/jerald.jpeg',
        name: 'Jerald Joyson',
        position: 'Full-Stack Developer',
        links: [
            { url: 'https://www.linkedin.com/in/jerald-joyson', icon: 'ImLinkedin2', label: 'LinkedIn' },
            { url: 'https://github.com/jerald-joyson', icon: 'FaGithub', label: 'GitHub' },
        ],
    },
    {
        img: '/people/bimal.jpeg',
        name: 'Bimal Devasia',
        position: 'Full-Stack Developer',
        links: [
            { url: 'https://www.linkedin.com/in/bimal-devasia', icon: 'ImLinkedin2', label: 'LinkedIn' },
            { url: 'https://github.com/bimal-devasia', icon: 'FaGithub', label: 'GitHub' },
        ],
    },
    {
        img: '/people/nishan.jpeg',
        name: 'Mohammad Nishan',
        position: 'Full-Stack Developer',
        links: [
            { url: 'https://www.linkedin.com/in/mohammad-nishan', icon: 'ImLinkedin2', label: 'LinkedIn' },
            { url: 'https://github.com/mohammad-nishan', icon: 'FaGithub', label: 'GitHub' },
        ],
    },
    {
        img: '/people/viswa.jpg',
        name: 'Viswajith VP',
        position: 'Full-Stack Developer',
        links: [
            { url: 'https://www.linkedin.com/in/viswajith-vp', icon: 'ImLinkedin2', label: 'LinkedIn' },
            { url: 'https://github.com/viswajith-vp', icon: 'FaGithub', label: 'GitHub' },
        ],
    },
    {
        img: '/people/amal.jpg',
        name: 'Amal Joseph',
        position: 'ML Developer',
        links: [
            { url: 'https://www.linkedin.com/in/amal-joseph', icon: 'ImLinkedin2', label: 'LinkedIn' },
            { url: 'https://github.com/amal-joseph', icon: 'FaGithub', label: 'GitHub' },
        ],
    },
    {
        img: '/people/rohini.jpg',
        name: 'Rohini Kanth',
        position: 'ML Developer',
        links: [
            { url: 'https://www.linkedin.com/in/rohini-kanth', icon: 'ImLinkedin2', label: 'LinkedIn' },
            { url: 'https://github.com/rohini-kanth', icon: 'FaGithub', label: 'GitHub' },
        ],
    },
];

function DeveloperCard({ item }) {
    return (
        <div className="inline-block w-[260px] md:w-[320px] shrink-0 border border-white/20 bg-black p-4 transition-transform duration-300 hover:-translate-y-2 group">
            <div className="aspect-[3/4] w-full overflow-hidden border border-white/10">
                <Image
                    src={item.img}
                    alt={`${item.name} — ${item.position}`}
                    width={400}
                    height={540}
                    className="w-full h-full object-cover object-[50%_20%] grayscale group-hover:grayscale-0 transition duration-300"
                />
            </div>
            <div className="mt-4">
                <h2 className="font-bebasneue text-2xl md:text-3xl tracking-wide uppercase text-white">
                    {item.name}
                </h2>
                <div className="flex items-center gap-2 mt-1">
                    <span className="w-2.5 h-2.5 bg-[#DD846E] shrink-0" />
                    <p className="text-xs md:text-sm text-white/75 uppercase tracking-wider">
                        {item.position}
                    </p>
                </div>
                <div className="flex space-x-4 mt-4 pt-3 border-t border-white/15">
                    {item.links
                        .filter((l) => isSafeUrl(l.url) && iconMap[l.icon])
                        .map((link) => {
                            const IconComponent = iconMap[link.icon];
                            return (
                                <a
                                    key={link.label}
                                    href={link.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={`${item.name} on ${link.label}`}
                                    className="text-white/80 hover:text-[#DD846E] transition-colors"
                                >
                                    <IconComponent className="w-5 h-5" />
                                </a>
                            );
                        })}
                </div>
            </div>
        </div>
    );
}

export default function Developers() {
    const [manualPaused, setManualPaused] = useState(false);
    const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
    const isPaused = useRef(false);
    const requestRef = useRef(null);
    const xPercent = useRef(0);
    const trackRef = useRef(null);

    useEffect(() => {
        const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
        const update = () => setPrefersReducedMotion(mq.matches);
        update();
        mq.addEventListener('change', update);
        return () => mq.removeEventListener('change', update);
    }, []);

    useEffect(() => {
        if (prefersReducedMotion || manualPaused) {
            if (requestRef.current) cancelAnimationFrame(requestRef.current);
            return;
        }
        const animate = () => {
            if (!isPaused.current && trackRef.current) {
                if (xPercent.current <= -50) {
                    xPercent.current = 0;
                }
                xPercent.current -= 0.02;
                trackRef.current.style.transform = `translateX(${xPercent.current}%)`;
            }
            requestRef.current = requestAnimationFrame(animate);
        };

        requestRef.current = requestAnimationFrame(animate);
        return () => cancelAnimationFrame(requestRef.current);
    }, [prefersReducedMotion, manualPaused]);

    const marqueeData = prefersReducedMotion ? data : [...data, ...data];

    return (
        <ColoredSection color="WHITE">
            <div
                id="teams"
                className="bg-black min-h-screen text-white px-4 md:px-8 pt-28 pb-16 overflow-hidden"
            >
                <div className="container max-w-7xl mx-auto">
                    <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/25 pb-4 mb-10">
                        <div className="flex items-end">
                            <span className="w-3.5 h-3.5 bg-white mb-3 mr-3 shrink-0" />
                            <h1 className="font-bebasneue text-[44px] md:text-[72px] leading-none uppercase tracking-wide text-white">
                                Meet Our Team
                            </h1>
                        </div>
                        {!prefersReducedMotion && (
                            <button
                                type="button"
                                aria-pressed={manualPaused}
                                onClick={() => setManualPaused((prev) => !prev)}
                                className="px-4 py-2 border border-white/40 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#DD846E] hover:text-black hover:border-[#DD846E] transition-colors"
                            >
                                {manualPaused ? 'Resume Scroll' : 'Pause Scroll'}
                            </button>
                        )}
                    </div>
                </div>

                <div
                    className={`mt-6 w-full ${prefersReducedMotion ? 'overflow-x-auto' : 'overflow-hidden'}`}
                    onMouseEnter={() => {
                        isPaused.current = true;
                    }}
                    onMouseLeave={() => {
                        isPaused.current = false;
                    }}
                >
                    <div
                        ref={trackRef}
                        className={`flex gap-6 ${prefersReducedMotion ? 'flex-wrap justify-center max-w-7xl mx-auto' : 'will-change-transform'}`}
                        style={{ width: prefersReducedMotion ? 'auto' : 'max-content' }}
                    >
                        {marqueeData.map((item, index) => (
                            <div
                                key={`${item.name}-${index}`}
                                aria-hidden={!prefersReducedMotion && index >= data.length ? 'true' : undefined}
                            >
                                <DeveloperCard item={item} />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </ColoredSection>
    );
}

'use client';

import { useEffect, useState } from 'react';
import { ReactLenis, useLenis } from 'lenis/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

function LenisScrollTriggerSync() {
    useLenis(() => {
        ScrollTrigger.update();
    });

    useEffect(() => {
        ScrollTrigger.refresh();
    }, []);

    return null;
}

function LenisScroll({ children }) {
    const [reduceMotion, setReduceMotion] = useState(false);

    useEffect(() => {
        const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
        const update = () => setReduceMotion(mq.matches);
        update();
        mq.addEventListener('change', update);
        return () => mq.removeEventListener('change', update);
    }, []);

    if (reduceMotion) {
        return <>{children}</>;
    }

    return (
        <ReactLenis
            root
            options={{
                lerp: 0.3,
                wheelMultiplier: 1.3,
                smoothWheel: true,
            }}
        >
            <LenisScrollTriggerSync />
            {children}
        </ReactLenis>
    );
}

export default LenisScroll;

import React from 'react';
import Cardpeople from '@/components/Cardpeople';
import ColoredSection from '@/components/ColoredSection';

export const metadata = {
    title: 'People',
    description:
        'Meet the faculty members, technical staff, and student association members of Computer Science & Engineering at GEC Palakkad.',
};

export default function PeoplePage() {
    return (
        <ColoredSection color="BLACK">
            <div className="min-h-screen bg-white text-black">
                <div className="bg-white border-b-2 border-black">
                    <div className="container max-w-7xl mx-auto px-4 md:px-8 pt-28 pb-10">
                        <div className="flex items-end mb-3">
                            <span className="w-3.5 h-3.5 bg-black mb-3 mr-3 shrink-0" />
                            <h1 className="font-bebasneue text-[44px] md:text-[60px] leading-none uppercase tracking-wide text-black">
                                People
                            </h1>
                        </div>
                        <p className="text-neutral-700 text-sm md:text-base max-w-2xl">
                            Faculty members, technical staff, and CSE Association office bearers driving teaching, research, and student initiatives.
                        </p>
                    </div>
                </div>
                <div className="container max-w-7xl mx-auto px-4 md:px-8 py-8">
                    <Cardpeople />
                </div>
            </div>
        </ColoredSection>
    );
}

'use client';

import React, { useEffect, useState } from 'react';
import { AcademicsLabsDataForCard } from '@/constants/contents';
import { getFacilities } from '@/actions/facility.action';
import ColoredSection from '@/components/ColoredSection';
import { isSafeUrl } from '@/lib/security';

const AcademicsLabs = () => {
    const [labs, setLabs] = useState(AcademicsLabsDataForCard);

    useEffect(() => {
        let mounted = true;
        getFacilities()
            .then((dbFacilities) => {
                if (mounted && Array.isArray(dbFacilities) && dbFacilities.length > 0) {
                    setLabs(
                        dbFacilities.map((f) => ({
                            title: f.name,
                            description: f.description,
                            pdfUrl: f.pdfUrl || null,
                        }))
                    );
                }
            })
            .catch(() => {});
        return () => {
            mounted = false;
        };
    }, []);

    return (
        <ColoredSection color="BLACK" className="bg-white w-full scroll-mt-24" id="acad_labs">
            <div className="container max-w-7xl mx-auto px-4 md:px-8 py-14">
                <div className="flex items-end border-b-2 border-black pb-3 mb-8">
                    <span className="w-3 h-3 bg-black mb-2.5 mr-3 shrink-0" />
                    <h2 className="text-3xl md:text-5xl font-normal font-bebasneue tracking-wide uppercase text-black">
                        . Labs &amp; Facilities
                    </h2>
                </div>
                <p className="font-montserrat text-sm sm:text-base text-neutral-700 max-w-3xl mb-8 leading-relaxed">
                    Specialized computing laboratories, smart classrooms, and seminar halls supporting undergraduate projects, systems programming, networking, and postgraduate research.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {labs.map((item, i) => (
                        <div
                            key={item.title || i}
                            className="border border-black bg-white p-6 flex flex-col justify-between hover:border-[#DD846E] transition-colors"
                        >
                            <div>
                                <h3 className="font-bebasneue text-2xl tracking-wide uppercase text-black">
                                    {item.title}
                                </h3>
                                <p className="font-montserrat text-xs sm:text-sm text-neutral-700 mt-3 leading-relaxed">
                                    {item.description}
                                </p>
                            </div>
                            {item.pdfUrl && isSafeUrl(item.pdfUrl) && (
                                <div className="mt-4 pt-3 border-t border-black/15">
                                    <a
                                        href={item.pdfUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-xs font-bold uppercase tracking-wider text-black hover:text-[#DD846E] transition-colors"
                                    >
                                        Facility Document →
                                    </a>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </ColoredSection>
    );
};

export default AcademicsLabs;

'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { AcademicsDataForCard } from '@/constants/contents';
import { getCourses } from '@/actions/course.action';
import ColoredSection from '@/components/ColoredSection';
import { isSafeUrl } from '@/lib/security';

const AcademicsPrograms = () => {
    const [courses, setCourses] = useState(AcademicsDataForCard);

    useEffect(() => {
        let mounted = true;
        getCourses()
            .then((dbCourses) => {
                if (mounted && Array.isArray(dbCourses) && dbCourses.length > 0) {
                    setCourses(
                        dbCourses.map((c) => ({
                            title: c.name,
                            description: c.description,
                            image: c.imageUrl || '/icons/acadamic-logo1.svg',
                            pdfUrl: c.pdfUrl || null,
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
        <ColoredSection color="WHITE" className="bg-black w-full relative overflow-hidden scroll-mt-24" id="acad_pgms">
            <div className="absolute inset-0 brightness-[0.28] pointer-events-none">
                <Image
                    src="/media/bg-acadamic.jpeg"
                    alt=""
                    fill
                    className="object-cover"
                />
            </div>

            <div className="relative z-10 container max-w-7xl mx-auto px-4 md:px-8 py-16 md:py-24 text-white">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                    <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-4">
                        <div className="flex items-end">
                            <span className="w-3 h-3 bg-white mb-2.5 mr-3 shrink-0" />
                            <h2 className="text-3xl md:text-5xl font-normal font-bebasneue tracking-wide uppercase">
                                . Programmes &amp; Syllabi
                            </h2>
                        </div>
                        <p className="font-montserrat text-sm sm:text-base text-white/80 leading-relaxed">
                            The Department of Computer Science &amp; Engineering (CSE) offers undergraduate, postgraduate, and doctoral programmes affiliated with APJ Abdul Kalam Technological University (KTU).
                        </p>
                        <div className="pt-4 flex flex-wrap gap-2">
                            <a
                                href="https://ktu.edu.in/academics/scheme"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-4 py-2 border border-white/40 bg-black/50 text-xs font-bold uppercase tracking-wider hover:bg-[#DD846E] hover:text-black hover:border-[#DD846E] transition-colors"
                            >
                                KTU Curriculum &amp; Schemes →
                            </a>
                        </div>
                    </div>

                    <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
                        {courses.map((item, i) => (
                            <div
                                key={item.title || i}
                                className="border border-white/25 bg-black/75 p-6 flex flex-col justify-between"
                            >
                                <div>
                                    <div className="h-36 w-full flex items-center justify-center bg-white/5 border border-white/10 mb-5 p-4">
                                        <img
                                            className="max-h-full w-auto object-contain"
                                            src={item.image || '/icons/acadamic-logo1.svg'}
                                            alt={item.title}
                                            onError={(e) => {
                                                e.currentTarget.onerror = null;
                                                e.currentTarget.src = '/icons/acadamic-logo1.svg';
                                            }}
                                        />
                                    </div>
                                    <h3 className="font-bebasneue text-2xl tracking-wide uppercase text-white">
                                        {item.title}
                                    </h3>
                                    <p className="font-montserrat text-xs sm:text-sm text-white/75 mt-2 leading-relaxed">
                                        {item.description}
                                    </p>
                                </div>

                                <div className="mt-5 pt-4 border-t border-white/15 flex flex-wrap gap-2">
                                    {item.pdfUrl && isSafeUrl(item.pdfUrl) ? (
                                        <a
                                            href={item.pdfUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="px-3 py-1.5 bg-white text-black text-xs font-bold uppercase tracking-wider hover:bg-[#DD846E] transition-colors"
                                        >
                                            View Syllabus PDF →
                                        </a>
                                    ) : (
                                        <a
                                            href="https://ktu.edu.in/academics/scheme"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="px-3 py-1.5 bg-white/15 text-white text-xs font-bold uppercase tracking-wider hover:bg-[#DD846E] hover:text-black transition-colors"
                                        >
                                            KTU Scheme Syllabus →
                                        </a>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </ColoredSection>
    );
};

export default AcademicsPrograms;

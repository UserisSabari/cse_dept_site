import React from 'react';
import AcademicsIntro from '@/components/AcademicsIntro';
import AcademicsPrograms from '@/components/AcademicsPrograms';
import AcademicsLabs from '@/components/AcademicsLabs';
import ColoredSection from '@/components/ColoredSection';
import { getSubjects } from '@/actions/subject.action';
import { isSafeUrl } from '@/lib/security';

export const metadata = {
    title: 'Academics',
    description:
        'Explore undergraduate (B.Tech) and postgraduate (M.Tech) programs, PEOs, PSOs, POs, courses, department library, and computing laboratories in CSE at GEC Palakkad.',
};

export const revalidate = 3600;

export default async function Academics() {
    const subjects = await getSubjects().catch(() => []);

    const navSections = [
        { label: 'PO, PSO & PEO', href: '#acad_intro' },
        { label: 'Programmes & Syllabi', href: '#acad_pgms' },
        { label: 'Courses', href: '#acad_courses' },
        { label: 'Labs & Facilities', href: '#acad_labs' },
        { label: 'Department Library', href: '#acad_library' },
    ];

    return (
        <div className="bg-white text-black">
            <ColoredSection color="BLACK" className="bg-white border-b-2 border-black">
                <div className="container max-w-7xl mx-auto px-4 md:px-8 pt-28 pb-10">
                    <div className="flex items-end mb-4">
                        <span className="w-3.5 h-3.5 bg-black mb-3 mr-3 shrink-0" />
                        <h1 className="font-bebasneue text-[44px] md:text-[60px] leading-none uppercase tracking-wide text-black">
                            Academics
                        </h1>
                    </div>
                    <p className="text-neutral-700 text-sm md:text-base max-w-2xl mb-6">
                        Curriculum outcomes, degree programmes, semester courses, computing laboratories, and learning resources at CSE GEC Palakkad.
                    </p>
                    <div className="flex flex-wrap gap-2">
                        {navSections.map((sec) => (
                            <a
                                key={sec.href}
                                href={sec.href}
                                className="px-4 py-2 border border-black bg-white text-black text-xs sm:text-sm font-bold uppercase tracking-wider hover:bg-black hover:text-white transition-colors"
                            >
                                {sec.label}
                            </a>
                        ))}
                    </div>
                </div>
            </ColoredSection>

            <AcademicsIntro />
            <AcademicsPrograms />

            {/* Courses Section */}
            <ColoredSection color="BLACK" className="bg-white w-full border-b border-black/15 scroll-mt-24" id="acad_courses">
                <div className="container max-w-7xl mx-auto px-4 md:px-8 py-14">
                    <div className="flex items-end border-b-2 border-black pb-3 mb-8">
                        <span className="w-3 h-3 bg-black mb-2.5 mr-3 shrink-0" />
                        <h2 className="text-3xl md:text-5xl font-normal font-bebasneue tracking-wide uppercase text-black">
                            . Courses &amp; Curriculum
                        </h2>
                    </div>

                    {Array.isArray(subjects) && subjects.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                            {subjects.map((sub) => (
                                <div
                                    key={sub._id}
                                    className="border border-black bg-white p-5 flex flex-col justify-between"
                                >
                                    <div>
                                        <div className="flex items-center justify-between gap-2 mb-2">
                                            <span className="text-[11px] font-bold uppercase tracking-wider bg-black text-white px-2 py-0.5">
                                                {sub.semester || sub.sem || 'Semester'}
                                            </span>
                                            {(sub.subCode || sub.courseCode) && (
                                                <span className="text-xs font-bold uppercase tracking-wider text-neutral-700">
                                                    {sub.subCode || sub.courseCode}
                                                </span>
                                            )}
                                        </div>
                                        <h3 className="font-bebasneue text-2xl tracking-wide uppercase text-black">
                                            {sub.name}
                                        </h3>
                                        {(sub.courseId?.name || sub.yearOfScheme) && (
                                            <p className="text-xs text-[#595959] mt-1">
                                                {[sub.courseId?.name, sub.yearOfScheme ? `Scheme ${sub.yearOfScheme}` : null].filter(Boolean).join(' • ')}
                                            </p>
                                        )}
                                    </div>
                                    {sub.pdfUrl && isSafeUrl(sub.pdfUrl) && (
                                        <a
                                            href={sub.pdfUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="mt-4 inline-block text-xs font-bold uppercase tracking-wider text-black hover:text-[#DD846E] transition-colors"
                                        >
                                            Course Syllabus →
                                        </a>
                                    )}
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="border border-black p-6 bg-white">
                                <h3 className="font-bebasneue text-2xl tracking-wide uppercase mb-2">
                                    B.Tech CSE (8 Semesters)
                                </h3>
                                <p className="text-sm text-neutral-700 leading-relaxed mb-4">
                                    Core foundations in Data Structures, Algorithms, Operating Systems, Computer Networks, DBMS, Compiler Design, AI &amp; Machine Learning, and Capstone Design Projects under the KTU curriculum.
                                </p>
                                <a
                                    href="https://ktu.edu.in/academics/scheme"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-xs font-bold uppercase tracking-wider text-black hover:text-[#DD846E]"
                                >
                                    View KTU B.Tech Scheme →
                                </a>
                            </div>
                            <div className="border border-black p-6 bg-white">
                                <h3 className="font-bebasneue text-2xl tracking-wide uppercase mb-2">
                                    M.Tech Computational Linguistics (4 Semesters)
                                </h3>
                                <p className="text-sm text-neutral-700 leading-relaxed mb-4">
                                    Advanced postgraduate coursework in Natural Language Processing, Machine Learning, Corpus Linguistics, Information Retrieval, and Dissertation Research.
                                </p>
                                <a
                                    href="https://ktu.edu.in/academics/scheme"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-xs font-bold uppercase tracking-wider text-black hover:text-[#DD846E]"
                                >
                                    View KTU M.Tech Scheme →
                                </a>
                            </div>
                        </div>
                    )}
                </div>
            </ColoredSection>

            <AcademicsLabs />

            {/* Department Library Section */}
            <ColoredSection color="BLACK" className="bg-[#F6F6F5] w-full border-t border-black/15 scroll-mt-24" id="acad_library">
                <div className="container max-w-7xl mx-auto px-4 md:px-8 py-14">
                    <div className="flex items-end border-b-2 border-black pb-3 mb-6">
                        <span className="w-3 h-3 bg-black mb-2.5 mr-3 shrink-0" />
                        <h2 className="text-3xl md:text-5xl font-normal font-bebasneue tracking-wide uppercase text-black">
                            . Department Library
                        </h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="border border-black bg-white p-6">
                            <h3 className="font-bebasneue text-2xl tracking-wide uppercase mb-2">
                                CSE Reference Collection
                            </h3>
                            <p className="text-sm text-neutral-700 leading-relaxed">
                                The CSE Department Library maintains core textbooks, GATE &amp; competitive exam preparation guides, university question banks, and bound B.Tech/M.Tech project reports for quick reference by students and faculty.
                            </p>
                        </div>
                        <div className="border border-black bg-white p-6 flex flex-col justify-between">
                            <div>
                                <h3 className="font-bebasneue text-2xl tracking-wide uppercase mb-2">
                                    Central Library &amp; Digital Access
                                </h3>
                                <p className="text-sm text-neutral-700 leading-relaxed mb-4">
                                    Students also have full access to the GEC Palakkad Central Library, IEEE/ACM digital subscriptions, and institutional learning portals.
                                </p>
                            </div>
                            <a
                                href="https://gecskp.ac.in/library"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-block w-fit px-4 py-2 bg-black text-white text-xs font-bold uppercase tracking-wider hover:bg-[#DD846E] hover:text-black transition-colors"
                            >
                                Central Library Portal →
                            </a>
                        </div>
                    </div>
                </div>
            </ColoredSection>
        </div>
    );
}

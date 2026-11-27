import React from 'react';
import ColoredSection from '@/components/ColoredSection';

const SectionTitle = ({ children }) => (
    <div className="flex items-end mb-4">
        <span className="w-3 h-3 bg-black mb-2.5 mr-3 shrink-0" />
        <h2 className="font-bebasneue text-[30px] md:text-[42px] font-normal leading-none uppercase tracking-wide text-black">
            . {children}
        </h2>
    </div>
);

const SectionSubtitle = ({ children }) => (
    <h3 className="py-2 font-montserrat text-base md:text-lg font-semibold text-black">
        {children}
    </h3>
);

const List = ({ items }) => (
    <ul className="list-disc pl-6 font-montserrat font-normal text-neutral-700 pt-2 text-sm sm:text-base leading-relaxed space-y-2.5">
        {items.map((item, index) => (
            <li key={index}>{item}</li>
        ))}
    </ul>
);

const Section = ({ title, subtitle, items }) => (
    <div className="py-8 border-b border-black/15 last:border-b-0">
        <SectionTitle>{title}</SectionTitle>
        {subtitle && <SectionSubtitle>{subtitle}</SectionSubtitle>}
        <List items={items} />
    </div>
);

const AcademicsIntro = () => {
    const sections = [
        {
            title: 'Program Education Objectives (PEOs)',
            subtitle:
                'Within a short span of time after graduation, the graduates shall:',
            items: [
                'PEO1: Apply strong analytical, design, and implementation skills required to formulate and solve computer science problems.',
                'PEO2: Be employed as computer science professionals beyond entry-level positions.',
                'PEO3: Route their talents into postgraduate and research programs, promoting advancements in emerging areas.',
                'PEO4: Function, communicate, collaborate, and continue learning effectively as ethically and socially responsible professionals.',
            ],
        },
        {
            title: 'Program Specific Outcomes (PSOs)',
            items: [
                'PSO1 (Problem Solving Skills): Ability to design and develop computer programs and computer-based systems of moderate complexity in system software, multimedia, databases, networking, artificial intelligence, web design, and information security.',
                'PSO2 (Professional Skills): Ability to apply standard practices and methods in software project management and development using suitable programming environments to deliver quality products for the industry.',
            ],
        },
        {
            title: 'Program Outcomes (POs)',
            subtitle: 'Engineering Graduates will be able to:',
            items: [
                'PO1 — Engineering knowledge: Apply mathematics, science, engineering fundamentals, and specialization to solve complex engineering problems.',
                'PO2 — Problem analysis: Identify, formulate, review research literature, and analyze complex engineering problems reaching substantiated conclusions.',
                'PO3 — Design/development of solutions: Design solutions for complex engineering problems and system components with consideration for public health, safety, cultural, societal, and environmental needs.',
                'PO4 — Conduct investigations of complex problems: Use research-based knowledge and methods including experiments, data analysis, and synthesis to provide valid conclusions.',
                'PO5 — Modern tool usage: Create, select, and apply appropriate techniques, resources, and modern engineering and IT tools to complex engineering activities.',
                'PO6 — The engineer and society: Apply contextual reasoning to assess societal, health, safety, legal, and cultural issues relevant to professional engineering practice.',
                'PO7 — Environment and sustainability: Understand the impact of professional engineering solutions in societal and environmental contexts and demonstrate knowledge of sustainable development.',
                'PO8 — Ethics: Apply ethical principles and commit to professional ethics, responsibilities, and norms of engineering practice.',
                'PO9 — Individual and team work: Function effectively as an individual, and as a member or leader in diverse teams and multidisciplinary settings.',
                'PO10 — Communication: Communicate effectively on complex engineering activities with the engineering community and society at large.',
                'PO11 — Project management and finance: Demonstrate knowledge of engineering and management principles and apply them to manage projects in multidisciplinary environments.',
                'PO12 — Life-long learning: Recognize the need for, and engage in, independent and life-long learning in the broadest context of technological change.',
            ],
        },
    ];

    return (
        <ColoredSection
            color="BLACK"
            className="bg-white w-full px-4 md:px-8 py-8 scroll-mt-24"
            id="acad_intro"
        >
            <div className="container max-w-7xl mx-auto">
                {sections.map((section, index) => (
                    <Section key={index} {...section} />
                ))}
            </div>
        </ColoredSection>
    );
};

export default AcademicsIntro;

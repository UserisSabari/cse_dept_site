'use client';
import React, { useState, useEffect } from 'react';
import { departmentMagazine as staticDepartmentMagazine, pgNewsLetter as staticPgNewsletter } from './magazine';
import { getMagazines } from '@/actions/magazine.action';
import Modal from './modal';
import ColoredSection from '../../../../components/ColoredSection';
import FlipBook from './FlipBook';
import { isSafeUrl } from '@/lib/security';

const MagazineCard = ({ event, onCardClick }) => {
    const handleClick = () => {
        if (event.pdf) {
            onCardClick(event.pdf);
        }
    };

    return (
        <button
            type="button"
            className="w-full text-left border border-black bg-white flex flex-col md:flex-row p-5 md:p-6 gap-6 cursor-pointer group hover:border-[#DD846E] transition-colors"
            onClick={handleClick}
        >
            <div className="aspect-[4/5] w-full md:w-[200px] shrink-0 overflow-hidden border border-black/15 bg-[#F6F6F5]">
                <img
                    src={event.image || "/events/quanta'22.png"}
                    alt={event.title}
                    width={500}
                    height={625}
                    className="object-contain w-full h-full grayscale group-hover:grayscale-0 transition duration-300"
                />
            </div>

            <div className="flex flex-col justify-between flex-1">
                <div>
                    <div className="flex items-end mb-2 text-black">
                        <span className="w-2 h-2 bg-black mb-2 mr-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                        <h3 className="font-bebasneue text-2xl md:text-3xl tracking-wide uppercase group-hover:text-[#DD846E] group-hover:translate-x-1 transition-all duration-300">
                            {event.title}
                        </h3>
                    </div>

                    <p className="text-sm md:text-base text-black/75 leading-relaxed mt-2">
                        {event.description}
                    </p>
                </div>

                <div className="mt-6 pt-4 border-t border-black flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                        <p className="text-xs uppercase font-bold tracking-wider text-[#595959]">
                            Published In
                        </p>
                        <p className="text-sm md:text-base font-bold text-black group-hover:text-[#DD846E] transition-colors">
                            {event.date}
                        </p>
                    </div>
                    <span className="inline-block text-center bg-black text-white text-xs md:text-sm font-bold uppercase tracking-wider px-5 py-2 group-hover:bg-[#DD846E] group-hover:text-black transition-colors w-full sm:w-auto">
                        READ →
                    </span>
                </div>
            </div>
        </button>
    );
};

const MagazineSection = ({ title, events, onCardClick, gridClass = 'grid-cols-1 md:grid-cols-2' }) => {
    const [visibleEvents, setVisibleEvents] = useState(4);

    const loadMore = () => {
        setVisibleEvents((prevVisible) => Math.min(prevVisible + 4, events.length));
    };

    return (
        <div className="py-8">
            <div className="w-full flex justify-start items-end mb-6">
                <span className="w-3 h-3 bg-black mb-3 mr-3"></span>
                <h2 className="uppercase text-[30px] md:text-[42px] font-bold font-bebasneue tracking-wide text-black">
                    . {title}
                </h2>
            </div>
            <div className={`grid ${gridClass} gap-6 md:gap-8`}>
                {events.slice(0, visibleEvents).map((event, index) => (
                    <MagazineCard
                        key={event.id || index}
                        event={event}
                        onCardClick={onCardClick}
                    />
                ))}
            </div>
            {visibleEvents < events.length && (
                <div className="text-center mt-8">
                    <button
                        type="button"
                        className="bg-black hover:bg-[#DD846E] text-white text-xs md:text-sm font-bold uppercase tracking-wider px-6 py-2.5 transition-colors"
                        onClick={loadMore}
                    >
                        Load More
                    </button>
                </div>
            )}
        </div>
    );
};

export default function Page() {
    const [selectedPdf, setSelectedPdf] = useState(null);
    const [showModal, setShowModal] = useState(false);
    const [departmentMagazines, setDepartmentMagazines] = useState(staticDepartmentMagazine);
    const [pgNewsletters, setPgNewsletters] = useState(staticPgNewsletter);

    useEffect(() => {
        async function fetchMagazines() {
            try {
                const dbMagazines = await getMagazines();
                if (dbMagazines && dbMagazines.length > 0) {
                    const mapped = dbMagazines.map((m) => ({
                        id: m._id,
                        title: m.name,
                        description: m.description,
                        date: m.date
                            ? new Date(m.date).toLocaleDateString('en-US', {
                                  year: 'numeric',
                                  month: 'long',
                                  day: 'numeric',
                              })
                            : '',
                        image: m.frontPageUrl || "/events/quanta'22.png",
                        pdf: m.pdfUrl,
                        category: m.category || '',
                    }));

                    const newsletters = mapped.filter((m) =>
                        m.category.toLowerCase().includes('newsletter')
                    );
                    const depts = mapped.filter(
                        (m) => !m.category.toLowerCase().includes('newsletter')
                    );

                    if (depts.length > 0) {
                        setDepartmentMagazines([...depts, ...staticDepartmentMagazine]);
                    }
                    if (newsletters.length > 0) {
                        setPgNewsletters([...newsletters, ...staticPgNewsletter]);
                    }
                }
            } catch (err) {
                console.error('Error fetching magazines from database:', err);
            }
        }
        fetchMagazines();
    }, []);

    const isPdfSource = (url) =>
        typeof url === 'string' &&
        (url.toLowerCase().endsWith('.pdf') ||
            url.includes('utfs.io/') ||
            url.includes('.ufs.sh/'));

    const handleCardClick = (pdf) => {
        if (!pdf || typeof pdf !== 'string') return;
        const isLocalPath = pdf.startsWith('/') && !pdf.startsWith('//');
        if (!isLocalPath && !isSafeUrl(pdf)) return;

        if (isPdfSource(pdf) || isLocalPath) {
            setSelectedPdf(pdf);
            setShowModal(true);
        } else {
            window.open(pdf, '_blank', 'noopener,noreferrer');
        }
    };

    const closeModal = () => {
        setShowModal(false);
        setSelectedPdf(null);
    };

    return (
        <ColoredSection color="BLACK">
            <div className="min-h-screen bg-white text-black">
                <div className="bg-white border-b-2 border-black">
                    <div className="container mx-auto w-full pt-28 pb-10 px-4 md:px-8">
                        <div className="flex items-end mb-3">
                            <span className="w-3 h-3 bg-black mb-3 mr-3"></span>
                            <h1 className="uppercase text-[40px] md:text-[56px] leading-none font-bold font-bebasneue tracking-wide text-black">
                                Magazine &amp; Newsletters
                            </h1>
                        </div>
                        <p className="text-black/70 text-sm md:text-base max-w-2xl">
                            Annual department magazines, association reports, and postgraduate newsletters.
                        </p>
                    </div>
                </div>

                <div className="bg-white container mx-auto px-4 md:px-8 py-4">
                    <MagazineSection
                        title="Department Magazine"
                        events={departmentMagazines}
                        onCardClick={handleCardClick}
                        gridClass="grid-cols-1 md:grid-cols-2"
                    />
                    <MagazineSection
                        title="PG Newsletter"
                        events={pgNewsletters}
                        onCardClick={handleCardClick}
                        gridClass="grid-cols-1"
                    />
                </div>
            </div>

            {showModal && selectedPdf && (
                <Modal onClose={closeModal}>
                    {isPdfSource(selectedPdf) ? (
                        <FlipBook pdf={selectedPdf} />
                    ) : (
                        <iframe
                            src={selectedPdf}
                            title="External Content"
                            width="100%"
                            height="600px"
                            style={{ border: 'none' }}
                        />
                    )}
                </Modal>
            )}
        </ColoredSection>
    );
}

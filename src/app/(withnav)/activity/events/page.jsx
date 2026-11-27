'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { getEvents } from '@/actions/event.action';
import { upcomingEvents as fallbackUpcoming, pastEvents as fallbackPast } from './eventsData';
import ColoredSection from '../../../../components/ColoredSection';
import EmptyState from '@/components/ui/EmptyState';
import { SkeletonList } from '@/components/ui/SkeletonCard';
import { MdEvent } from 'react-icons/md';
import { FaFilter, FaArrowDownWideShort, FaCalendarDays } from 'react-icons/fa6';

// Helper to determine Academic Year from date (KTU academic cycle: June 1 to May 31)
export function getAcademicYear(dateInput) {
    if (!dateInput) return '2025-26';
    const d = new Date(dateInput);
    if (isNaN(d.getTime())) return '2025-26';
    const year = d.getFullYear();
    const month = d.getMonth(); // 0 = Jan, 4 = May, 5 = June
    if (month >= 5) {
        return `${year}-${String(year + 1).slice(-2)}`;
    } else {
        return `${year - 1}-${String(year).slice(-2)}`;
    }
}

const EventCard = ({ event }) => {
    const [isHovered, setIsHovered] = useState(false);
    const router = useRouter();

    const handleCardClick = () => {
        router.push(`/activity/events/${event._id}`);
    };

    return (
        <div
            className="border border-gray-200 bg-[#F6F6F5] hover:bg-white flex flex-col md:flex-row p-5 md:p-6 space-y-4 md:space-y-0 gap-6 cursor-pointer group transition-all duration-300 hover:shadow-md"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onClick={handleCardClick}
        >
            <div className="h-56 md:h-auto w-full md:w-[260px] lg:w-[280px] shrink-0 overflow-hidden bg-gray-100 flex items-center justify-center">
                <img
                    src={event.image || '/ui/placeholder-image.jpeg'}
                    alt={event.title || 'Event poster'}
                    onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = '/ui/placeholder-image.jpeg';
                    }}
                    className={`object-cover w-full h-full transition duration-500 ${
                        isHovered ? 'scale-105 grayscale-0' : 'grayscale'
                    }`}
                />
            </div>

            <div className="flex flex-col justify-between flex-1 min-w-0">
                <div>
                    {/* Meta Tags: Academic Year & Mode */}
                    <div className="flex flex-wrap items-center gap-2 mb-2.5">
                        <span className="text-[11px] font-bold uppercase tracking-wider bg-black text-white px-2 py-0.5">
                            {event.academicYear}
                        </span>
                        <span className="text-[11px] font-semibold uppercase tracking-wider bg-gray-200 text-gray-800 px-2 py-0.5">
                            {event.mode}
                        </span>
                    </div>

                    {/* Title */}
                    <h3 className="font-bold text-lg md:text-xl text-black leading-snug group-hover:text-[#DD846E] transition-colors duration-300">
                        {event.title}
                    </h3>

                    {/* Description */}
                    <p className="text-sm md:text-base text-gray-600 line-clamp-3 mt-2 leading-relaxed">
                        {event.description}
                    </p>
                </div>

                <div className="mt-4 pt-3 border-t border-gray-200 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-1.5 text-xs sm:text-sm text-gray-600 font-medium">
                        <FaCalendarDays className="text-gray-400" />
                        <span>
                            {new Date(event.date).toLocaleDateString('en-US', {
                                year: 'numeric',
                                month: 'short',
                                day: 'numeric',
                            })}
                        </span>
                    </div>

                    <div>
                        {event.registrationLink ? (
                            <a
                                href={event.registrationLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={(e) => e.stopPropagation()}
                                className="inline-flex items-center text-xs sm:text-sm font-bold uppercase tracking-wider px-3.5 py-1.5 bg-black text-white group-hover:bg-[#DD846E] transition-colors"
                            >
                                Register Now â†’
                            </a>
                        ) : (
                            <span className="inline-flex items-center text-xs sm:text-sm font-semibold text-gray-700 group-hover:text-black transition-colors">
                                View Details â†’
                            </span>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

const EventsSection = ({ title, events }) => {
    return (
        <div className="py-6 px-4 md:px-0">
            <div className="w-full flex justify-start items-end mb-6">
                <span className="w-3 h-3 bg-black mb-4 mr-3"></span>
                <h2 className="uppercase text-[28px] md:text-[38px] font-bold font-bebasneue tracking-wide text-black">
                    . {title}
                </h2>
                <span className="ml-3 mb-2 text-xs font-semibold text-gray-500">
                    ({events.length} {events.length === 1 ? 'event' : 'events'})
                </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                {events.length === 0 ? (
                    <div className="col-span-2">
                        <EmptyState
                            icon={<MdEvent size={64} />}
                            title={`No ${title.toLowerCase()} found`}
                            description="No events match the selected academic year criteria."
                        />
                    </div>
                ) : (
                    events.map((event) => (
                        <EventCard key={event._id} event={event} />
                    ))
                )}
            </div>
        </div>
    );
};

export default function Page() {
    const [allEvents, setAllEvents] = useState([]);
    const [selectedYear, setSelectedYear] = useState('all');
    const [sortOrder, setSortOrder] = useState('recent'); // 'recent' | 'oldest'
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchEvents() {
            try {
                let events = await getEvents();
                // If DB is empty, gracefully use curated departmental eventsData
                if (!Array.isArray(events) || events.length === 0) {
                    events = [
                        ...fallbackUpcoming.map((e) => ({
                            _id: `upcoming-${e.id}`,
                            name: e.title,
                            details: e.description,
                            mode: e.mode,
                            date: e.date,
                            posters: [e.image],
                            regLinks: [e.registrationLink || ''],
                        })),
                        ...fallbackPast.map((e) => ({
                            _id: `past-${e.id}`,
                            name: e.title,
                            details: e.description,
                            mode: e.mode,
                            date: e.date,
                            posters: [e.image],
                            regLinks: [e.registrationLink || ''],
                        })),
                    ];
                }

                const mapped = events.map((e) => ({
                    _id: String(e._id || e.id),
                    title: e.name || e.title,
                    description: e.details || e.description,
                    mode: e.mode || 'Offline',
                    date: e.date,
                    image: e.posters?.[0] || e.image || '/ui/placeholder-image.jpeg',
                    registrationLink: e.regLinks?.[0] || e.registrationLink || null,
                    academicYear: getAcademicYear(e.date),
                }));

                setAllEvents(mapped);
            } catch (error) {
                console.error('Error fetching events:', error);
            } finally {
                setLoading(false);
            }
        }
        fetchEvents();
    }, []);

    // Derive unique sorted Academic Years (newest first, e.g. 2026-27, 2025-26)
    const availableYears = useMemo(() => {
        const years = Array.from(new Set(allEvents.map((e) => e.academicYear))).filter(Boolean);
        return years.sort((a, b) => {
            const startA = parseInt(a.split('-')[0]) || 0;
            const startB = parseInt(b.split('-')[0]) || 0;
            return startB - startA;
        });
    }, [allEvents]);

    // Filter and Sort events
    const { upcomingEvents, pastEvents } = useMemo(() => {
        const now = new Date();

        // 1. Filter by Academic Year
        const filtered = selectedYear === 'all'
            ? allEvents
            : allEvents.filter((e) => e.academicYear === selectedYear);

        // 2. Separate into Upcoming and Past
        const upcoming = filtered.filter((e) => new Date(e.date) >= now);
        const past = filtered.filter((e) => new Date(e.date) < now);

        // 3. Sort by date (recent events first by default)
        const sortFn = (a, b) => {
            const timeA = new Date(a.date).getTime() || 0;
            const timeB = new Date(b.date).getTime() || 0;
            return sortOrder === 'recent' ? timeB - timeA : timeA - timeB;
        };

        return {
            upcomingEvents: [...upcoming].sort(sortFn),
            pastEvents: [...past].sort(sortFn),
        };
    }, [allEvents, selectedYear, sortOrder]);

    const totalVisibleEvents = upcomingEvents.length + pastEvents.length;

    return (
        <ColoredSection color="BLACK">
            <div className="min-h-screen bg-white">
                {/* Header Banner */}
                <div className="bg-[#e9e8e9]">
                    <div className="container mx-auto w-full h-[220px] md:h-[280px] flex flex-col justify-end pb-8 px-4 md:px-8">
                        <div className="flex items-end">
                            <span className="w-3 h-3 bg-black mb-5 mr-3"></span>
                            <h1 className="uppercase text-[32px] md:text-[48px] font-bold font-bebasneue tracking-wide text-black">
                                Events
                            </h1>
                        </div>
                        <p className="text-gray-600 text-sm md:text-base max-w-2xl">
                            Explore technical workshops, hackathons, academic seminars, and symposiums hosted by the Department of Computer Science & Engineering.
                        </p>
                    </div>
                </div>

                <div className="container mx-auto px-4 md:px-8 py-8">
                    {/* Controls: Academic Year Filter & Sort Toggle */}
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 py-4 border-b border-gray-200 mb-8">
                        {/* Academic Year Filter */}
                        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                            <span className="text-xs uppercase font-bold tracking-wider text-gray-500 mr-1 flex items-center gap-1.5">
                                <FaFilter className="text-gray-400" />
                                Academic Year:
                            </span>
                            <button
                                onClick={() => setSelectedYear('all')}
                                className={`px-3.5 py-1.5 text-xs sm:text-sm font-semibold transition-all duration-200 border ${
                                    selectedYear === 'all'
                                        ? 'bg-black text-white border-black'
                                        : 'bg-[#F6F6F5] text-gray-700 border-transparent hover:bg-gray-200'
                                }`}
                            >
                                All ({allEvents.length})
                            </button>
                            {availableYears.map((yr) => {
                                const count = allEvents.filter((e) => e.academicYear === yr).length;
                                return (
                                    <button
                                        key={yr}
                                        onClick={() => setSelectedYear(yr)}
                                        className={`px-3.5 py-1.5 text-xs sm:text-sm font-semibold transition-all duration-200 border ${
                                            selectedYear === yr
                                                ? 'bg-black text-white border-black'
                                                : 'bg-[#F6F6F5] text-gray-700 border-transparent hover:bg-gray-200'
                                        }`}
                                    >
                                        {yr} ({count})
                                    </button>
                                );
                            })}
                        </div>

                        {/* Sort Order Selector */}
                        <div className="flex items-center gap-2 self-start md:self-auto">
                            <span className="text-xs uppercase font-bold tracking-wider text-gray-500 flex items-center gap-1.5">
                                <FaArrowDownWideShort className="text-gray-400" />
                                Sort:
                            </span>
                            <div className="inline-flex border border-gray-300 p-0.5 bg-[#F6F6F5]">
                                <button
                                    onClick={() => setSortOrder('recent')}
                                    className={`px-3 py-1 text-xs font-semibold transition-colors ${
                                        sortOrder === 'recent'
                                            ? 'bg-black text-white'
                                            : 'text-gray-600 hover:text-black'
                                    }`}
                                >
                                    Recent First
                                </button>
                                <button
                                    onClick={() => setSortOrder('oldest')}
                                    className={`px-3 py-1 text-xs font-semibold transition-colors ${
                                        sortOrder === 'oldest'
                                            ? 'bg-black text-white'
                                            : 'text-gray-600 hover:text-black'
                                    }`}
                                >
                                    Oldest First
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Events Grid / Sections */}
                    {loading ? (
                        <SkeletonList variant="event" count={4} />
                    ) : totalVisibleEvents === 0 ? (
                        <div className="py-12">
                            <EmptyState
                                icon={<MdEvent size={64} />}
                                title="No events found"
                                description={
                                    selectedYear === 'all'
                                        ? "No events are currently scheduled."
                                        : `No events recorded for academic year ${selectedYear}.`
                                }
                            />
                        </div>
                    ) : (
                        <div className="space-y-8">
                            {/* Show Upcoming Events when there are upcoming events or when viewing all */}
                            {(upcomingEvents.length > 0 || (selectedYear === 'all' && pastEvents.length === 0)) && (
                                <EventsSection
                                    title="Upcoming Events"
                                    events={upcomingEvents}
                                />
                            )}

                            {/* Show Past Events */}
                            {(pastEvents.length > 0 || (selectedYear === 'all' && upcomingEvents.length === 0)) && (
                                <EventsSection
                                    title="Past Events"
                                    events={pastEvents}
                                />
                            )}
                        </div>
                    )}
                </div>
            </div>
        </ColoredSection>
    );
}


'use client';

import React, { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { getEvents } from '@/actions/event.action';
import { getNormalizedFallbackEvents, getAcademicYear } from './eventsData';
import ColoredSection from '../../../../components/ColoredSection';
import EmptyState from '@/components/ui/EmptyState';
import { SkeletonList } from '@/components/ui/SkeletonCard';
import { MdEvent } from 'react-icons/md';
import { isSafeUrl } from '@/lib/security';

const EventCard = ({ event }) => {
    return (
        <article className="relative border border-black bg-white flex flex-col p-5 gap-4 group transition-colors duration-200 hover:border-[#DD846E] h-full">
            <div className="aspect-[4/5] w-full shrink-0 overflow-hidden bg-[#F6F6F5] border border-black/15">
                <img
                    src={event.image || '/ui/placeholder-image.jpeg'}
                    alt={event.title || 'Event poster'}
                    onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = '/ui/placeholder-image.jpeg';
                    }}
                    className="object-contain w-full h-full grayscale group-hover:grayscale-0 group-hover:scale-105 transition duration-500"
                />
            </div>

            <div className="flex flex-col justify-between flex-1 min-w-0">
                <div>
                    <div className="flex flex-wrap items-center gap-2 mb-3">
                        <span className="text-[11px] font-bold uppercase tracking-wider bg-black text-white px-2.5 py-0.5">
                            {event.academicYear}
                        </span>
                        <span className="text-[11px] font-bold uppercase tracking-wider border border-black text-black px-2.5 py-0.5">
                            {event.mode}
                        </span>
                    </div>

                    <h3 className="font-bebasneue tracking-wide uppercase text-2xl md:text-[26px] text-black leading-tight group-hover:text-[#DD846E] transition-colors duration-200">
                        <Link
                            href={`/activity/events/${event._id}`}
                            className="after:absolute after:inset-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#DD846E]"
                        >
                            {event.title}
                        </Link>
                    </h3>

                    <p className="text-sm md:text-base text-black/70 line-clamp-3 mt-2 leading-relaxed">
                        {event.description}
                    </p>
                </div>

                <div className="mt-5 pt-3 border-t border-black flex flex-wrap items-center justify-between gap-3">
                    <span className="text-xs sm:text-sm text-black font-semibold uppercase tracking-wider">
                        {new Date(event.date).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric',
                        })}
                    </span>

                    {event.registrationLink && isSafeUrl(event.registrationLink) ? (
                        <a
                            href={event.registrationLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="relative z-10 inline-flex items-center text-xs sm:text-sm font-bold uppercase tracking-wider px-4 py-1.5 bg-black text-white hover:bg-[#DD846E] hover:text-black transition-colors"
                        >
                            Register Now →
                        </a>
                    ) : (
                        <span className="inline-flex items-center text-xs sm:text-sm font-bold uppercase tracking-wider text-black group-hover:text-[#DD846E] transition-colors">
                            View Details →
                        </span>
                    )}
                </div>
            </div>
        </article>
    );
};

const EventsSection = ({ title, events }) => {
    if (events.length === 0) return null;

    return (
        <div className="py-6">
            <div className="w-full flex justify-start items-end mb-6">
                <span className="w-3 h-3 bg-black mb-4 mr-3"></span>
                <h2 className="uppercase text-[28px] md:text-[38px] font-bold font-bebasneue tracking-wide text-black">
                    . {title}
                </h2>
                <span className="ml-3 mb-2 text-xs font-bold uppercase tracking-wider text-black/60">
                    ({events.length})
                </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {events.map((event) => (
                    <EventCard key={event._id} event={event} />
                ))}
            </div>
        </div>
    );
};

export default function Page() {
    const [allEvents, setAllEvents] = useState([]);
    const [selectedYear, setSelectedYear] = useState('all');
    const [sortOrder, setSortOrder] = useState('recent');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchEvents() {
            try {
                let events = await getEvents();
                if (!Array.isArray(events) || events.length === 0) {
                    events = getNormalizedFallbackEvents();
                }

                const mapped = events.map((e) => ({
                    _id: String(e._id || e.id),
                    title: e.name || e.title,
                    description: e.details || e.description,
                    mode: e.mode || 'Offline',
                    date: e.date,
                    image: e.posters?.[0] || e.image || '/ui/placeholder-image.jpeg',
                    registrationLink: e.regLinks?.[0] || e.registrationLink || null,
                    academicYear: e.academicYear || getAcademicYear(e.date),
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

    const availableYears = useMemo(() => {
        const years = Array.from(new Set(allEvents.map((e) => e.academicYear))).filter(Boolean);
        return years.sort((a, b) => {
            const startA = parseInt(a.split('-')[0]) || 0;
            const startB = parseInt(b.split('-')[0]) || 0;
            return startB - startA;
        });
    }, [allEvents]);

    const { upcomingEvents, pastEvents } = useMemo(() => {
        const now = new Date();
        const filtered =
            selectedYear === 'all'
                ? allEvents
                : allEvents.filter((e) => e.academicYear === selectedYear);

        const upcoming = filtered.filter((e) => new Date(e.date) >= now);
        const past = filtered.filter((e) => new Date(e.date) < now);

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
            <div className="min-h-screen bg-white text-black">
                {/* Header Banner */}
                <div className="bg-white border-b-2 border-black">
                    <div className="container mx-auto w-full pt-28 pb-10 px-4 md:px-8">
                        <div className="flex items-end mb-3">
                            <span className="w-3 h-3 bg-black mb-3 mr-3"></span>
                            <h1 className="uppercase text-[40px] md:text-[56px] leading-none font-bold font-bebasneue tracking-wide text-black">
                                Events
                            </h1>
                        </div>
                        <p className="text-black/70 text-sm md:text-base max-w-2xl">
                            Technical workshops, hackathons, academic seminars, and symposiums hosted by the Department of Computer Science &amp; Engineering.
                        </p>
                    </div>
                </div>

                <div className="container mx-auto px-4 md:px-8 py-8">
                    {/* Controls: Academic Year Filter & Sort Toggle */}
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-black mb-8">
                        <div className="flex flex-wrap items-center gap-2">
                            <span className="text-xs uppercase font-bold tracking-wider text-black mr-2">
                                Academic Year:
                            </span>
                            <button
                                onClick={() => setSelectedYear('all')}
                                className={`px-3.5 py-1.5 text-xs sm:text-sm font-bold uppercase tracking-wider transition-colors border border-black ${
                                    selectedYear === 'all'
                                        ? 'bg-black text-white'
                                        : 'bg-white text-black hover:bg-[#DD846E] hover:text-white hover:border-[#DD846E]'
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
                                        className={`px-3.5 py-1.5 text-xs sm:text-sm font-bold uppercase tracking-wider transition-colors border border-black ${
                                            selectedYear === yr
                                                ? 'bg-black text-white'
                                                : 'bg-white text-black hover:bg-[#DD846E] hover:text-white hover:border-[#DD846E]'
                                        }`}
                                    >
                                        {yr} ({count})
                                    </button>
                                );
                            })}
                        </div>

                        <div className="flex items-center gap-2 self-start md:self-auto">
                            <span className="text-xs uppercase font-bold tracking-wider text-black mr-1">
                                Sort:
                            </span>
                            <div className="inline-flex border border-black bg-white">
                                <button
                                    onClick={() => setSortOrder('recent')}
                                    className={`px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider transition-colors ${
                                        sortOrder === 'recent'
                                            ? 'bg-black text-white'
                                            : 'bg-white text-black hover:text-[#DD846E]'
                                    }`}
                                >
                                    Recent First
                                </button>
                                <button
                                    onClick={() => setSortOrder('oldest')}
                                    className={`px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider border-l border-black transition-colors ${
                                        sortOrder === 'oldest'
                                            ? 'bg-black text-white'
                                            : 'bg-white text-black hover:text-[#DD846E]'
                                    }`}
                                >
                                    Oldest First
                                </button>
                            </div>
                        </div>
                    </div>

                    {loading ? (
                        <SkeletonList variant="event" count={4} />
                    ) : totalVisibleEvents === 0 ? (
                        <div className="py-12">
                            <EmptyState
                                icon={<MdEvent size={64} />}
                                title="No events found"
                                description={
                                    selectedYear === 'all'
                                        ? 'No events are currently scheduled.'
                                        : `No events recorded for ${selectedYear}.`
                                }
                            />
                        </div>
                    ) : (
                        <div className="space-y-8">
                            <EventsSection title="Upcoming Events" events={upcomingEvents} />
                            <EventsSection title="Past Events" events={pastEvents} />
                        </div>
                    )}
                </div>
            </div>
        </ColoredSection>
    );
}

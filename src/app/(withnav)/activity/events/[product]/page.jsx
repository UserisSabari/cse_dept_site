'use client';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { getEventById } from '@/actions/event.action';
import { getNormalizedFallbackEvents, getAcademicYear } from '../eventsData';
import ColoredSection from '../../../../../components/ColoredSection';
import { isSafeUrl } from '@/lib/security';

export default function EventDetails() {
    const { product } = useParams();
    const [event, setEvent] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!product) {
            setLoading(false);
            return;
        }
        let mounted = true;
        (async () => {
            try {
                let e = await getEventById(product).catch(() => null);
                if (!e) {
                    const fallback = getNormalizedFallbackEvents().find(
                        (item) =>
                            String(item._id) === String(product) ||
                            String(item._id).endsWith(`-${product}`)
                    );
                    if (fallback) e = fallback;
                }
                if (mounted && e) {
                    const posters = Array.isArray(e.posters) && e.posters.length > 0
                        ? e.posters.filter(Boolean)
                        : ['/ui/placeholder-image.jpeg'];
                    const regLinks = Array.isArray(e.regLinks)
                        ? e.regLinks.filter((u) => u && isSafeUrl(u))
                        : e.regLinks && isSafeUrl(e.regLinks)
                          ? [e.regLinks]
                          : [];

                    setEvent({
                        _id: e._id,
                        title: e.name,
                        description: e.details,
                        mode: e.mode || 'Offline',
                        academicYear: e.academicYear || getAcademicYear(e.date),
                        date: e.date,
                        posters,
                        regLinks,
                    });
                }
            } catch (error) {
                console.error('Error fetching event:', error);
            } finally {
                if (mounted) setLoading(false);
            }
        })();
        return () => {
            mounted = false;
        };
    }, [product]);

    if (loading) {
        return (
            <ColoredSection color="BLACK">
                <div className="container min-h-screen bg-white mx-auto py-20 px-4 flex flex-col items-center justify-center space-y-4">
                    <div className="w-10 h-10 border-4 border-black/20 border-t-black animate-spin" />
                    <p className="text-neutral-700 font-medium text-sm uppercase tracking-wider">
                        Loading event details...
                    </p>
                </div>
            </ColoredSection>
        );
    }

    if (!event) {
        return (
            <ColoredSection color="BLACK">
                <div className="container min-h-screen bg-white mx-auto py-28 px-4 text-center">
                    <h1 className="font-bebasneue text-4xl uppercase tracking-wide text-black mb-2">
                        Event Not Found
                    </h1>
                    <p className="text-neutral-700 mb-6">
                        The event you are looking for does not exist or may have been removed.
                    </p>
                    <Link
                        href="/activity/events"
                        className="inline-block px-5 py-2.5 bg-black text-white text-xs font-bold uppercase tracking-wider hover:bg-[#DD846E] hover:text-black transition-colors"
                    >
                        ← Back to Events
                    </Link>
                </div>
            </ColoredSection>
        );
    }

    return (
        <ColoredSection color="BLACK">
            <div className="min-h-screen bg-white text-black">
                <div className="border-b-2 border-black bg-white">
                    <div className="container max-w-7xl mx-auto px-4 md:px-8 pt-28 pb-10">
                        <Link
                            href="/activity/events"
                            className="inline-block text-xs font-bold uppercase tracking-wider text-black hover:text-[#DD846E] mb-4"
                        >
                            ← Back to Events
                        </Link>
                        <div className="flex flex-wrap items-center gap-2 mb-3">
                            <span className="text-[11px] font-bold uppercase tracking-wider bg-black text-white px-2.5 py-0.5">
                                {event.academicYear}
                            </span>
                            <span className="text-[11px] font-bold uppercase tracking-wider border border-black px-2.5 py-0.5">
                                {event.mode}
                            </span>
                            <span className="text-xs font-bold uppercase tracking-wider text-neutral-700 ml-1">
                                {new Date(event.date).toLocaleDateString('en-US', {
                                    year: 'numeric',
                                    month: 'long',
                                    day: 'numeric',
                                })}
                            </span>
                        </div>
                        <div className="flex items-end">
                            <span className="w-3.5 h-3.5 bg-black mb-3 mr-3 shrink-0" />
                            <h1 className="font-bebasneue text-[36px] md:text-[54px] leading-none uppercase tracking-wide text-black">
                                {event.title}
                            </h1>
                        </div>
                    </div>
                </div>

                <div className="container max-w-7xl mx-auto px-4 md:px-8 py-12">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                        <div className="lg:col-span-5 space-y-4">
                            {event.posters.map((src, idx) => (
                                <div key={idx} className="border border-black bg-white overflow-hidden">
                                    <img
                                        src={src}
                                        alt={`${event.title} poster ${idx + 1}`}
                                        onError={(e) => {
                                            e.currentTarget.onerror = null;
                                            e.currentTarget.src = '/ui/placeholder-image.jpeg';
                                        }}
                                        className="w-full h-auto object-cover"
                                    />
                                </div>
                            ))}
                        </div>

                        <div className="lg:col-span-7 space-y-6">
                            <div className="border border-black bg-[#F6F6F5] p-6 md:p-8">
                                <h2 className="font-bebasneue text-2xl md:text-3xl uppercase tracking-wide mb-3">
                                    . Event Overview
                                </h2>
                                <p className="text-neutral-800 text-sm md:text-base leading-relaxed whitespace-pre-line">
                                    {event.description}
                                </p>
                            </div>

                            {event.regLinks.length > 0 && (
                                <div className="flex flex-wrap gap-3">
                                    {event.regLinks.map((url, idx) => (
                                        <a
                                            key={idx}
                                            href={url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="px-6 py-3 bg-black text-white text-xs sm:text-sm font-bold uppercase tracking-wider hover:bg-[#DD846E] hover:text-black transition-colors"
                                        >
                                            {event.regLinks.length > 1
                                                ? `Register (Link ${idx + 1}) →`
                                                : 'Register Now →'}
                                        </a>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </ColoredSection>
    );
}

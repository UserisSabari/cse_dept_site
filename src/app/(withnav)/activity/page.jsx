'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import ColoredSection from '../../../components/ColoredSection';
import { getEvents } from '@/actions/event.action';
// import { getBlogs } from '@/actions/blog.action';
import { getMagazines } from '@/actions/magazine.action';
import { getStudentGroups } from '@/actions/studentgroup.action';
import { getNormalizedFallbackEvents, getAcademicYear } from './events/eventsData';
// import { data as staticBlogs } from './blog/content';
import { departmentMagazine as staticMagazines } from './magazine/magazine';
import { data as staticGroups } from './student_gp/content';

function SectionHeader({ title }) {
    return (
        <div className="flex items-end border-b-2 border-black pb-3 mb-8">
            <span className="w-3 h-3 bg-black mb-2.5 mr-3 shrink-0" />
            <h2 className="font-bebasneue text-[32px] md:text-[42px] leading-none uppercase tracking-wide text-black">
                . {title}
            </h2>
        </div>
    );
}

function SectionViewAll({ href, label }) {
    return (
        <div className="mt-6 flex justify-end">
            <Link
                href={href}
                className="inline-block px-5 py-2 border border-black bg-white text-black text-xs sm:text-sm font-bold uppercase tracking-wider hover:bg-black hover:text-white transition-colors"
            >
                {label} →
            </Link>
        </div>
    );
}

export default function ActivityHubPage() {
    const [events, setEvents] = useState([]);
    // const [blogs, setBlogs] = useState([]);
    const [magazines, setMagazines] = useState(staticMagazines.slice(0, 2));
    const [groups, setGroups] = useState(staticGroups);

    useEffect(() => {
        let mounted = true;

        async function loadHubData() {
            const [dbEvents, dbMagazines, dbGroups] = await Promise.all([
                getEvents().catch(() => []),
                getMagazines().catch(() => []),
                getStudentGroups().catch(() => []),
            ]);

            if (!mounted) return;

            // Events: latest 3
            const sourceEvents =
                Array.isArray(dbEvents) && dbEvents.length > 0
                    ? dbEvents
                    : getNormalizedFallbackEvents();
            const rawEvents = sourceEvents.map((e) => ({
                id: String(e._id),
                title: e.name,
                date: e.date,
                mode: e.mode || 'Offline',
                academicYear: e.academicYear || getAcademicYear(e.date),
                image: e.posters?.[0] || '/ui/placeholder-image.jpeg',
            }));

            rawEvents.sort((a, b) => (new Date(b.date).getTime() || 0) - (new Date(a.date).getTime() || 0));
            setEvents(rawEvents.slice(0, 3));

            // // Blogs: latest 2 (hidden for now)
            // if (Array.isArray(dbBlogs) && dbBlogs.length > 0) {
            //     setBlogs(
            //         dbBlogs.slice(0, 2).map((b) => ({
            //             id: String(b._id),
            //             title: b.name,
            //             type: b.type || 'Article',
            //             author: b.authorName || 'CSE Dept',
            //             date: b.createdAt ? new Date(b.createdAt).toLocaleDateString() : '',
            //             image: b.authorImage || '/ui/placeholder-image.jpg',
            //         }))
            //     );
            // } else {
            //     setBlogs(
            //         staticBlogs.slice(0, 2).map((b) => ({
            //             id: String(b.id),
            //             title: b.head,
            //             type: b.year || 'Article',
            //             author: b.name || 'CSE Dept',
            //             date: b.date || '',
            //             image: b.img || '/ui/placeholder-image.jpg',
            //         }))
            //     );
            // }

            // Magazines: latest 2
            if (Array.isArray(dbMagazines) && dbMagazines.length > 0) {
                const mappedMags = dbMagazines.map((m) => ({
                    id: m._id,
                    title: m.name,
                    description: m.description,
                    date: m.date
                        ? new Date(m.date).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'short',
                        })
                        : '',
                    image: m.frontPageUrl || "/events/quanta'22.png",
                }));
                setMagazines([...mappedMags, ...staticMagazines].slice(0, 2));
            }

            // Student Groups
            if (Array.isArray(dbGroups) && dbGroups.length > 0) {
                setGroups(
                    dbGroups.map((g) => ({
                        _id: g._id,
                        head: g.name,
                        img: g.logoUrl || '/events/activity2.png',
                    }))
                );
            }
        }

        loadHubData();
        return () => {
            mounted = false;
        };
    }, []);

    const navLinks = [
        { label: 'Events', href: '/activity/events' },
        // { label: 'Blogs', href: '/activity/blog' },
        { label: 'Magazines', href: '/activity/magazine' },
        { label: 'Student Groups', href: '/activity/student_gp' },
    ];

    return (
        <ColoredSection color="BLACK">
            <div className="min-h-screen bg-white text-black">
                {/* Hero Banner */}
                <div className="bg-white border-b-2 border-black">
                    <div className="container mx-auto px-4 md:px-8 pt-28 pb-10">
                        <div className="flex items-end mb-4">
                            <span className="w-3.5 h-3.5 bg-black mb-3 mr-3 shrink-0" />
                            <h1 className="font-bebasneue text-[44px] md:text-[64px] leading-none uppercase tracking-wide text-black">
                                Department Activities
                            </h1>
                        </div>
                        <p className="text-black/70 text-sm md:text-base max-w-2xl mb-6">
                            Explore technical events, student publications, department magazines, and active student communities in Computer Science &amp; Engineering.
                        </p>
                        <div className="flex flex-wrap gap-2">
                            {navLinks.map((item) => (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    className="px-4 py-2 border border-black bg-white text-black text-xs sm:text-sm font-bold uppercase tracking-wider hover:bg-black hover:text-white transition-colors"
                                >
                                    {item.label} →
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="container mx-auto px-4 md:px-8 py-12 space-y-16">
                    {/* 1. Events Preview (3 latest) */}
                    <section>
                        <SectionHeader title="Events" />
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {events.map((event) => (
                                <Link
                                    key={event.id}
                                    href={`/activity/events/${event.id}`}
                                    className="border border-black bg-white p-4 flex flex-col justify-between group hover:border-[#DD846E] transition-colors"
                                >
                                    <div>
                                        <div className="aspect-[4/5] w-full overflow-hidden border border-black/15 bg-[#F6F6F5] mb-4">
                                            <img
                                                src={event.image}
                                                alt={event.title}
                                                onError={(e) => {
                                                    e.currentTarget.onerror = null;
                                                    e.currentTarget.src = '/ui/placeholder-image.jpeg';
                                                }}
                                                className="w-full h-full object-contain grayscale group-hover:grayscale-0 group-hover:scale-105 transition duration-500"
                                            />
                                        </div>
                                        <div className="flex items-center gap-2 mb-2">
                                            <span className="text-[11px] font-bold uppercase tracking-wider bg-black text-white px-2 py-0.5">
                                                {event.academicYear}
                                            </span>
                                            <span className="text-[11px] font-bold uppercase tracking-wider border border-black px-2 py-0.5">
                                                {event.mode}
                                            </span>
                                        </div>
                                        <h3 className="font-bebasneue text-2xl tracking-wide uppercase leading-tight text-black group-hover:text-[#DD846E] transition-colors">
                                            {event.title}
                                        </h3>
                                    </div>
                                    <div className="mt-4 pt-3 border-t border-black flex items-center justify-between text-xs font-bold uppercase tracking-wider">
                                        <span>
                                            {event.date
                                                ? new Date(event.date).toLocaleDateString('en-US', {
                                                    year: 'numeric',
                                                    month: 'short',
                                                    day: 'numeric',
                                                })
                                                : ''}
                                        </span>
                                        <span className="group-hover:text-[#DD846E] transition-colors">
                                            Details →
                                        </span>
                                    </div>
                                </Link>
                            ))}
                        </div>
                        <SectionViewAll href="/activity/events" label="View All Events" />
                    </section>

                    {/* 2. Blogs Preview (hidden for now)
                    <section>
                        <SectionHeader title="Blogs" />
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {blogs.map((blog) => (
                                <Link
                                    key={blog.id}
                                    href={`/activity/blog/${blog.id}`}
                                    className="border border-black bg-white p-5 flex flex-col sm:flex-row gap-5 group hover:border-[#DD846E] transition-colors"
                                >
                                    <div className="aspect-[4/3] sm:w-44 shrink-0 overflow-hidden border border-black/15">
                                        <img
                                            src={blog.image}
                                            alt={blog.title}
                                            onError={(e) => {
                                                e.currentTarget.onerror = null;
                                                e.currentTarget.src = '/ui/placeholder-image.jpg';
                                            }}
                                            className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition duration-300"
                                        />
                                    </div>
                                    <div className="flex flex-col justify-between flex-1">
                                        <div>
                                            <span className="inline-block text-[11px] font-bold uppercase tracking-wider border border-black px-2 py-0.5 mb-2">
                                                {blog.type}
                                            </span>
                                            <h3 className="font-bebasneue text-2xl tracking-wide uppercase leading-tight text-black group-hover:text-[#DD846E] transition-colors">
                                                {blog.title}
                                            </h3>
                                        </div>
                                        <div className="mt-4 pt-3 border-t border-black flex items-center justify-between text-xs font-bold uppercase tracking-wider">
                                            <span>{blog.author}</span>
                                            <span>{blog.date}</span>
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                        <SectionViewAll href="/activity/blog" label="View All Blogs" />
                    </section>
                    */}

                    {/* 3. Magazines & Newsletters Preview (1-2 covers) */}
                    <section>
                        <SectionHeader title="Magazines & Newsletters" />
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {magazines.map((mag, idx) => (
                                <Link
                                    key={mag.id || idx}
                                    href="/activity/magazine"
                                    className="border border-black bg-white p-5 flex flex-col sm:flex-row gap-5 group hover:border-[#DD846E] transition-colors"
                                >
                                    <div className="aspect-[4/5] w-full sm:w-40 shrink-0 overflow-hidden border border-black/15 bg-[#F6F6F5]">
                                        <img
                                            src={mag.image}
                                            alt={mag.title}
                                            className="w-full h-full object-contain grayscale group-hover:grayscale-0 transition duration-300"
                                        />
                                    </div>
                                    <div className="flex flex-col justify-between flex-1">
                                        <div>
                                            <h3 className="font-bebasneue text-2xl md:text-3xl tracking-wide uppercase leading-tight text-black group-hover:text-[#DD846E] transition-colors">
                                                {mag.title}
                                            </h3>
                                            <p className="text-sm text-black/70 mt-2 line-clamp-3">
                                                {mag.description}
                                            </p>
                                        </div>
                                        <div className="mt-4 pt-3 border-t border-black flex items-center justify-between">
                                            <span className="text-xs font-bold uppercase tracking-wider">
                                                {mag.date}
                                            </span>
                                            <span className="px-3 py-1 bg-black text-white text-xs font-bold uppercase tracking-wider group-hover:bg-[#DD846E] transition-colors">
                                                Read →
                                            </span>
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                        <SectionViewAll href="/activity/magazine" label="View All Magazines" />
                    </section>

                    {/* 4. Student Groups Preview (Logos + Names) */}
                    <section>
                        <SectionHeader title="Student Groups" />
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 md:gap-6">
                            {groups.map((group, idx) => (
                                <Link
                                    key={group._id || idx}
                                    href="/activity/student_gp"
                                    className="border border-black bg-white p-5 flex flex-col items-center justify-center text-center gap-3 group hover:border-[#DD846E] transition-colors"
                                >
                                    <div className="w-20 h-20 overflow-hidden flex items-center justify-center">
                                        <img
                                            src={group.img}
                                            alt={group.head}
                                            className="w-full h-full object-contain grayscale group-hover:grayscale-0 transition duration-300"
                                        />
                                    </div>
                                    <span className="font-bebasneue text-xl tracking-wide uppercase text-black group-hover:text-[#DD846E] transition-colors">
                                        {group.head}
                                    </span>
                                </Link>
                            ))}
                        </div>
                        <SectionViewAll href="/activity/student_gp" label="View All Student Groups" />
                    </section>
                </div>
            </div>
        </ColoredSection>
    );
}

import { getEvents } from '@/actions/event.action';
import { getNormalizedFallbackEvents } from '@/app/(withnav)/activity/events/eventsData';

export default async function sitemap() {
    const baseUrl = (
        process.env.NEXT_PUBLIC_APP_URL || 'https://cse.gecskp.ac.in'
    ).replace(/\/$/, '');

    const staticRoutes = [
        '/',
        '/aboutus',
        '/academics',
        '/people',
        '/placements',
        '/activity',
        '/activity/events',
        '/activity/magazine',
        '/activity/student_gp',
        '/achievement',
        '/achievement/achievers',
        '/gallery',
        '/developers',
    ];

    const entries = staticRoutes.map((route) => ({
        url: `${baseUrl}${route}`,
        changeFrequency: route === '/' ? 'weekly' : 'monthly',
        priority: route === '/' ? 1.0 : 0.8,
    }));

    try {
        const dbEvents = await getEvents().catch(() => []);
        const events =
            Array.isArray(dbEvents) && dbEvents.length > 0
                ? dbEvents
                : getNormalizedFallbackEvents();
        for (const ev of events) {
            if (!ev?._id) continue;
            entries.push({
                url: `${baseUrl}/activity/events/${ev._id}`,
                changeFrequency: 'monthly',
                priority: 0.6,
            });
        }
    } catch {
        // Ignore dynamic sitemap fetch failures during offline builds
    }

    return entries;
}

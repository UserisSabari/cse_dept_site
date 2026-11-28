import { notFound } from 'next/navigation';
import { getEventById } from '@/actions/event.action';
import { getNormalizedFallbackEvents, getAcademicYear } from '../eventsData';
import ColoredSection from '../../../../../components/ColoredSection';
import EventDetailsClient from './EventDetailsClient';
import { isSafeUrl } from '@/lib/security';

async function resolveEvent(product) {
    if (!product) return null;
    let raw = await getEventById(product).catch(() => null);
    if (!raw) {
        raw =
            getNormalizedFallbackEvents().find(
                (item) =>
                    String(item._id) === String(product) ||
                    String(item._id).endsWith(`-${product}`)
            ) || null;
    }
    if (!raw) return null;

    const posters =
        Array.isArray(raw.posters) && raw.posters.length > 0
            ? raw.posters.filter(Boolean)
            : ['/ui/placeholder-image.jpeg'];
    const regLinks = Array.isArray(raw.regLinks)
        ? raw.regLinks.filter((u) => u && isSafeUrl(u))
        : raw.regLinks && isSafeUrl(raw.regLinks)
          ? [raw.regLinks]
          : [];

    return {
        _id: String(raw._id),
        title: raw.name,
        description: raw.details || '',
        mode: raw.mode || 'Offline',
        academicYear: raw.academicYear || getAcademicYear(raw.date),
        date: raw.date,
        posters,
        regLinks,
    };
}

export async function generateMetadata({ params }) {
    const { product } = await params;
    const event = await resolveEvent(product);
    if (!event) {
        return { title: 'Event Not Found' };
    }
    return {
        title: event.title,
        description:
            event.description.slice(0, 155) ||
            `${event.title} — CSE Department Event at GEC Palakkad.`,
    };
}

export default async function EventDetailsPage({ params }) {
    const { product } = await params;
    const event = await resolveEvent(product);

    if (!event) {
        notFound();
    }

    return (
        <ColoredSection color="BLACK">
            <EventDetailsClient event={event} />
        </ColoredSection>
    );
}

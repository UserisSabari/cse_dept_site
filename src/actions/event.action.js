'use server';

import mongoose from 'mongoose';
import dbConnect from '@/lib/db';
import Event from '@/lib/models/Event';
import { isAuthenticated } from '@/lib/auth';
import { eventSchema } from '@/lib/validations';

function sanitizeEventPayload(validated) {
    const rawLinks = Array.isArray(validated.regLinks)
        ? validated.regLinks
        : validated.regLinks
          ? [validated.regLinks]
          : [];
    return {
        ...validated,
        regLinks: rawLinks.map((link) => String(link || '').trim()).filter(Boolean),
    };
}

export async function createEvent(data) {
    try {
        if (!(await isAuthenticated())) {
            throw new Error('Unauthorized');
        }
        const validated = sanitizeEventPayload(eventSchema.parse(data));
        await dbConnect();
        const newEvent = new Event(validated);
        await newEvent.save();
        return {
            message: 'Event created successfully',
        };
    } catch (error) {
        console.error('Failed to create event:', error);
        throw new Error(error.message || 'Failed to create event');
    }
}

export async function getEvents() {
    try {
        const conn = await dbConnect();
        if (!conn) return [];
        const events = await Event.find({}).lean();
        return JSON.parse(JSON.stringify(events));
    } catch (error) {
        console.error('Failed to fetch events:', error.message || error);
        return [];
    }
}

export async function getEventById(id) {
    try {
        if (!id || !mongoose.Types.ObjectId.isValid(id)) return null;
        const conn = await dbConnect();
        if (!conn) return null;
        const event = await Event.findById(id).lean();
        if (!event) return null;
        return JSON.parse(JSON.stringify(event));
    } catch (error) {
        console.error('Failed to fetch event:', error.message || error);
        return null;
    }
}

export async function updateEvent(eventId, data) {
    try {
        if (!(await isAuthenticated())) {
            throw new Error('Unauthorized');
        }
        if (!mongoose.Types.ObjectId.isValid(eventId)) {
            throw new Error('Invalid event ID');
        }
        const validated = sanitizeEventPayload(eventSchema.parse(data));
        await dbConnect();
        const updatedEvent = await Event.findByIdAndUpdate(eventId, validated, {
            new: true,
        });
        if (!updatedEvent) {
            throw new Error('Event not found');
        }
        return { message: 'Event updated successfully' };
    } catch (error) {
        console.error('Failed to update event:', error);
        throw new Error(error.message || 'Failed to update event');
    }
}

export async function deleteEvent(eventId) {
    try {
        if (!(await isAuthenticated())) {
            throw new Error('Unauthorized');
        }
        if (!mongoose.Types.ObjectId.isValid(eventId)) {
            throw new Error('Invalid event ID');
        }
        await dbConnect();
        const deletedEvent = await Event.findByIdAndDelete(eventId);
        if (!deletedEvent) {
            throw new Error('Event not found');
        }
        return { message: 'Event deleted successfully' };
    } catch (error) {
        console.error('Failed to delete event:', error);
        throw new Error(error.message || 'Failed to delete event');
    }
}

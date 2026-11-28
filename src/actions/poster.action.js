'use server';

import mongoose from 'mongoose';
import dbConnect from '../lib/db';
import Poster from '../lib/models/Poster';
import { isAuthenticated } from '../lib/auth';
import { posterSchema } from '../lib/validations';

export async function getPosters() {
    try {
        const conn = await dbConnect();
        if (!conn) return [];
        const posters = await Poster.find({}).lean();
        return JSON.parse(JSON.stringify(posters));
    } catch (error) {
        console.error('Failed to fetch posters:', error);
        return [];
    }
}

export async function createPoster(data) {
    try {
        if (!(await isAuthenticated())) {
            throw new Error('Unauthorized');
        }
        const validated = posterSchema.parse(data);
        await dbConnect();
        const newPoster = new Poster(validated);
        await newPoster.save();
        return {
            message: 'Poster created successfully',
        };
    } catch (error) {
        console.error('Failed to create poster:', error);
        throw new Error(error.message || 'Failed to create poster');
    }
}

export async function updatePoster(posterId, data) {
    try {
        if (!(await isAuthenticated())) {
            throw new Error('Unauthorized');
        }
        if (!mongoose.Types.ObjectId.isValid(posterId)) {
            throw new Error('Invalid poster ID');
        }
        const validated = posterSchema.parse(data);
        await dbConnect();
        const updatedPoster = await Poster.findByIdAndUpdate(
            posterId,
            validated,
            { new: true }
        );
        if (!updatedPoster) {
            throw new Error('Poster not found');
        }
        return { message: 'Poster updated successfully' };
    } catch (error) {
        console.error('Failed to update poster:', error);
        throw new Error(error.message || 'Failed to update poster');
    }
}

export async function deletePoster(posterId) {
    try {
        if (!(await isAuthenticated())) {
            throw new Error('Unauthorized');
        }
        if (!mongoose.Types.ObjectId.isValid(posterId)) {
            throw new Error('Invalid poster ID');
        }
        await dbConnect();
        const deletedPoster = await Poster.findByIdAndDelete(posterId);
        if (!deletedPoster) {
            throw new Error('Poster not found');
        }
        return { message: 'Poster deleted successfully' };
    } catch (error) {
        console.error('Failed to delete poster:', error);
        throw new Error(error.message || 'Failed to delete poster');
    }
}

'use server';

import mongoose from 'mongoose';
import { revalidatePath } from 'next/cache';
import dbConnect from '../lib/db';
import Gallery from '../lib/models/Gallery';
import { isAuthenticated } from '../lib/auth';
import { gallerySchema } from '../lib/validations';

export async function getGalleries() {
    try {
        const conn = await dbConnect();
        if (!conn) return [];
        const galleries = await Gallery.find({}).lean();
        return JSON.parse(JSON.stringify(galleries));
    } catch (error) {
        console.error('Failed to fetch galleries:', error.message || error);
        return [];
    }
}

export async function createGallery(data) {
    try {
        if (!(await isAuthenticated())) {
            throw new Error('Unauthorized');
        }
        const validated = gallerySchema.parse(data);
        await dbConnect();
        const newGallery = new Gallery(validated);
        await newGallery.save();
        revalidatePath('/gallery');
        return {
            message: 'Created successfully',
        };
    } catch (error) {
        console.error('Failed to create gallery:', error);
        throw new Error(error.message || 'Failed to create gallery');
    }
}

export async function updateGallery(galleryId, data) {
    try {
        if (!(await isAuthenticated())) {
            throw new Error('Unauthorized');
        }
        if (!mongoose.Types.ObjectId.isValid(galleryId)) {
            throw new Error('Invalid gallery ID');
        }
        const validated = gallerySchema.parse(data);
        await dbConnect();
        const updatedGallery = await Gallery.findByIdAndUpdate(
            galleryId,
            validated,
            { new: true }
        );
        if (!updatedGallery) {
            throw new Error('Gallery not found');
        }
        revalidatePath('/gallery');
        return { message: 'Gallery updated successfully' };
    } catch (error) {
        console.error('Failed to update gallery:', error);
        throw new Error(error.message || 'Failed to update gallery');
    }
}

export async function deleteGallery(galleryId) {
    try {
        if (!(await isAuthenticated())) {
            throw new Error('Unauthorized');
        }
        if (!mongoose.Types.ObjectId.isValid(galleryId)) {
            throw new Error('Invalid gallery ID');
        }
        await dbConnect();
        const deletedGallery = await Gallery.findByIdAndDelete(galleryId);
        if (!deletedGallery) {
            throw new Error('Gallery not found');
        }
        revalidatePath('/gallery');
        return { message: 'Gallery deleted successfully' };
    } catch (error) {
        console.error('Failed to delete gallery:', error);
        throw new Error(error.message || 'Failed to delete gallery');
    }
}

'use server';

import mongoose from 'mongoose';
import { revalidatePath } from 'next/cache';
import dbConnect from '@/lib/db';
import SuccessStory from '@/lib/models/SuccessStory';
import { isAuthenticated } from '@/lib/auth';
import { successStorySchema } from '@/lib/validations';

export async function createSuccessStory(data) {
    try {
        if (!(await isAuthenticated())) {
            throw new Error('Unauthorized');
        }
        const validated = successStorySchema.parse(data);
        await dbConnect();
        const newSuccessStory = new SuccessStory(validated);
        await newSuccessStory.save();
        revalidatePath('/achievement');
        return JSON.parse(JSON.stringify(newSuccessStory));
    } catch (error) {
        console.error('Failed to create success story:', error);
        throw new Error(error.message || 'Failed to create success story');
    }
}

export async function getSuccessStories() {
    try {
        const conn = await dbConnect();
        if (!conn) return [];
        const successStories = await SuccessStory.find({}).sort({ year: -1 }).lean();
        return JSON.parse(JSON.stringify(successStories));
    } catch (error) {
        console.error('Failed to fetch success stories:', error.message || error);
        return [];
    }
}

export async function updateSuccessStory(successStoryId, data) {
    try {
        if (!(await isAuthenticated())) {
            throw new Error('Unauthorized');
        }
        if (!mongoose.Types.ObjectId.isValid(successStoryId)) {
            throw new Error('Invalid success story ID');
        }
        const validated = successStorySchema.parse(data);
        await dbConnect();
        const updated = await SuccessStory.findByIdAndUpdate(
            successStoryId,
            validated,
            { new: true }
        );
        if (!updated) {
            throw new Error('Success story not found');
        }
        revalidatePath('/achievement');
        return { message: 'Success story updated successfully' };
    } catch (error) {
        console.error('Failed to update success story:', error);
        throw new Error(error.message || 'Failed to update success story');
    }
}

export async function deleteSuccessStory(successStoryId) {
    try {
        if (!(await isAuthenticated())) {
            throw new Error('Unauthorized');
        }
        if (!mongoose.Types.ObjectId.isValid(successStoryId)) {
            throw new Error('Invalid success story ID');
        }
        await dbConnect();
        const deletedSuccessStory =
            await SuccessStory.findByIdAndDelete(successStoryId);
        if (!deletedSuccessStory) {
            throw new Error('Success story not found');
        }
        revalidatePath('/achievement');
        return { message: 'Success story deleted successfully' };
    } catch (error) {
        console.error('Failed to delete success story:', error);
        throw new Error(error.message || 'Failed to delete success story');
    }
}

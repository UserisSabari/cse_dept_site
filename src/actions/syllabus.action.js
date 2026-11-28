'use server';

import mongoose from 'mongoose';
import { revalidatePath } from 'next/cache';
import dbConnect from '../lib/db';
import Syllabus from '../lib/models/Syllabus';
import { isAuthenticated } from '../lib/auth';
import { syllabusSchema } from '../lib/validations';

export async function getSyllabi() {
    try {
        const conn = await dbConnect();
        if (!conn) return [];
        const syllabi = await Syllabus.find({}).populate('course').lean();
        return JSON.parse(JSON.stringify(syllabi));
    } catch (error) {
        console.error('Failed to fetch syllabi:', error.message || error);
        return [];
    }
}

export async function createSyllabus(data) {
    try {
        if (!(await isAuthenticated())) {
            throw new Error('Unauthorized');
        }
        const validated = syllabusSchema.parse(data);
        if (!mongoose.Types.ObjectId.isValid(validated.course)) {
            throw new Error('Please select a valid course');
        }
        await dbConnect();

        const newSyllabus = new Syllabus(validated);
        await newSyllabus.save();
        revalidatePath('/academics');
        return {
            message: 'Syllabus created successfully',
        };
    } catch (error) {
        console.error('Failed to create syllabus:', error);
        throw new Error(error.message || 'Failed to create syllabus');
    }
}

export async function updateSyllabus(id, data) {
    try {
        if (!(await isAuthenticated())) {
            throw new Error('Unauthorized');
        }
        if (!mongoose.Types.ObjectId.isValid(id)) {
            throw new Error('Invalid syllabus ID');
        }
        const validated = syllabusSchema.parse(data);
        if (!mongoose.Types.ObjectId.isValid(validated.course)) {
            throw new Error('Please select a valid course');
        }
        await dbConnect();
        const updatedSyllabus = await Syllabus.findByIdAndUpdate(id, validated, {
            new: true,
        });
        if (!updatedSyllabus) {
            throw new Error('Syllabus not found');
        }
        revalidatePath('/academics');
        return { message: 'Syllabus updated successfully' };
    } catch (error) {
        console.error('Failed to update syllabus:', error);
        throw new Error(error.message || 'Failed to update syllabus');
    }
}

export async function deleteSyllabus(id) {
    try {
        if (!(await isAuthenticated())) {
            throw new Error('Unauthorized');
        }
        if (!mongoose.Types.ObjectId.isValid(id)) {
            throw new Error('Invalid syllabus ID');
        }
        await dbConnect();
        const deletedSyllabus = await Syllabus.findByIdAndDelete(id);
        if (!deletedSyllabus) {
            throw new Error('Syllabus not found');
        }
        revalidatePath('/academics');
        return { message: 'Syllabus deleted successfully' };
    } catch (error) {
        console.error('Failed to delete syllabus:', error);
        throw new Error(error.message || 'Failed to delete syllabus');
    }
}

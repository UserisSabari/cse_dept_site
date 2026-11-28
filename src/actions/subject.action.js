'use server';

import mongoose from 'mongoose';
import { revalidatePath } from 'next/cache';
import dbConnect from '@/lib/db';
import Subject from '@/lib/models/Subject';
import Course from '@/lib/models/Course';
import { isAuthenticated } from '@/lib/auth';
import { subjectSchema } from '@/lib/validations';

export async function createSubject(data) {
    try {
        if (!(await isAuthenticated())) {
            throw new Error('Unauthorized');
        }
        const validated = subjectSchema.parse(data);
        if (!mongoose.Types.ObjectId.isValid(validated.courseId)) {
            throw new Error('Please select a valid course');
        }
        await dbConnect();

        const course = await Course.findById(validated.courseId);
        if (!course) {
            throw new Error('Course not found');
        }

        const newSubject = new Subject(validated);
        await newSubject.save();
        revalidatePath('/academics');
        return {
            message: 'Subject created successfully',
        };
    } catch (error) {
        console.error('Failed to create subject:', error);
        throw new Error(error.message || 'Failed to create subject');
    }
}

export async function getSubjects() {
    try {
        const conn = await dbConnect();
        if (!conn) return [];
        const subjects = await Subject.find({}).populate('courseId').lean();
        return JSON.parse(JSON.stringify(subjects));
    } catch (error) {
        console.error('Failed to fetch subjects:', error.message || error);
        return [];
    }
}

export async function updateSubject(subjectId, data) {
    try {
        if (!(await isAuthenticated())) {
            throw new Error('Unauthorized');
        }
        if (!mongoose.Types.ObjectId.isValid(subjectId)) {
            throw new Error('Invalid subject ID');
        }
        const validated = subjectSchema.parse(data);
        if (!mongoose.Types.ObjectId.isValid(validated.courseId)) {
            throw new Error('Please select a valid course');
        }
        await dbConnect();

        const course = await Course.findById(validated.courseId);
        if (!course) {
            throw new Error('Course not found');
        }

        const updatedSubject = await Subject.findByIdAndUpdate(
            subjectId,
            validated,
            { new: true }
        );
        if (!updatedSubject) {
            throw new Error('Subject not found');
        }
        revalidatePath('/academics');
        return { message: 'Subject updated successfully' };
    } catch (error) {
        console.error('Failed to update subject:', error);
        throw new Error(error.message || 'Failed to update subject');
    }
}

export async function deleteSubject(subjectId) {
    try {
        if (!(await isAuthenticated())) {
            throw new Error('Unauthorized');
        }
        if (!mongoose.Types.ObjectId.isValid(subjectId)) {
            throw new Error('Invalid subject ID');
        }
        await dbConnect();
        const deletedSubject = await Subject.findByIdAndDelete(subjectId);
        if (!deletedSubject) {
            throw new Error('Subject not found');
        }
        revalidatePath('/academics');
        return { message: 'Subject deleted successfully' };
    } catch (error) {
        console.error('Failed to delete subject:', error);
        throw new Error(error.message || 'Failed to delete subject');
    }
}

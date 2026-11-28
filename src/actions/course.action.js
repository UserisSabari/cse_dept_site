'use server';

import mongoose from 'mongoose';
import { revalidatePath } from 'next/cache';
import dbConnect from '@/lib/db';
import Course from '@/lib/models/Course';
import { isAuthenticated } from '@/lib/auth';
import { courseSchema } from '@/lib/validations';

export async function createCourse(data) {
    try {
        if (!(await isAuthenticated())) {
            throw new Error('Unauthorized');
        }
        const validated = courseSchema.parse(data);
        await dbConnect();
        const newCourse = new Course(validated);
        await newCourse.save();
        revalidatePath('/academics');
        return {
            message: 'Course created successfully',
        };
    } catch (error) {
        console.error('Failed to create course:', error);
        throw new Error(error.message || 'Failed to create course');
    }
}

export async function getCourses() {
    try {
        const conn = await dbConnect();
        if (!conn) return [];
        const courses = await Course.find({}).lean();
        return JSON.parse(JSON.stringify(courses));
    } catch (error) {
        console.error('Failed to fetch courses:', error.message || error);
        return [];
    }
}

export async function updateCourse(courseId, data) {
    try {
        if (!(await isAuthenticated())) {
            throw new Error('Unauthorized');
        }
        if (!mongoose.Types.ObjectId.isValid(courseId)) {
            throw new Error('Invalid course ID');
        }
        const validated = courseSchema.parse(data);
        await dbConnect();
        const updatedCourse = await Course.findByIdAndUpdate(
            courseId,
            validated,
            { new: true }
        );
        if (!updatedCourse) {
            throw new Error('Course not found');
        }
        revalidatePath('/academics');
        return { message: 'Course updated successfully' };
    } catch (error) {
        console.error('Failed to update course:', error);
        throw new Error(error.message || 'Failed to update course');
    }
}

export async function deleteCourse(courseId) {
    try {
        if (!(await isAuthenticated())) {
            throw new Error('Unauthorized');
        }
        if (!mongoose.Types.ObjectId.isValid(courseId)) {
            throw new Error('Invalid course ID');
        }
        await dbConnect();
        const deletedCourse = await Course.findByIdAndDelete(courseId);
        if (!deletedCourse) {
            throw new Error('Course not found');
        }
        revalidatePath('/academics');
        return { message: 'Course deleted successfully' };
    } catch (error) {
        console.error('Failed to delete course:', error);
        throw new Error(error.message || 'Failed to delete course');
    }
}

'use server';

import mongoose from 'mongoose';
import { revalidatePath } from 'next/cache';
import Topper from '@/lib/models/Topper';
import dbConnect from '../lib/db';
import { isAuthenticated } from '@/lib/auth';
import { topperSchema } from '@/lib/validations';
import studentsByCategory from '@/constants/contents';

// Convert flat static data to the same [{category, name, batch, cgpa, sem, imageUrl}] shape
const STATIC_TOPPERS = Object.entries(studentsByCategory).flatMap(
    ([category, students]) =>
        students.map((s) => ({
            _id: null,
            category,
            name: s.name,
            batch: s.batch || '',
            course: '',
            year: '',
            sem: s.desc || '',
            cgpa: s.cgpa || 0,
            sgpa: 0,
            imageUrl: s.image || '',
        }))
);

export const createTopper = async (data) => {
    try {
        if (!(await isAuthenticated())) {
            throw new Error('Unauthorized');
        }
        const validated = topperSchema.parse(data);
        await dbConnect();
        const topper = new Topper(validated);
        await topper.save();
        revalidatePath('/achievement');
        return {
            message: 'Created successfully',
        };
    } catch (error) {
        throw error;
    }
};

export const updateTopper = async (id, data) => {
    try {
        if (!(await isAuthenticated())) {
            throw new Error('Unauthorized');
        }
        if (!mongoose.Types.ObjectId.isValid(id)) {
            throw new Error('Invalid topper ID');
        }
        const validated = topperSchema.parse(data);
        await dbConnect();
        const updatedTopper = await Topper.findByIdAndUpdate(id, validated, {
            new: true,
        });
        if (!updatedTopper) {
            throw new Error('Topper not found');
        }
        revalidatePath('/achievement');
        return {
            message: 'Updated successfully',
        };
    } catch (error) {
        throw error;
    }
};

export const deleteTopper = async (id) => {
    try {
        if (!(await isAuthenticated())) {
            throw new Error('Unauthorized');
        }
        if (!mongoose.Types.ObjectId.isValid(id)) {
            throw new Error('Invalid topper ID');
        }
        await dbConnect();
        const deleted = await Topper.findByIdAndDelete(id);
        if (!deleted) {
            throw new Error('Topper not found');
        }
        revalidatePath('/achievement');
        return true;
    } catch (error) {
        throw error;
    }
};

export const getTopperList = async ({ includeFallback = true } = {}) => {
    try {
        const conn = await dbConnect();
        if (!conn) {
            return includeFallback ? STATIC_TOPPERS : [];
        }
        const toppers = await Topper.find().lean().exec();
        const list = JSON.parse(JSON.stringify(toppers));
        if (list.length > 0) return list;
        return includeFallback ? STATIC_TOPPERS : [];
    } catch (error) {
        console.error('Failed to fetch toppers, using fallback:', error.message || error);
        return includeFallback ? STATIC_TOPPERS : [];
    }
};

'use server';

import mongoose from 'mongoose';
import dbConnect from '@/lib/db';
import StudentGroup from '@/lib/models/StudentGroup';
import { isAuthenticated } from '@/lib/auth';
import { studentGroupSchema } from '@/lib/validations';

export async function createStudentGroup(data) {
    try {
        if (!(await isAuthenticated())) {
            throw new Error('Unauthorized');
        }
        const validated = studentGroupSchema.parse(data);
        await dbConnect();
        const newStudentGroup = new StudentGroup(validated);
        await newStudentGroup.save();
        return {
            data: 'Successfully Created',
        };
    } catch (error) {
        console.error('Failed to create student group:', error);
        throw new Error(error.message || 'Failed to create student group');
    }
}

export async function getStudentGroups() {
    try {
        const conn = await dbConnect();
        if (!conn) return [];
        const studentGroups = await StudentGroup.find({}).lean();
        return JSON.parse(JSON.stringify(studentGroups));
    } catch (error) {
        console.error('Failed to fetch student groups:', error.message || error);
        return [];
    }
}

export async function updateStudentGroup(studentGroupId, data) {
    try {
        if (!(await isAuthenticated())) {
            throw new Error('Unauthorized');
        }
        if (!mongoose.Types.ObjectId.isValid(studentGroupId)) {
            throw new Error('Invalid student group ID');
        }
        const validated = studentGroupSchema.parse(data);
        await dbConnect();
        const updatedStudentGroup = await StudentGroup.findByIdAndUpdate(
            studentGroupId,
            validated,
            { new: true }
        );
        if (!updatedStudentGroup) {
            throw new Error('Student group not found');
        }
        return { message: 'Student group updated successfully' };
    } catch (error) {
        console.error('Failed to update student group:', error);
        throw new Error(error.message || 'Failed to update student group');
    }
}

export async function deleteStudentGroup(studentGroupId) {
    try {
        if (!(await isAuthenticated())) {
            throw new Error('Unauthorized');
        }
        if (!mongoose.Types.ObjectId.isValid(studentGroupId)) {
            throw new Error('Invalid student group ID');
        }
        await dbConnect();
        const deletedStudentGroup =
            await StudentGroup.findByIdAndDelete(studentGroupId);
        if (!deletedStudentGroup) {
            throw new Error('Student group not found');
        }
        return { message: 'Student group deleted successfully' };
    } catch (error) {
        console.error('Failed to delete student group:', error);
        throw new Error(error.message || 'Failed to delete student group');
    }
}

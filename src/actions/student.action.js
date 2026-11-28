'use server';

import mongoose from 'mongoose';
import dbConnect from '@/lib/db';
import Student from '@/lib/models/Student';
import { isAuthenticated } from '@/lib/auth';
import { studentSchema } from '@/lib/validations';

export async function createStudent(data) {
    try {
        if (!(await isAuthenticated())) {
            throw new Error('Unauthorized');
        }
        const validated = studentSchema.parse(data);
        if (!mongoose.Types.ObjectId.isValid(validated.course)) {
            throw new Error('Invalid course ID');
        }
        await dbConnect();
        const newStudent = new Student(validated);
        await newStudent.save();
        return {
            message: 'Created successfully',
        };
    } catch (error) {
        console.error('Failed to create student:', error);
        throw new Error(error.message || 'Failed to create student');
    }
}

export async function getStudents() {
    try {
        const conn = await dbConnect();
        if (!conn) return [];
        const students = await Student.find({}).populate('course').lean();
        return JSON.parse(JSON.stringify(students));
    } catch (error) {
        console.error('Failed to fetch students:', error);
        return [];
    }
}

export async function updateStudent(studentId, data) {
    try {
        if (!(await isAuthenticated())) {
            throw new Error('Unauthorized');
        }
        if (!mongoose.Types.ObjectId.isValid(studentId)) {
            throw new Error('Invalid student ID');
        }
        const validated = studentSchema.parse(data);
        if (!mongoose.Types.ObjectId.isValid(validated.course)) {
            throw new Error('Invalid course ID');
        }
        await dbConnect();
        const updatedStudent = await Student.findByIdAndUpdate(
            studentId,
            validated,
            { new: true }
        );
        if (!updatedStudent) {
            throw new Error('Student not found');
        }
        return { message: 'Student updated successfully' };
    } catch (error) {
        console.error('Failed to update student:', error);
        throw new Error(error.message || 'Failed to update student');
    }
}

export async function deleteStudent(studentId) {
    try {
        if (!(await isAuthenticated())) {
            throw new Error('Unauthorized');
        }
        if (!mongoose.Types.ObjectId.isValid(studentId)) {
            throw new Error('Invalid student ID');
        }
        await dbConnect();
        const deletedStudent = await Student.findByIdAndDelete(studentId);
        if (!deletedStudent) {
            throw new Error('Student not found');
        }
        return { message: 'Student deleted successfully' };
    } catch (error) {
        console.error('Failed to delete student:', error);
        throw new Error('Failed to delete student');
    }
}

'use server';

import mongoose from 'mongoose';
import dbConnect from '@/lib/db';
import AdvisoryBoard from '@/lib/models/AdvisoryBoard';
import { isAuthenticated } from '@/lib/auth';
import { advisoryBoardSchema } from '@/lib/validations';

export async function createAdvisoryBoardMember(data) {
    try {
        if (!(await isAuthenticated())) {
            throw new Error('Unauthorized');
        }
        const validated = advisoryBoardSchema.parse(data);
        await dbConnect();
        const newMember = new AdvisoryBoard(validated);
        await newMember.save();
        return {
            message: 'Advisory board member created successfully',
        };
    } catch (error) {
        console.error('Failed to create advisory board member:', error);
        throw new Error(error.message || 'Failed to create advisory board member');
    }
}

export async function getAdvisoryBoardMembers() {
    try {
        const conn = await dbConnect();
        if (!conn) return [];
        const members = await AdvisoryBoard.find({}).lean();
        return JSON.parse(JSON.stringify(members || []));
    } catch (error) {
        console.error('Failed to fetch advisory board members, using fallback:', error);
        return [];
    }
}

export async function updateAdvisoryBoardMember(memberId, data) {
    try {
        if (!(await isAuthenticated())) {
            throw new Error('Unauthorized');
        }
        if (!mongoose.Types.ObjectId.isValid(memberId)) {
            throw new Error('Invalid advisory board member ID');
        }
        const validated = advisoryBoardSchema.parse(data);
        await dbConnect();
        const updatedMember = await AdvisoryBoard.findByIdAndUpdate(
            memberId,
            validated,
            { new: true }
        );
        if (!updatedMember) {
            throw new Error('Advisory board member not found');
        }
        return { message: 'Advisory board member updated successfully' };
    } catch (error) {
        console.error('Failed to update advisory board member:', error);
        throw new Error(
            error.message || 'Failed to update advisory board member'
        );
    }
}

export async function deleteAdvisoryBoardMember(memberId) {
    try {
        if (!(await isAuthenticated())) {
            throw new Error('Unauthorized');
        }
        if (!mongoose.Types.ObjectId.isValid(memberId)) {
            throw new Error('Invalid advisory board member ID');
        }
        await dbConnect();
        const deletedMember = await AdvisoryBoard.findByIdAndDelete(memberId);
        if (!deletedMember) {
            throw new Error('Advisory board member not found');
        }
        return { message: 'Advisory board member deleted successfully' };
    } catch (error) {
        console.error('Failed to delete advisory board member:', error);
        throw new Error(error.message || 'Failed to delete advisory board member');
    }
}

'use server';

import mongoose from 'mongoose';
import { revalidatePath } from 'next/cache';
import dbConnect from '@/lib/db';
import AssociationMember from '@/lib/models/AssociationMember';
import { isAuthenticated } from '@/lib/auth';
import { associationMemberSchema } from '@/lib/validations';
import { ALL_ASSOCIATION_MEMBERS } from '@/data/association';

export async function createAssociationMember(data) {
    try {
        if (!(await isAuthenticated())) {
            throw new Error('Unauthorized');
        }
        const validated = associationMemberSchema.parse(data);
        await dbConnect();
        const newMember = new AssociationMember(validated);
        await newMember.save();
        revalidatePath('/people');
        return {
            message: 'Association member created successfully',
        };
    } catch (error) {
        console.error('Failed to create association member:', error);
        throw new Error(error.message || 'Failed to create association member');
    }
}

export async function getAssociationMembers({ includeFallback = true } = {}) {
    try {
        const conn = await dbConnect();
        if (conn) {
            const members = await AssociationMember.find({}).lean();
            if (members && members.length > 0) {
                return JSON.parse(JSON.stringify(members));
            }
        }
        return includeFallback ? ALL_ASSOCIATION_MEMBERS : [];
    } catch (error) {
        console.error(
            'Failed to fetch association members from db, using fallback:',
            error
        );
        return includeFallback ? ALL_ASSOCIATION_MEMBERS : [];
    }
}

export async function updateAssociationMember(memberId, data) {
    try {
        if (!(await isAuthenticated())) {
            throw new Error('Unauthorized');
        }
        if (!mongoose.Types.ObjectId.isValid(memberId)) {
            throw new Error('Invalid association member ID');
        }
        const validated = associationMemberSchema.parse(data);
        await dbConnect();
        const updatedMember = await AssociationMember.findByIdAndUpdate(
            memberId,
            validated,
            { new: true }
        );
        if (!updatedMember) {
            throw new Error('Association member not found');
        }
        revalidatePath('/people');
        return { message: 'Association member updated successfully' };
    } catch (error) {
        console.error('Failed to update association member:', error);
        throw new Error(error.message || 'Failed to update association member');
    }
}

export async function deleteAssociationMember(memberId) {
    try {
        if (!(await isAuthenticated())) {
            throw new Error('Unauthorized');
        }
        if (!mongoose.Types.ObjectId.isValid(memberId)) {
            throw new Error('Invalid association member ID');
        }
        await dbConnect();
        const deletedMember =
            await AssociationMember.findByIdAndDelete(memberId);
        if (!deletedMember) {
            throw new Error('Association member not found');
        }
        revalidatePath('/people');
        return { message: 'Association member deleted successfully' };
    } catch (error) {
        console.error('Failed to delete association member:', error);
        throw new Error(error.message || 'Failed to delete association member');
    }
}

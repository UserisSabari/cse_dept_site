'use server';

import mongoose from 'mongoose';
import { revalidatePath } from 'next/cache';
import dbConnect from '@/lib/db';
import PlacementStat from '@/lib/models/PlacementStat';
import { isAuthenticated } from '@/lib/auth';
import { placementStatSchema } from '@/lib/validations';

export async function getPlacementStats() {
    try {
        const conn = await dbConnect();
        if (!conn) return [];
        const stats = await PlacementStat.find({})
            .sort({ batch: -1, offersCount: -1 })
            .lean();
        return JSON.parse(JSON.stringify(stats));
    } catch (error) {
        console.error('Failed to fetch placement stats:', error.message || error);
        return [];
    }
}

export async function createPlacementStat(data) {
    if (!(await isAuthenticated())) {
        throw new Error('Unauthorized');
    }
    const validated = placementStatSchema.parse(data);
    await dbConnect();
    const record = new PlacementStat(validated);
    await record.save();
    revalidatePath('/placements');
    return { message: 'Placement record created successfully' };
}

export async function updatePlacementStat(id, data) {
    if (!(await isAuthenticated())) {
        throw new Error('Unauthorized');
    }
    if (!mongoose.Types.ObjectId.isValid(id)) {
        throw new Error('Invalid placement record ID');
    }
    const validated = placementStatSchema.parse(data);
    await dbConnect();
    const updated = await PlacementStat.findByIdAndUpdate(id, validated, {
        new: true,
    });
    if (!updated) {
        throw new Error('Placement record not found');
    }
    revalidatePath('/placements');
    return { message: 'Placement record updated successfully' };
}

export async function deletePlacementStat(id) {
    if (!(await isAuthenticated())) {
        throw new Error('Unauthorized');
    }
    if (!mongoose.Types.ObjectId.isValid(id)) {
        throw new Error('Invalid placement record ID');
    }
    await dbConnect();
    const deleted = await PlacementStat.findByIdAndDelete(id);
    if (!deleted) {
        throw new Error('Placement record not found');
    }
    revalidatePath('/placements');
    return { message: 'Placement record deleted successfully' };
}

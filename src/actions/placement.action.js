'use server';

import mongoose from 'mongoose';
import dbConnect from '@/lib/db';
import PlacementStat from '@/lib/models/PlacementStat';
import { isAuthenticated } from '@/lib/auth';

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
    await dbConnect();
    const record = new PlacementStat({
        batch: String(data?.batch || '').trim(),
        program: data?.program || 'B.Tech',
        category: data?.category || 'Company-wise',
        companyOrStudentName: String(data?.companyOrStudentName || '').trim(),
        roleOrDetails: String(data?.roleOrDetails || '').trim(),
        offersCount: Number(data?.offersCount ?? 1),
        packageLpa: String(data?.packageLpa || '').trim(),
    });
    await record.save();
    return { message: 'Placement record created successfully' };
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
    return { message: 'Placement record deleted successfully' };
}

'use server';

import mongoose from 'mongoose';
import { revalidatePath } from 'next/cache';
import dbConnect from '../lib/db';
import Facility from '../lib/models/Facility';
import { isAuthenticated } from '../lib/auth';
import { facilitySchema } from '../lib/validations';

export async function getFacilities() {
    try {
        const conn = await dbConnect();
        if (!conn) return [];
        const facilities = await Facility.find({}).lean();
        return JSON.parse(JSON.stringify(facilities));
    } catch (error) {
        console.error('Failed to fetch facilities:', error.message || error);
        return [];
    }
}

export async function createFacility(data) {
    try {
        if (!(await isAuthenticated())) {
            throw new Error('Unauthorized');
        }
        const validated = facilitySchema.parse(data);
        await dbConnect();
        const newFacility = new Facility(validated);
        await newFacility.save();
        revalidatePath('/academics');
        return {
            message: 'Successfully created',
        };
    } catch (error) {
        console.error('Failed to create facility:', error);
        throw new Error(error.message || 'Failed to create facility');
    }
}

export async function updateFacility(facilityId, data) {
    try {
        if (!(await isAuthenticated())) {
            throw new Error('Unauthorized');
        }
        if (!mongoose.Types.ObjectId.isValid(facilityId)) {
            throw new Error('Invalid facility ID');
        }
        const validated = facilitySchema.parse(data);
        await dbConnect();
        const updatedFacility = await Facility.findByIdAndUpdate(
            facilityId,
            validated,
            { new: true }
        );
        if (!updatedFacility) {
            throw new Error('Facility not found');
        }
        revalidatePath('/academics');
        return { message: 'Facility updated successfully' };
    } catch (error) {
        console.error('Failed to update facility:', error);
        throw new Error(error.message || 'Failed to update facility');
    }
}

export async function deleteFacility(facilityId) {
    try {
        if (!(await isAuthenticated())) {
            throw new Error('Unauthorized');
        }
        if (!mongoose.Types.ObjectId.isValid(facilityId)) {
            throw new Error('Invalid facility ID');
        }
        await dbConnect();
        const deletedFacility = await Facility.findByIdAndDelete(facilityId);
        if (!deletedFacility) {
            throw new Error('Facility not found');
        }
        revalidatePath('/academics');
        return { message: 'Facility deleted successfully' };
    } catch (error) {
        console.error('Failed to delete facility:', error);
        throw new Error(error.message || 'Failed to delete facility');
    }
}

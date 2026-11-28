'use server';

import mongoose from 'mongoose';
import dbConnect from '@/lib/db';
import Certificate from '@/lib/models/Certificate';
import { isAuthenticated } from '@/lib/auth';
import { certificateSchema } from '@/lib/validations';

export async function createCertificate(data) {
    try {
        if (!(await isAuthenticated())) {
            throw new Error('Unauthorized');
        }
        const validated = certificateSchema.parse(data);
        await dbConnect();
        const newCertificate = new Certificate(validated);
        await newCertificate.save();
        return {
            message: 'Certificate created successfully',
        };
    } catch (error) {
        console.error('Failed to create certificate:', error);
        throw new Error(error.message || 'Failed to create certificate');
    }
}

export async function getCertificates() {
    try {
        const conn = await dbConnect();
        if (!conn) return [];
        const certificates = await Certificate.find({}).lean();
        return JSON.parse(JSON.stringify(certificates));
    } catch (error) {
        console.error('Failed to fetch certificates:', error);
        return [];
    }
}

export async function updateCertificate(certificateId, data) {
    try {
        if (!(await isAuthenticated())) {
            throw new Error('Unauthorized');
        }
        if (!mongoose.Types.ObjectId.isValid(certificateId)) {
            throw new Error('Invalid certificate ID');
        }
        const validated = certificateSchema.parse(data);
        await dbConnect();
        const updatedCertificate = await Certificate.findByIdAndUpdate(
            certificateId,
            validated,
            { new: true }
        );
        if (!updatedCertificate) {
            throw new Error('Certificate not found');
        }
        return { message: 'Certificate updated successfully' };
    } catch (error) {
        console.error('Failed to update certificate:', error);
        throw new Error(error.message || 'Failed to update certificate');
    }
}

export async function deleteCertificate(certificateId) {
    try {
        if (!(await isAuthenticated())) {
            throw new Error('Unauthorized');
        }
        if (!mongoose.Types.ObjectId.isValid(certificateId)) {
            throw new Error('Invalid certificate ID');
        }
        await dbConnect();
        const deletedCertificate =
            await Certificate.findByIdAndDelete(certificateId);
        if (!deletedCertificate) {
            throw new Error('Certificate not found');
        }
        return { message: 'Certificate deleted successfully' };
    } catch (error) {
        console.error('Failed to delete certificate:', error);
        throw new Error(error.message || 'Failed to delete certificate');
    }
}

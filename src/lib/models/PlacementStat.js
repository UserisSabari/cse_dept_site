import mongoose from 'mongoose';

const placementStatSchema = new mongoose.Schema(
    {
        batch: {
            type: String,
            required: true,
            trim: true,
        },
        program: {
            type: String,
            enum: ['B.Tech', 'M.Tech', 'Ph.D.', 'All'],
            default: 'B.Tech',
        },
        category: {
            type: String,
            enum: ['Company-wise', 'Student-wise', 'Startups'],
            default: 'Company-wise',
        },
        companyOrStudentName: {
            type: String,
            required: true,
            trim: true,
        },
        roleOrDetails: {
            type: String,
            trim: true,
            default: '',
        },
        offersCount: {
            type: Number,
            default: 1,
            min: 0,
        },
        packageLpa: {
            type: String,
            trim: true,
            default: '',
        },
    },
    { timestamps: true }
);

const PlacementStat =
    mongoose.models.PlacementStat ||
    mongoose.model('PlacementStat', placementStatSchema);

export default PlacementStat;

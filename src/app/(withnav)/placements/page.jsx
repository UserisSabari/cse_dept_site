import React from 'react';
import PlacementIntro from '@/components/PlacementIntro';
import PlacementRecruiters from '@/components/PlacementRecruiters';
import PlacementStatus from '@/components/PlacementStatus';
import PlacementGraph from '@/components/PlacementGraph';
import ColoredSection from '@/components/ColoredSection';

export const metadata = {
    title: 'Placements',
    description:
        'Placement statistics, campus recruiters, placement cell details, and career opportunities for CSE students at Government Engineering College Palakkad.',
};

export default function Placement() {
    return (
        <ColoredSection color="BLACK">
            <div className="bg-white text-black">
                <PlacementIntro />
                <PlacementRecruiters />
                <PlacementStatus />
                <PlacementGraph />
            </div>
        </ColoredSection>
    );
}

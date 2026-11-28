'use client';

import React, { useCallback, useEffect, useState } from 'react';

import { getPlacementStats } from '@/actions/placement.action';
import PlacementForm from '@/components/admin/placements/PlacementForm';
import PlacementList from '@/components/admin/placements/PlacementList';
import AdminPageLayout from '@/components/admin/ui/AdminPageLayout';
import SectionCard from '@/components/admin/ui/SectionCard';

const EditPlacementsPage = () => {
    const [placementList, setPlacementList] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchPlacements = useCallback(async () => {
        try {
            setLoading(true);
            const data = await getPlacementStats();
            setPlacementList(data);
        } catch (error) {
            console.error('Failed to fetch placement records:', error);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchPlacements();
    }, [fetchPlacements]);

    return (
        <div className="space-y-6">
            <AdminPageLayout
                form={
                    <SectionCard
                        title="Add Placement Record"
                        description="Create a company-wise or student-wise placement record."
                    >
                        <PlacementForm refreshPlacements={fetchPlacements} />
                    </SectionCard>
                }
                list={
                    <SectionCard
                        title="Placement Records"
                        description="Manage published batch placement statistics."
                    >
                        <PlacementList
                            placementList={placementList}
                            loading={loading}
                            refresh={fetchPlacements}
                        />
                    </SectionCard>
                }
            />
        </div>
    );
};

export default EditPlacementsPage;

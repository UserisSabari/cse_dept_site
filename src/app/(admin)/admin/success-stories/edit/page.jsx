'use client';

import React, { useCallback, useEffect, useState } from 'react';

import { getSuccessStories } from '@/actions/successstory.action';
import SuccessStoryForm from '@/components/admin/successstories/SuccessStoryForm';
import SuccessStoryList from '@/components/admin/successstories/SuccessStoryList';
import AdminPageLayout from '@/components/admin/ui/AdminPageLayout';
import SectionCard from '@/components/admin/ui/SectionCard';

const EditSuccessStoriesPage = () => {
    const [storyList, setStoryList] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchStories = useCallback(async () => {
        try {
            setLoading(true);
            const data = await getSuccessStories();
            setStoryList(data);
        } catch (error) {
            console.error('Failed to fetch success stories:', error);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchStories();
    }, [fetchStories]);

    return (
        <div className="space-y-6">
            <AdminPageLayout
                form={
                    <SectionCard
                        title="Add Success Story"
                        description="Create a student or alumni success story."
                    >
                        <SuccessStoryForm refreshStories={fetchStories} />
                    </SectionCard>
                }
                list={
                    <SectionCard
                        title="Success Stories"
                        description="Manage existing student and alumni stories."
                    >
                        <SuccessStoryList
                            storyList={storyList}
                            loading={loading}
                            refresh={fetchStories}
                        />
                    </SectionCard>
                }
            />
        </div>
    );
};

export default EditSuccessStoriesPage;

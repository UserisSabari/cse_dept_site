'use client';

import React, { useState } from 'react';

import DataTable from '../ui/DataTable';
import RowActions from '../ui/RowActions';
import EditDialog from '../ui/EditDialog';
import StatusBadge from '../ui/StatusBadge';
import SuccessStoryForm from './SuccessStoryForm';
import { deleteSuccessStory } from '@/actions/successstory.action';

const SuccessStoryList = ({ storyList, loading, refresh }) => {
    const [editingItem, setEditingItem] = useState(null);

    const columns = [
        {
            key: 'name',
            header: 'Name',
            sortable: true,
            cell: (item) => <span className="font-medium">{item.name}</span>,
        },
        {
            key: 'personType',
            header: 'Type',
            cell: (item) => (
                <StatusBadge variant="secondary" className="capitalize">
                    {item.personType}
                </StatusBadge>
            ),
        },
        {
            key: 'title',
            header: 'Headline / Role',
            cell: (item) => item.title || item.person,
        },
        {
            key: 'year',
            header: 'Year',
            sortable: true,
            cell: (item) => item.year,
        },
        {
            key: 'actions',
            header: '',
            cellClassName: 'text-right',
            cell: (item) => (
                <RowActions
                    onEdit={() => setEditingItem(item)}
                    onDelete={async () => {
                        await deleteSuccessStory(item._id);
                    }}
                    onSuccess={refresh}
                    deleteTitle="Delete success story?"
                    deleteDescription="This will permanently remove this success story from the site."
                />
            ),
        },
    ];

    return (
        <>
            <DataTable
                data={storyList}
                loading={loading}
                columns={columns}
                searchKeys={['name', 'person', 'title', 'personType']}
                searchPlaceholder="Search success stories…"
                emptyState={{
                    title: 'No success stories yet',
                    subtitle: 'Add alumni or student success stories to display on Achievements.',
                }}
            />
            <EditDialog
                open={Boolean(editingItem)}
                onOpenChange={(isOpen) => !isOpen && setEditingItem(null)}
                title="Edit Success Story"
                description="Update story category, headline, summary, and year."
            >
                {editingItem && (
                    <SuccessStoryForm
                        initialData={editingItem}
                        onSuccess={() => {
                            setEditingItem(null);
                            refresh();
                        }}
                        onCancel={() => setEditingItem(null)}
                    />
                )}
            </EditDialog>
        </>
    );
};

export default SuccessStoryList;

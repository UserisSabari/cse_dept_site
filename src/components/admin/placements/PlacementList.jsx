'use client';

import React, { useState } from 'react';

import DataTable from '../ui/DataTable';
import RowActions from '../ui/RowActions';
import EditDialog from '../ui/EditDialog';
import StatusBadge from '../ui/StatusBadge';
import PlacementForm from './PlacementForm';
import { deletePlacementStat } from '@/actions/placement.action';

const PlacementList = ({ placementList, loading, refresh }) => {
    const [editingItem, setEditingItem] = useState(null);

    const columns = [
        {
            key: 'companyOrStudentName',
            header: 'Company / Student',
            sortable: true,
            cell: (item) => (
                <span className="font-medium">{item.companyOrStudentName}</span>
            ),
        },
        {
            key: 'batch',
            header: 'Batch',
            sortable: true,
            cell: (item) => item.batch,
        },
        {
            key: 'program',
            header: 'Program',
            cell: (item) => <StatusBadge variant="secondary">{item.program}</StatusBadge>,
        },
        {
            key: 'category',
            header: 'Category',
            cell: (item) => item.category,
        },
        {
            key: 'offersCount',
            header: 'Offers',
            cell: (item) => item.offersCount ?? 1,
        },
        {
            key: 'packageLpa',
            header: 'Package',
            cell: (item) => item.packageLpa || '—',
        },
        {
            key: 'actions',
            header: '',
            cellClassName: 'text-right',
            cell: (item) => (
                <RowActions
                    onEdit={() => setEditingItem(item)}
                    onDelete={async () => {
                        await deletePlacementStat(item._id);
                    }}
                    onSuccess={refresh}
                    deleteTitle="Delete placement record?"
                    deleteDescription="This will permanently remove this placement record from the site."
                />
            ),
        },
    ];

    return (
        <>
            <DataTable
                data={placementList}
                loading={loading}
                columns={columns}
                searchKeys={['companyOrStudentName', 'batch', 'program', 'category']}
                searchPlaceholder="Search placement records…"
                emptyState={{
                    title: 'No placement records yet',
                    subtitle: 'Add verified placement statistics to populate the Placements page.',
                }}
            />
            <EditDialog
                open={Boolean(editingItem)}
                onOpenChange={(isOpen) => !isOpen && setEditingItem(null)}
                title="Edit Placement Record"
                description="Update batch, company or student details, offers, and package."
            >
                {editingItem && (
                    <PlacementForm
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

export default PlacementList;

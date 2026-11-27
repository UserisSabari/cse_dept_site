'use client';
import React, { useEffect, useState, useMemo } from 'react';
import { getPlacementStats } from '@/actions/placement.action';
import EmptyState from '@/components/ui/EmptyState';
import { MdWorkOutline } from 'react-icons/md';

const CATEGORIES = [
    { id: 'Company-wise', label: 'Company Wise' },
    { id: 'Student-wise', label: 'Student Wise' },
    { id: 'Startups', label: 'Startups / Entrepreneurship' },
];

export default function PlacementStatus() {
    const [records, setRecords] = useState([]);
    const [loading, setLoading] = useState(true);
    const [activeCategory, setActiveCategory] = useState('Company-wise');
    const [selectedBatch, setSelectedBatch] = useState('all');
    const [selectedProgram, setSelectedProgram] = useState('all');
    const [sortBy, setSortBy] = useState('offers'); // 'offers' | 'name'

    useEffect(() => {
        let mounted = true;
        getPlacementStats()
            .then((data) => {
                if (mounted && Array.isArray(data)) {
                    setRecords(data);
                }
            })
            .catch(() => {})
            .finally(() => {
                if (mounted) setLoading(false);
            });
        return () => {
            mounted = false;
        };
    }, []);

    const availableBatches = useMemo(
        () =>
            Array.from(new Set(records.map((r) => r.batch).filter(Boolean))).sort(
                (a, b) => b.localeCompare(a)
            ),
        [records]
    );

    const filteredRecords = useMemo(() => {
        const list = records.filter((r) => {
            if (r.category !== activeCategory) return false;
            if (selectedBatch !== 'all' && r.batch !== selectedBatch) return false;
            if (selectedProgram !== 'all' && r.program !== selectedProgram) return false;
            return true;
        });

        return [...list].sort((a, b) => {
            if (sortBy === 'name') {
                return (a.companyOrStudentName || '').localeCompare(
                    b.companyOrStudentName || ''
                );
            }
            return (b.offersCount || 0) - (a.offersCount || 0);
        });
    }, [records, activeCategory, selectedBatch, selectedProgram, sortBy]);

    const handleDownloadCsv = () => {
        if (filteredRecords.length === 0) return;
        const headers = ['Sl No', 'Batch', 'Program', 'Name', 'Details', 'Offers', 'Package'];
        const rows = filteredRecords.map((r, i) => [
            i + 1,
            r.batch,
            r.program,
            `"${String(r.companyOrStudentName || '').replace(/"/g, '""')}"`,
            `"${String(r.roleOrDetails || '').replace(/"/g, '""')}"`,
            r.offersCount ?? 1,
            `"${String(r.packageLpa || '').replace(/"/g, '""')}"`,
        ]);
        const csv = [headers.join(','), ...rows.map((row) => row.join(','))].join('\n');
        const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `cse-placements-${activeCategory.toLowerCase()}.csv`;
        a.click();
        URL.revokeObjectURL(url);
    };

    return (
        <section className="container max-w-7xl mx-auto px-4 md:px-8 py-12">
            <div className="flex items-end border-b-2 border-black pb-3 mb-8">
                <span className="w-3 h-3 bg-black mb-2.5 mr-3 shrink-0" />
                <h2 className="font-bebasneue text-3xl md:text-5xl uppercase tracking-wide text-black">
                    . Placement Records
                </h2>
            </div>

            {/* Category Tabs + Controls */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-black mb-6">
                <div className="flex flex-wrap gap-2">
                    {CATEGORIES.map((cat) => (
                        <button
                            key={cat.id}
                            type="button"
                            onClick={() => setActiveCategory(cat.id)}
                            className={`px-4 py-2 text-xs sm:text-sm font-bold uppercase tracking-wider border border-black transition-colors ${
                                activeCategory === cat.id
                                    ? 'bg-black text-white'
                                    : 'bg-white text-black hover:bg-[#DD846E] hover:border-[#DD846E]'
                            }`}
                        >
                            {cat.label}
                        </button>
                    ))}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                    <select
                        aria-label="Filter by Batch"
                        value={selectedBatch}
                        onChange={(e) => setSelectedBatch(e.target.value)}
                        className="px-3 py-2 text-xs font-bold uppercase tracking-wider border border-black bg-white text-black"
                    >
                        <option value="all">All Batches</option>
                        {availableBatches.map((b) => (
                            <option key={b} value={b}>
                                Batch {b}
                            </option>
                        ))}
                    </select>

                    <select
                        aria-label="Filter by Programme"
                        value={selectedProgram}
                        onChange={(e) => setSelectedProgram(e.target.value)}
                        className="px-3 py-2 text-xs font-bold uppercase tracking-wider border border-black bg-white text-black"
                    >
                        <option value="all">All Programmes</option>
                        <option value="B.Tech">B.Tech</option>
                        <option value="M.Tech">M.Tech</option>
                        <option value="Ph.D.">Ph.D.</option>
                    </select>

                    <select
                        aria-label="Sort placement records"
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value)}
                        className="px-3 py-2 text-xs font-bold uppercase tracking-wider border border-black bg-white text-black"
                    >
                        <option value="offers">Sort: Highest Offers</option>
                        <option value="name">Sort: A–Z</option>
                    </select>

                    <button
                        type="button"
                        onClick={handleDownloadCsv}
                        disabled={filteredRecords.length === 0}
                        className="px-4 py-2 text-xs font-bold uppercase tracking-wider bg-black text-white hover:bg-[#DD846E] hover:text-black disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                    >
                        Export CSV
                    </button>
                </div>
            </div>

            {loading ? (
                <p className="py-10 text-sm text-neutral-600 uppercase tracking-wider">
                    Loading placement records...
                </p>
            ) : filteredRecords.length === 0 ? (
                <EmptyState
                    icon={<MdWorkOutline size={56} />}
                    title="No placement records available"
                    description="Verified batch-wise placement data will appear here once uploaded by the placement cell."
                />
            ) : (
                <div className="overflow-x-auto border border-black">
                    <table className="w-full text-left text-xs md:text-sm">
                        <thead className="bg-black text-white uppercase tracking-wider">
                            <tr>
                                <th className="p-3">Sl No</th>
                                <th className="p-3">Batch</th>
                                <th className="p-3">Programme</th>
                                <th className="p-3">
                                    {activeCategory === 'Student-wise'
                                        ? 'Student Name'
                                        : activeCategory === 'Startups'
                                        ? 'Venture / Founder'
                                        : 'Company Name'}
                                </th>
                                <th className="p-3">Details / Role</th>
                                <th className="p-3">Offers</th>
                                <th className="p-3">Package</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-black/15">
                            {filteredRecords.map((row, idx) => (
                                <tr key={row._id || idx} className="hover:bg-[#F6F6F5]">
                                    <td className="p-3 font-semibold">{idx + 1}</td>
                                    <td className="p-3">{row.batch}</td>
                                    <td className="p-3">{row.program}</td>
                                    <td className="p-3 font-bold text-black">
                                        {row.companyOrStudentName}
                                    </td>
                                    <td className="p-3 text-neutral-700">
                                        {row.roleOrDetails || '—'}
                                    </td>
                                    <td className="p-3 font-semibold">{row.offersCount ?? 1}</td>
                                    <td className="p-3">{row.packageLpa || '—'}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </section>
    );
}

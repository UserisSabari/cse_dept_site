'use client';
import React, { useState, useEffect, useMemo } from 'react';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';
import { getPlacementStats } from '@/actions/placement.action';

ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend
);

export default function PlacementGraph() {
    const [records, setRecords] = useState([]);

    useEffect(() => {
        let mounted = true;
        getPlacementStats()
            .then((data) => {
                if (mounted && Array.isArray(data)) {
                    setRecords(data);
                }
            })
            .catch(() => {});
        return () => {
            mounted = false;
        };
    }, []);

    const chartData = useMemo(() => {
        const companyRecords = records.filter((r) => r.category === 'Company-wise');
        const source = companyRecords.length > 0 ? companyRecords : records;
        const totalsByBatch = source.reduce((acc, item) => {
            const key = item.batch || 'Unknown';
            acc[key] = (acc[key] || 0) + (Number(item.offersCount) || 1);
            return acc;
        }, {});
        const labels = Object.keys(totalsByBatch).sort();
        return {
            labels,
            values: labels.map((l) => totalsByBatch[l]),
        };
    }, [records]);

    if (chartData.labels.length === 0) {
        return (
            <section className="container max-w-7xl mx-auto px-4 md:px-8 pb-8">
                <div className="border border-black/15 bg-[#F6F6F5] p-6 md:p-8 text-center">
                    <h2 className="font-bebasneue text-2xl md:text-3xl uppercase tracking-wide text-black">
                        . Year Wise Placement Offers
                    </h2>
                    <p className="text-sm text-[#595959] mt-2">
                        Batch-wise placement trend charts will appear here once verified placement statistics are published.
                    </p>
                </div>
            </section>
        );
    }

    return (
        <section className="container max-w-7xl mx-auto px-4 md:px-8 py-12">
            <div className="border border-black bg-[#F6F6F5] p-6 md:p-8">
                <div className="flex items-end border-b-2 border-black pb-3 mb-6">
                    <span className="w-3 h-3 bg-black mb-2.5 mr-3 shrink-0" />
                    <h2 className="font-bebasneue text-3xl md:text-4xl uppercase tracking-wide text-black">
                        . Year Wise Placement Offers
                    </h2>
                </div>

                <div className="relative w-full h-[300px] md:h-[400px]">
                    <Bar
                        data={{
                            labels: chartData.labels,
                            datasets: [
                                {
                                    label: 'Placement Offers',
                                    data: chartData.values,
                                    backgroundColor: '#000000',
                                    hoverBackgroundColor: '#DD846E',
                                },
                            ],
                        }}
                        options={{
                            responsive: true,
                            maintainAspectRatio: false,
                            scales: {
                                y: {
                                    beginAtZero: true,
                                    grid: {
                                        color: 'rgba(0,0,0,0.08)',
                                    },
                                },
                                x: {
                                    grid: {
                                        display: false,
                                    },
                                },
                            },
                        }}
                    />
                </div>
            </div>
        </section>
    );
}

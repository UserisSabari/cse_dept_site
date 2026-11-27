'use client';
import React, { Suspense, useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'next/navigation';
import { FaLinkedin } from 'react-icons/fa6';
import { MdPeople } from 'react-icons/md';
import { getFaculties } from '@/actions/faculty.action';
import { getAssociationMembers } from '@/actions/associationmembers.action';
import EmptyState from '@/components/ui/EmptyState';
import { SkeletonList } from '@/components/ui/SkeletonCard';
import { isSafeUrl } from '@/lib/security';

function PersonModal({ person, onClose }) {
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === 'Escape') onClose();
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [onClose]);

    if (!person) return null;

    return (
        <div
            role="dialog"
            aria-modal="true"
            aria-label={person.name}
            className="fixed inset-0 bg-black/60 flex justify-center items-center z-50 p-4"
            onClick={onClose}
        >
            <div
                className="bg-white border-2 border-black w-full max-w-2xl p-6 md:p-8 flex flex-col sm:flex-row gap-6 relative text-black"
                onClick={(e) => e.stopPropagation()}
            >
                <button
                    type="button"
                    onClick={onClose}
                    className="absolute top-3 right-3 bg-black text-white text-xs font-bold uppercase tracking-wider px-3 py-1.5 hover:bg-[#DD846E] hover:text-black transition-colors"
                >
                    Close
                </button>
                <div className="w-full sm:w-52 shrink-0 aspect-[3/4] overflow-hidden border border-black/15 bg-[#F6F6F5]">
                    <img
                        src={person.imageUrl || '/images/anonymous.png'}
                        alt={person.name}
                        onError={(e) => {
                            e.currentTarget.onerror = null;
                            e.currentTarget.src = '/images/anonymous.png';
                        }}
                        className="w-full h-full object-cover object-[50%_20%]"
                    />
                </div>
                <div className="flex-1 pt-2 space-y-2.5">
                    <h3 className="font-bebasneue text-3xl tracking-wide uppercase text-black leading-none">
                        {person.name}
                    </h3>
                    <p className="text-sm font-bold uppercase tracking-wider text-neutral-700">
                        {person.designation}
                    </p>
                    {person.about && (
                        <p className="text-sm text-neutral-700 leading-relaxed pt-1">
                            {person.about}
                        </p>
                    )}
                    {person.qualification && (
                        <p className="text-sm text-neutral-700">
                            <span className="font-bold text-black">Qualification: </span>
                            {person.qualification}
                        </p>
                    )}
                    {person.email && (
                        <p className="text-sm text-neutral-700 break-all">
                            <span className="font-bold text-black">Email: </span>
                            <a href={`mailto:${person.email}`} className="underline hover:text-[#DD846E]">
                                {person.email}
                            </a>
                        </p>
                    )}
                    {person.batch && (
                        <p className="text-sm text-neutral-700">
                            <span className="font-bold text-black">Batch: </span>
                            {person.batch}
                        </p>
                    )}
                    {person.year && (
                        <p className="text-sm text-neutral-700">
                            <span className="font-bold text-black">Academic Year: </span>
                            {person.year}
                        </p>
                    )}
                    {person.dateOfJoining && !String(person.dateOfJoining).startsWith('2020-01-01') && (
                        <p className="text-sm text-neutral-700">
                            <span className="font-bold text-black">Joined: </span>
                            {new Date(person.dateOfJoining).toLocaleDateString('en-US', {
                                year: 'numeric',
                                month: 'short',
                            })}
                        </p>
                    )}
                    {person.linkedinUrl && isSafeUrl(person.linkedinUrl) && (
                        <div className="pt-2">
                            <a
                                href={person.linkedinUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 px-4 py-2 bg-black text-white text-xs font-bold uppercase tracking-wider hover:bg-[#DD846E] hover:text-black transition-colors"
                            >
                                <FaLinkedin size={14} />
                                LinkedIn Profile →
                            </a>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

function CardpeopleInner() {
    const searchParams = useSearchParams();
    const urlTab = searchParams.get('tab') || 'all';

    const [faculties, setFaculties] = useState([]);
    const [associationMembers, setAssociationMembers] = useState([]);
    const [selectedTab, setSelectedTab] = useState(null);
    const activeTab = selectedTab ?? urlTab;
    const [selectedYear, setSelectedYear] = useState('all');
    const [selectedPerson, setSelectedPerson] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        setSelectedTab(null);
    }, [urlTab]);

    useEffect(() => {
        let mounted = true;
        async function fetchPeopleData() {
            try {
                const [facultyData, assocData] = await Promise.all([
                    getFaculties(),
                    getAssociationMembers(),
                ]);
                if (mounted) {
                    setFaculties(facultyData || []);
                    setAssociationMembers(assocData || []);
                }
            } catch (error) {
                console.error('Error fetching people data:', error);
            } finally {
                if (mounted) setLoading(false);
            }
        }
        fetchPeopleData();
        return () => {
            mounted = false;
        };
    }, []);

    const teachingStaff = useMemo(
        () =>
            faculties.filter(
                (f) => !(f.employeeType || '').toLowerCase().includes('technical')
            ),
        [faculties]
    );

    const technicalStaff = useMemo(
        () =>
            faculties.filter((f) =>
                (f.employeeType || '').toLowerCase().includes('technical')
            ),
        [faculties]
    );

    const assocYears = useMemo(
        () =>
            Array.from(new Set(associationMembers.map((m) => m.year).filter(Boolean))).sort(
                (a, b) => b.localeCompare(a)
            ),
        [associationMembers]
    );

    const filteredAssoc = useMemo(
        () =>
            selectedYear === 'all'
                ? associationMembers
                : associationMembers.filter((m) => m.year === selectedYear),
        [associationMembers, selectedYear]
    );

    const tabs = [
        { id: 'all', label: 'All' },
        { id: 'teaching', label: `Teaching Staff (${teachingStaff.length})` },
        { id: 'technical', label: `Technical Staff (${technicalStaff.length})` },
        { id: 'association', label: `Association (${associationMembers.length})` },
    ];

    const showTeaching = activeTab === 'all' || activeTab === 'teaching';
    const showTechnical = activeTab === 'all' || activeTab === 'technical';
    const showAssoc = activeTab === 'all' || activeTab === 'association';

    if (loading) {
        return <SkeletonList variant="person" count={8} />;
    }

    if (faculties.length === 0 && associationMembers.length === 0) {
        return (
            <EmptyState
                icon={<MdPeople size={64} />}
                title="No members found"
                description="People information will appear here once it has been added."
            />
        );
    }

    return (
        <div>
            {/* Category Tabs */}
            <div className="flex flex-wrap gap-2 pb-6 border-b border-black mb-10">
                {tabs.map((tab) => (
                    <button
                        key={tab.id}
                        type="button"
                        onClick={() => setSelectedTab(tab.id)}
                        className={`px-4 py-2 text-xs sm:text-sm font-bold uppercase tracking-wider border border-black transition-colors ${
                            activeTab === tab.id
                                ? 'bg-black text-white'
                                : 'bg-white text-black hover:bg-[#DD846E] hover:border-[#DD846E]'
                        }`}
                    >
                        {tab.label}
                    </button>
                ))}
            </div>

            <div className="space-y-14">
                {showTeaching && teachingStaff.length > 0 && (
                    <section id="teaching">
                        <div className="flex items-end border-b-2 border-black pb-3 mb-6">
                            <span className="w-3 h-3 bg-black mb-2.5 mr-3 shrink-0" />
                            <h2 className="font-bebasneue text-3xl md:text-4xl uppercase tracking-wide">
                                . Teaching Staff
                            </h2>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                            {teachingStaff.map((person, idx) => (
                                <button
                                    key={person._id || idx}
                                    type="button"
                                    onClick={() => setSelectedPerson(person)}
                                    className="text-left border border-black bg-white group hover:border-[#DD846E] transition-colors flex flex-col"
                                >
                                    <div className="aspect-[3/4] w-full overflow-hidden border-b border-black/15 bg-[#F6F6F5]">
                                        <img
                                            src={person.imageUrl || '/images/anonymous.png'}
                                            alt={person.name}
                                            onError={(e) => {
                                                e.currentTarget.onerror = null;
                                                e.currentTarget.src = '/images/anonymous.png';
                                            }}
                                            className="w-full h-full object-cover object-[50%_20%] grayscale group-hover:grayscale-0 group-hover:scale-105 transition duration-500"
                                        />
                                    </div>
                                    <div className="p-4 flex-1 flex flex-col justify-between">
                                        <div>
                                            <h3 className="font-bebasneue text-2xl tracking-wide uppercase text-black leading-tight group-hover:text-[#DD846E] transition-colors">
                                                {person.name}
                                            </h3>
                                            <p className="text-xs sm:text-sm text-neutral-700 mt-1">
                                                {person.designation}
                                            </p>
                                        </div>
                                        <span className="mt-3 text-[11px] font-bold uppercase tracking-wider text-black/60 group-hover:text-black">
                                            View Profile →
                                        </span>
                                    </div>
                                </button>
                            ))}
                        </div>
                    </section>
                )}

                {showTechnical && technicalStaff.length > 0 && (
                    <section id="technical">
                        <div className="flex items-end border-b-2 border-black pb-3 mb-6">
                            <span className="w-3 h-3 bg-black mb-2.5 mr-3 shrink-0" />
                            <h2 className="font-bebasneue text-3xl md:text-4xl uppercase tracking-wide">
                                . Technical Staff
                            </h2>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                            {technicalStaff.map((person, idx) => (
                                <button
                                    key={person._id || idx}
                                    type="button"
                                    onClick={() => setSelectedPerson(person)}
                                    className="text-left border border-black bg-white group hover:border-[#DD846E] transition-colors flex flex-col"
                                >
                                    <div className="aspect-[3/4] w-full overflow-hidden border-b border-black/15 bg-[#F6F6F5]">
                                        <img
                                            src={person.imageUrl || '/images/anonymous.png'}
                                            alt={person.name}
                                            onError={(e) => {
                                                e.currentTarget.onerror = null;
                                                e.currentTarget.src = '/images/anonymous.png';
                                            }}
                                            className="w-full h-full object-cover object-[50%_20%] grayscale group-hover:grayscale-0 group-hover:scale-105 transition duration-500"
                                        />
                                    </div>
                                    <div className="p-4 flex-1 flex flex-col justify-between">
                                        <div>
                                            <h3 className="font-bebasneue text-2xl tracking-wide uppercase text-black leading-tight group-hover:text-[#DD846E] transition-colors">
                                                {person.name}
                                            </h3>
                                            <p className="text-xs sm:text-sm text-neutral-700 mt-1">
                                                {person.designation}
                                            </p>
                                        </div>
                                        <span className="mt-3 text-[11px] font-bold uppercase tracking-wider text-black/60 group-hover:text-black">
                                            View Profile →
                                        </span>
                                    </div>
                                </button>
                            ))}
                        </div>
                    </section>
                )}

                {showAssoc && associationMembers.length > 0 && (
                    <section id="association">
                        <div className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-black pb-3 mb-6">
                            <div className="flex items-end">
                                <span className="w-3 h-3 bg-black mb-2.5 mr-3 shrink-0" />
                                <h2 className="font-bebasneue text-3xl md:text-4xl uppercase tracking-wide">
                                    . Association Members
                                </h2>
                            </div>
                            {assocYears.length > 0 && (
                                <div className="flex flex-wrap items-center gap-2">
                                    <button
                                        type="button"
                                        onClick={() => setSelectedYear('all')}
                                        className={`px-3 py-1 text-xs font-bold uppercase tracking-wider border border-black ${
                                            selectedYear === 'all'
                                                ? 'bg-black text-white'
                                                : 'bg-white text-black hover:bg-[#DD846E]'
                                        }`}
                                    >
                                        All Years
                                    </button>
                                    {assocYears.map((yr) => (
                                        <button
                                            key={yr}
                                            type="button"
                                            onClick={() => setSelectedYear(yr)}
                                            className={`px-3 py-1 text-xs font-bold uppercase tracking-wider border border-black ${
                                                selectedYear === yr
                                                    ? 'bg-black text-white'
                                                    : 'bg-white text-black hover:bg-[#DD846E]'
                                            }`}
                                        >
                                            {yr}
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                            {filteredAssoc.map((member, idx) => {
                                const designation = member.designation || member.role || '';
                                return (
                                    <button
                                        key={member._id || idx}
                                        type="button"
                                        onClick={() =>
                                            setSelectedPerson({
                                                name: member.name,
                                                designation,
                                                imageUrl: member.imageUrl,
                                                email: member.mailId,
                                                linkedinUrl: member.linkedinUrl,
                                                about: member.about,
                                                batch: member.batch,
                                                year: member.year,
                                            })
                                        }
                                        className="text-left border border-black bg-white group hover:border-[#DD846E] transition-colors flex flex-col"
                                    >
                                        <div className="aspect-[3/4] w-full overflow-hidden border-b border-black/15 bg-[#F6F6F5]">
                                            <img
                                                src={member.imageUrl || '/images/anonymous.png'}
                                                alt={member.name}
                                                onError={(e) => {
                                                    e.currentTarget.onerror = null;
                                                    e.currentTarget.src = '/images/anonymous.png';
                                                }}
                                                className="w-full h-full object-cover object-[50%_20%] grayscale group-hover:grayscale-0 group-hover:scale-105 transition duration-500"
                                            />
                                        </div>
                                        <div className="p-4 flex-1 flex flex-col justify-between">
                                            <div>
                                                <h3 className="font-bebasneue text-2xl tracking-wide uppercase text-black leading-tight group-hover:text-[#DD846E] transition-colors">
                                                    {member.name}
                                                </h3>
                                                {designation && (
                                                    <p className="text-xs sm:text-sm font-medium text-neutral-800 mt-1">
                                                        {designation}
                                                    </p>
                                                )}
                                                <div className="flex items-center gap-2 mt-2">
                                                    {member.year && (
                                                        <span className="text-[10px] font-bold uppercase tracking-wider bg-black text-white px-2 py-0.5">
                                                            {member.year}
                                                        </span>
                                                    )}
                                                    {member.batch && (
                                                        <span className="text-[10px] font-bold uppercase tracking-wider border border-black px-2 py-0.5">
                                                            {member.batch}
                                                        </span>
                                                    )}
                                                </div>
                                            </div>
                                            <span className="mt-3 text-[11px] font-bold uppercase tracking-wider text-black/60 group-hover:text-black">
                                                View Details →
                                            </span>
                                        </div>
                                    </button>
                                );
                            })}
                        </div>
                    </section>
                )}
            </div>

            {selectedPerson && (
                <PersonModal
                    person={selectedPerson}
                    onClose={() => setSelectedPerson(null)}
                />
            )}
        </div>
    );
}

export default function Cardpeople() {
    return (
        <Suspense fallback={<SkeletonList variant="person" count={8} />}>
            <CardpeopleInner />
        </Suspense>
    );
}

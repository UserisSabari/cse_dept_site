'use client';
import React, { useState, useEffect } from 'react';
import { data as staticData } from './content';
import { getStudentGroups } from '@/actions/studentgroup.action';
import Image from 'next/image';
import ColoredSection from '../../../../components/ColoredSection';

export default function Page() {
    const [items, setItems] = useState(staticData);
    const [selectedItem, setSelectedItem] = useState(null);

    useEffect(() => {
        let isMounted = true;
        getStudentGroups()
            .then((groups) => {
                if (isMounted && Array.isArray(groups) && groups.length > 0) {
                    const dynamic = groups.map((g) => ({
                        _id: g._id,
                        img: g.logoUrl || '/events/activity2.png',
                        head: g.name,
                        content: g.description,
                        btn: 'Read More',
                    }));
                    setItems(dynamic);
                }
            })
            .catch(() => {});
        return () => {
            isMounted = false;
        };
    }, []);

    const closeModal = () => {
        setSelectedItem(null);
    };

    return (
        <ColoredSection color="BLACK">
            <div className="min-h-screen bg-white text-black">
                <div className="bg-white border-b-2 border-black">
                    <div className="container mx-auto w-full pt-28 pb-10 px-4 md:px-8">
                        <div className="flex items-end mb-3">
                            <span className="w-3 h-3 bg-black mb-3 mr-3"></span>
                            <h1 className="uppercase text-[40px] md:text-[56px] leading-none font-bold font-bebasneue tracking-wide text-black">
                                Student Groups
                            </h1>
                        </div>
                        <p className="text-black/70 text-sm md:text-base max-w-2xl">
                            Student-led technical clubs, innovation cells, and peer-learning communities.
                        </p>
                    </div>
                </div>

                <div className="container mx-auto px-4 md:px-8 py-8 divide-y divide-black">
                    {items.map((item, index) => (
                        <HoverableItem
                            key={item._id || index}
                            item={item}
                            onClick={() => setSelectedItem(item)}
                        />
                    ))}
                </div>

                {selectedItem && (
                    <Modal item={selectedItem} onClose={closeModal} />
                )}
            </div>
        </ColoredSection>
    );
}

function HoverableItem({ item, onClick }) {
    return (
        <button
            type="button"
            className="w-full text-left flex flex-col md:flex-row gap-6 md:gap-10 py-10 cursor-pointer group items-start"
            onClick={onClick}
        >
            <div className="relative w-full md:w-1/4 aspect-[4/3] overflow-hidden border border-black/15 bg-white p-3 flex items-center justify-center">
                <Image
                    src={item.img}
                    alt={item.head}
                    width={600}
                    height={400}
                    unoptimized={typeof item.img === 'string' && item.img.startsWith('http')}
                    className="w-full h-full object-contain grayscale group-hover:grayscale-0 transition-all duration-300"
                />
            </div>

            <div className="w-full md:w-3/4">
                <div className="flex mb-3 justify-start flex-row items-end">
                    <span className="w-2 h-2 bg-black mb-2 mr-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                    <h2 className="font-bebasneue text-3xl md:text-4xl tracking-wide uppercase text-black group-hover:text-[#DD846E] group-hover:translate-x-1 transition-all duration-300">
                        {item.head}
                    </h2>
                </div>
                <p className="text-black/80 group-hover:text-[#DD846E] transition-colors duration-300 text-base md:text-lg leading-relaxed text-justify">
                    {item.content}
                </p>
                <span className="inline-block mt-4 text-xs font-bold uppercase tracking-wider text-black group-hover:text-[#DD846E] transition-colors">
                    Read More →
                </span>
            </div>
        </button>
    );
}

function Modal({ item, onClose }) {
    useEffect(() => {
        const onKeyDown = (e) => {
            if (e.key === 'Escape') onClose();
        };
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [onClose]);

    return (
        <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="student-group-modal-title"
            className="fixed inset-0 bg-black/60 flex justify-center items-center z-50 p-4"
            onClick={onClose}
        >
            <div
                className="bg-white border-2 border-black w-full max-w-[700px] p-6 md:p-8 flex flex-col md:flex-row gap-6 relative"
                onClick={(e) => e.stopPropagation()}
            >
                <button
                    type="button"
                    autoFocus
                    className="absolute top-3 right-3 bg-black text-white text-xs font-bold uppercase tracking-wider px-3 py-1.5 hover:bg-[#DD846E] hover:text-black transition-colors"
                    onClick={onClose}
                >
                    Close
                </button>
                <div className="w-full md:w-2/5 flex flex-col justify-between">
                    <div>
                        <Image
                            src={item.img}
                            alt={item.head}
                            width={400}
                            height={300}
                            unoptimized={typeof item.img === 'string' && item.img.startsWith('http')}
                            className="w-full h-auto object-contain mb-4 border border-black/15 p-2"
                        />
                        <h3
                            id="student-group-modal-title"
                            className="font-bebasneue text-2xl md:text-3xl tracking-wide uppercase text-black"
                        >
                            {item.head}
                        </h3>
                    </div>
                </div>
                <div className="w-full md:w-3/5 pt-4 md:pt-0">
                    <p className="text-sm md:text-base text-black/80 leading-relaxed text-justify">
                        {item.content}
                    </p>
                </div>
            </div>
        </div>
    );
}

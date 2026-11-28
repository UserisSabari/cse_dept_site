'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { getBlogs } from '@/actions/blog.action';
import { data as staticBlogs } from './content';
import ColoredSection from '../../../../components/ColoredSection';
import EmptyState from '@/components/ui/EmptyState';
import { SkeletonList } from '@/components/ui/SkeletonCard';
import { MdArticle } from 'react-icons/md';

export default function Page() {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchBlogs() {
            try {
                const blogsData = await getBlogs();
                if (Array.isArray(blogsData) && blogsData.length > 0) {
                    setData(blogsData);
                } else {
                    setData(
                        staticBlogs.map((b) => ({
                            _id: String(b.id),
                            name: b.head,
                            type: b.year || 'Article',
                            authorName: b.name,
                            authorPosition: b.year || '',
                            authorImage: b.img,
                            createdAt: b.date,
                        }))
                    );
                }
            } catch (error) {
                console.error('Error fetching blogs:', error);
            } finally {
                setLoading(false);
            }
        }

        fetchBlogs();
    }, []);

    return (
        <ColoredSection color="BLACK">
            <div className="min-h-screen bg-white text-black">
                <div className="bg-white border-b-2 border-black">
                    <div className="container mx-auto w-full pt-28 pb-10 px-4 md:px-8">
                        <div className="flex items-end mb-3">
                            <span className="w-3 h-3 bg-black mb-3 mr-3"></span>
                            <h1 className="uppercase text-[40px] md:text-[56px] leading-none font-bold font-bebasneue tracking-wide text-black">
                                Blogs
                            </h1>
                        </div>
                        <p className="text-black/70 text-sm md:text-base max-w-2xl">
                            Technical articles, tutorials, and perspectives written by students and faculty of CSE.
                        </p>
                    </div>
                </div>

                <div className="container mx-auto px-4 md:px-8 py-8">
                    {loading ? (
                        <SkeletonList variant="blog" count={3} />
                    ) : data.length === 0 ? (
                        <EmptyState
                            icon={<MdArticle size={64} />}
                            title="No blogs yet"
                            description="Check back soon — new articles and posts are on their way."
                        />
                    ) : (
                        <div className="divide-y divide-black">
                            {data.map((item) => (
                                <HoverableItem key={item._id} item={item} />
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </ColoredSection>
    );
}

function HoverableItem({ item }) {
    return (
        <article className="relative py-8 group flex flex-col md:flex-row gap-6 md:gap-10 items-start">
            <div className="relative w-full md:w-1/3 h-[240px] overflow-hidden border border-black/15 bg-[#F6F6F5]">
                <Image
                    src={item.authorImage || '/ui/placeholder-image.jpg'}
                    alt={item.name}
                    width={600}
                    height={800}
                    className="grayscale group-hover:grayscale-0 transition-all duration-300 w-full h-full object-contain"
                />
            </div>

            <div className="w-full md:w-1/2 flex flex-col justify-between self-stretch">
                <div>
                    <span className="inline-block text-xs font-bold uppercase tracking-wider border border-black px-2.5 py-0.5 mb-3 group-hover:border-[#DD846E] group-hover:text-[#DD846E] transition-colors">
                        {item.type}
                    </span>

                    <div className="flex items-end mb-3">
                        <span className="w-2 h-2 bg-black mb-2 mr-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                        <h2 className="font-bebasneue text-3xl md:text-4xl tracking-wide uppercase text-black group-hover:text-[#DD846E] group-hover:translate-x-1 transition-all duration-300">
                            <Link
                                href={`/activity/blog/${item._id}`}
                                className="after:absolute after:inset-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#DD846E]"
                            >
                                {item.name}
                            </Link>
                        </h2>
                    </div>

                    <p className="text-sm md:text-base text-black/70">
                        Read the full post by {item.authorName}.
                    </p>
                </div>

                <div className="mt-6 pt-4 border-t border-black flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                        <div className="w-9 h-9 border border-black flex items-center justify-center font-bebasneue text-lg bg-black text-white group-hover:bg-[#DD846E] group-hover:border-[#DD846E] transition-colors">
                            {item.type ? item.type.charAt(0).toUpperCase() : 'B'}
                        </div>
                        <div>
                            <p className="text-sm md:text-base font-bold text-black">
                                {item.authorName}
                            </p>
                            <p className="text-xs md:text-sm text-black/70 group-hover:text-[#DD846E] transition-colors">
                                {item.authorPosition}
                            </p>
                        </div>
                    </div>

                    <span className="text-xs md:text-sm font-bold uppercase tracking-wider text-black group-hover:text-[#DD846E] transition-colors">
                        {new Date(item.createdAt).toLocaleDateString()}
                    </span>
                </div>
            </div>
        </article>
    );
}

import Link from 'next/link';
import Image from 'next/image';
import { IoPersonCircle } from 'react-icons/io5';
import { notFound } from 'next/navigation';
import { getBlogById } from '@/actions/blog.action';
import { data as staticBlogs } from '../content';
import { isSafeUrl } from '@/lib/security';

async function resolveBlog(id) {
    let blogItem = await getBlogById(id);
    if (!blogItem) {
        const found = staticBlogs.find((item) => String(item.id) === String(id));
        if (found) {
            blogItem = {
                name: found.head,
                authorName: found.name,
                authorPosition: found.year,
                authorImage: found.img,
                content: found.content,
                details: found.details,
                date: found.date,
            };
        }
    }
    return blogItem;
}

export async function generateMetadata({ params }) {
    const { id } = await params;
    const blogItem = await resolveBlog(id);
    if (!blogItem) {
        return {
            title: 'Article Not Found',
        };
    }
    const title = blogItem.name || blogItem.head || 'Blog Post';
    const rawDesc = String(blogItem.content || blogItem.details || '').trim();
    return {
        title,
        description: rawDesc.slice(0, 155) || `Article by ${blogItem.authorName || 'CSE GEC Palakkad'}`,
    };
}

export default async function DetailsPage({ params }) {
    const { id } = await params;
    const blogItem = await resolveBlog(id);

    if (!blogItem) {
        notFound();
    }

    const title = blogItem.name || blogItem.head || 'Blog Post';
    const author = blogItem.authorName || blogItem.name || 'Anonymous';
    const position = blogItem.authorPosition || blogItem.year || '';
    const image = blogItem.authorImage || blogItem.img || '/blog/blog.jpg';
    const dateStr =
        blogItem.date ||
        (blogItem.createdAt
            ? new Date(blogItem.createdAt).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
              })
            : '');
    const bodyContent = blogItem.content || blogItem.details || '';

    return (
        <div className="bg-white text-[#111111]">
            <div className="bg-[#F6F6F5] border-b border-black/15 pt-24 pb-10 px-6 sm:px-12 md:px-16 lg:px-20">
                <div className="max-w-5xl mx-auto">
                    <Link
                        href="/activity/blog"
                        className="inline-block text-xs font-bold uppercase tracking-wider text-[#595959] hover:text-black mb-4 transition-colors"
                    >
                        &larr; Back to Blog
                    </Link>
                    <h1 className="font-bebasneue uppercase text-3xl sm:text-4xl md:text-5xl tracking-wide text-black">
                        . {title}
                    </h1>
                    {dateStr && (
                        <p className="uppercase text-xs font-bold tracking-widest text-[#595959] mt-2">
                            {dateStr}
                        </p>
                    )}
                </div>
            </div>
            <div className="max-w-5xl mx-auto px-6 sm:px-12 md:px-16 lg:px-20 py-10">
                <div className="relative w-full h-[250px] md:h-[400px] lg:h-[480px] border border-black/15 bg-[#F6F6F5]">
                    <Image
                        src={image}
                        alt={title}
                        fill
                        className="object-cover"
                    />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 mt-10 gap-8">
                    <div className="w-full p-6 bg-[#F6F6F5] border border-black/15 flex flex-col items-center text-center h-fit">
                        <IoPersonCircle className="w-14 h-14 text-[#404040]" />
                        <h2 className="text-lg font-bold text-black mt-3">{author}</h2>
                        {position && <p className="text-xs font-medium uppercase tracking-wider text-[#595959] mt-1">{position}</p>}
                        {blogItem.authorLinkedin && isSafeUrl(blogItem.authorLinkedin) && (
                            <a
                                href={blogItem.authorLinkedin}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="mt-4 px-4 py-2 bg-black text-white text-xs font-bold uppercase tracking-wider hover:bg-[#DD846E] hover:text-black transition-colors"
                            >
                                LinkedIn Profile
                            </a>
                        )}
                    </div>
                    <div className="md:col-span-2 text-[#404040] whitespace-pre-line leading-relaxed text-base">
                        <p>{bodyContent}</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

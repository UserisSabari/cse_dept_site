'use client';
import React, { useState } from 'react';
import { MdKeyboardArrowDown } from 'react-icons/md';

export default function ExpandableCards({ title, stories = [] }) {
    const [isExpanded, setIsExpanded] = useState(true);

    if (!Array.isArray(stories) || stories.length === 0) {
        return null;
    }

    return (
        <div className="container max-w-7xl mx-auto px-4 md:px-8 py-6">
            <div className="border border-black bg-[#F6F6F5] p-5 md:p-6">
                <button
                    type="button"
                    onClick={() => setIsExpanded((prev) => !prev)}
                    className="w-full flex items-center justify-between text-left"
                    aria-expanded={isExpanded}
                >
                    <div className="flex items-end">
                        <span className="w-3 h-3 bg-black mb-2 mr-3 shrink-0" />
                        <h2 className="font-bebasneue text-2xl md:text-4xl uppercase tracking-wide text-black">
                            . {title}
                        </h2>
                    </div>
                    <MdKeyboardArrowDown
                        className={`w-7 h-7 text-black transition-transform duration-300 ${
                            isExpanded ? 'rotate-180' : ''
                        }`}
                    />
                </button>

                {isExpanded && (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6 pt-6 border-t border-black/15">
                        {stories.map((story, idx) => {
                            const heading = story.title || story.person || story.name;
                            const body =
                                story.description ||
                                (story.title ? story.person : `${story.personType === 'alumni' ? 'Alumni' : 'Student'} Achiever`);
                            const badge = story.batch || story.year;
                            return (
                                <div
                                    key={story._id || idx}
                                    className="border border-black bg-white p-5 flex flex-col justify-between hover:border-[#DD846E] transition-colors"
                                >
                                    <div>
                                        <h3 className="font-bebasneue text-2xl tracking-wide uppercase text-black">
                                            {heading}
                                        </h3>
                                        {body && (
                                            <p className="text-sm text-[#404040] mt-2 leading-relaxed">
                                                {body}
                                            </p>
                                        )}
                                    </div>
                                    {(story.name || badge) && (
                                        <div className="mt-4 pt-3 border-t border-black/15 text-xs font-bold uppercase tracking-wider text-black">
                                            {story.name}
                                            {badge && (
                                                <span className="block text-[#595959] font-normal mt-0.5">
                                                    {badge}
                                                </span>
                                            )}
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>
        </div>
    );
}

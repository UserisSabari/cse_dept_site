import ColoredSection from '../../../components/ColoredSection';
import AchieversClient from '@/components/achievement/AchieversClient';
import AchieversHorizontalScrollCarousel from '@/components/achievement/AchieversHorizontalScroll';
import ExpandableCards from './ExpandableCards';
import { getTopperList } from '@/actions/topper.action';
import { getSuccessStories } from '@/actions/successstory.action';

export const revalidate = 3600;

export default async function Page() {
    const [toppers, stories] = await Promise.all([
        getTopperList(),
        getSuccessStories().catch(() => []),
    ]);

    const byCategory = toppers.reduce((acc, t) => {
        const cat = t.category || 'Other';
        if (!acc[cat]) acc[cat] = [];
        acc[cat].push(t);
        return acc;
    }, {});

    return (
        <div className="bg-white text-black">
            <ColoredSection color="BLACK" className="bg-white border-b-2 border-black">
                <div className="container max-w-7xl mx-auto px-4 md:px-8 pt-28 pb-10">
                    <div className="flex items-end mb-3">
                        <span className="w-3.5 h-3.5 bg-black mb-3 mr-3 shrink-0" />
                        <h1 className="font-bebasneue text-[44px] md:text-[60px] leading-none uppercase tracking-wide text-black">
                            Achievements
                        </h1>
                    </div>
                    <p className="text-neutral-700 text-sm md:text-base max-w-2xl">
                        Academic rank holders, GATE qualifiers, student success stories, and departmental accolades at CSE GEC Palakkad.
                    </p>
                </div>
            </ColoredSection>

            <ColoredSection color="BLACK">
                <AchieversClient byCategory={byCategory} />
                {Array.isArray(stories) && stories.length > 0 && (
                    <ExpandableCards title="SUCCESS STORIES" stories={stories} />
                )}
            </ColoredSection>

            <ColoredSection color="WHITE">
                <AchieversHorizontalScrollCarousel />
            </ColoredSection>
        </div>
    );
}

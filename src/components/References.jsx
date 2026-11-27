'use client';
import { gsap } from 'gsap';
import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ColoredSection from './ColoredSection';
import Link from 'next/link';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function References() {
  const imag = [
    {
      org: '/images/1.jpg',
      hvr: '/images/1h.svg',
      link: 'https://gecskp.ac.in',
      label: 'GEC Palakkad Official Website',
    },
    {
      org: '/images/2.jpg',
      hvr: '/images/2h.svg',
      link: 'https://digipay.dtekerala.gov.in',
      label: 'DTE Kerala Digipay Portal',
    },
    {
      org: '/images/3.jpg',
      hvr: '/images/3h.svg',
      link: 'https://ktu.edu.in/',
      label: 'APJ Abdul Kalam Technological University',
    },
    {
      org: '/images/4.png',
      hvr: '/images/4h.png',
      link: 'https://www.ktunotes.in/ktu-2019-scheme-question-papers/',
      label: 'KTU Question Papers',
    },
    {
      org: '/images/5.jpg',
      hvr: '/images/5h.svg',
      link: 'https://ktu.edu.in/academics/scheme',
      label: 'KTU Academic Schemes',
    },
    {
      org: '/images/6.jpg',
      hvr: '/images/6h.svg',
      link: 'https://ktu.edu.in/academics/calendar',
      label: 'KTU Academic Calendar',
    },
    {
      org: '/images/7.jpg',
      hvr: '/images/7h.svg',
      link: 'https://app.ktu.edu.in/login.htm',
      label: 'KTU Student & Faculty Portal',
    },
    {
      org: '/images/8.jpg',
      hvr: '/images/8h.svg',
      link: 'https://gecskp.etlab.in/',
      label: 'GECSKP Etlab Campus Portal',
    },
    {
      org: '/images/9.jpg',
      hvr: '/images/9h.svg',
      link: 'https://gecskp.ac.in/library',
      label: 'GECSKP Central Library',
    },
  ];

  const comp = useRef(null);
  const animatedRef = useRef(null);
  const item1 = useRef(null);
  const item2 = useRef(null);
  const item3 = useRef(null);

  useGSAP(
    () => {
      if (!comp.current || !animatedRef.current) return;

      gsap.from(comp.current, {
        scrollTrigger: {
          trigger: animatedRef.current,
          start: 'top 85%',
        },
        x: -80,
        opacity: 0,
        duration: 1.2,
        ease: 'power2.out',
      });

      const cards = [item1.current, item2.current, item3.current].filter(Boolean);
      if (cards.length > 0) {
        gsap.from(cards, {
          scrollTrigger: {
            trigger: animatedRef.current,
            start: 'top 80%',
          },
          y: 24,
          opacity: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power2.out',
        });
      }
    },
    { scope: animatedRef }
  );

  return (
    <ColoredSection color="BLACK">
      <div
        className="text-black lg:max-w-screen overflow-x-hidden md:mt-24 md:pb-16 relative"
        ref={animatedRef}
      >
        <div className="lg:flex-row flex flex-col-reverse lg:px-10 xl:px-20 justify-between items-start gap-12">
          {/* Left Column: .REFERENCES 3x3 Grid */}
          <div className="lg:flex-none flex flex-col justify-center items-center w-full lg:w-auto">
            <h2 className="self-start lg:block lg:px-0 px-10 font-bold mt-[1rem] mb-[1rem] font-bebasneue text-[42px] sm:text-[56px]">
              .REFERENCES
            </h2>
            <div
              ref={comp}
              className="grid lg:grid-cols-[repeat(3,150px)] lg:grid-rows-[repeat(3,150px)] grid-cols-[repeat(3,30%)] grid-rows-[repeat(3,100px)] md:grid-rows-[repeat(3,150px)] gap-5 sm:gap-6 grid-flow-row lg:w-min w-full px-6 sm:px-10 lg:px-0 justify-center"
            >
              {imag.map((sr, index) => (
                <a
                  key={index}
                  href={sr.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={sr.label}
                  className="items relative flex justify-center items-center border border-transparent lg:hover:border-[#DD846E] transition-all overflow-hidden"
                >
                  <img
                    className="absolute h-full inset-0 w-full object-contain"
                    src={sr.hvr}
                    alt={sr.label}
                  />
                  <img
                    className="absolute inset-0 h-full w-full object-contain opacity-100 hover:duration-500 transition-all lg:hover:opacity-0"
                    src={sr.org}
                    alt={sr.label}
                  />
                </a>
              ))}
            </div>
          </div>

          {/* Right Column: .NEW POSTS Cards */}
          <div className="lg:w-[60%] px-5 lg:px-0 w-full">
            <div className="flex lg:justify-end">
              <h2 className="text-[42px] sm:text-[56px] font-bebasneue mt-[1rem] mb-[1rem] font-bold">
                .NEW POSTS
              </h2>
            </div>
            <div className="flex gap-[2rem] w-full">
              <div className="w-full">
                <div className="flex flex-row flex-wrap lg:flex-nowrap gap-3 sm:gap-4 lg:w-auto justify-center w-full">
                  {/* Highlight 1 */}
                  <div
                    ref={item1}
                    className="group lg:basis-auto basis-full relative lg:h-[480px] h-[340px] lg:w-[28rem] lg:hover:w-[42rem] w-full overflow-hidden transition-all duration-700 border border-black/15"
                  >
                    <div className="absolute bg-gradient-to-b from-black/70 to-transparent inset-x-0 z-1 w-full h-[50%]" />
                    <div className="absolute bg-gradient-to-t from-black/75 to-transparent inset-x-0 bottom-0 z-1 w-full h-[50%]" />
                    <img
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      src="/blog/image1.jpeg"
                      alt="Department Events"
                    />
                    <div className="absolute inset-0 p-6 flex flex-col justify-between z-10">
                      <p className="text-white font-bebasneue tracking-wide uppercase text-3xl sm:text-4xl">
                        Department Events
                      </p>
                      <div>
                        <Link
                          href="/activity/events"
                          className="mt-2 inline-flex items-center gap-3 bg-black text-white hover:bg-[#DD846E] hover:text-black border border-white font-montserrat font-semibold px-4 py-2 transition-all duration-300 text-xs uppercase tracking-wider"
                        >
                          EXPLORE EVENTS
                          <span className="transition-transform group-hover:translate-x-1">→</span>
                        </Link>
                      </div>
                    </div>
                  </div>

                  {/* Highlight 2 */}
                  <div
                    ref={item2}
                    className="group lg:basis-auto basis-1/2 lg:hover:w-[42rem] relative lg:h-[480px] h-[340px] min-w-[47%] lg:w-[19rem] lg:min-w-min overflow-hidden transition-all duration-700 border border-black/15"
                  >
                    <div className="absolute bg-gradient-to-b from-black/70 to-transparent inset-x-0 z-1 w-full h-[50%]" />
                    <div className="absolute bg-gradient-to-t from-black/75 to-transparent inset-x-0 bottom-0 z-1 w-full h-[50%]" />
                    <img
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      src="/blog/image2.jpeg"
                      alt="Magazines & Reports"
                    />
                    <div className="absolute inset-0 p-6 flex flex-col justify-between z-10">
                      <p className="text-white font-bebasneue tracking-wide uppercase text-3xl sm:text-4xl">
                        Magazines &amp; Reports
                      </p>
                      <div>
                        <Link
                          href="/activity/magazine"
                          className="mt-2 inline-flex items-center gap-3 bg-black text-white hover:bg-[#DD846E] hover:text-black border border-white font-montserrat font-semibold px-4 py-2 transition-all duration-300 text-xs uppercase tracking-wider"
                        >
                          READ ISSUES
                          <span className="transition-transform group-hover:translate-x-1">→</span>
                        </Link>
                      </div>
                    </div>
                  </div>

                  {/* Highlight 3 */}
                  <div
                    ref={item3}
                    className="group lg:basis-auto basis-1/2 lg:hover:w-[42rem] relative lg:h-[480px] h-[340px] min-w-[47%] lg:w-[19rem] lg:min-w-min overflow-hidden transition-all duration-700 border border-black/15"
                  >
                    <div className="absolute bg-gradient-to-b from-black/70 to-transparent inset-x-0 z-1 w-full h-[50%]" />
                    <div className="absolute bg-gradient-to-t from-black/75 to-transparent inset-x-0 bottom-0 z-1 w-full h-[50%]" />
                    <img
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      src="/blog/image3.jpeg"
                      alt="Student Communities"
                    />
                    <div className="absolute inset-0 p-6 flex flex-col justify-between z-10">
                      <p className="text-white font-bebasneue tracking-wide uppercase text-3xl sm:text-4xl">
                        Student Communities
                      </p>
                      <div>
                        <Link
                          href="/activity/student_gp"
                          className="mt-2 inline-flex items-center gap-3 bg-black text-white hover:bg-[#DD846E] hover:text-black border border-white font-montserrat font-semibold px-4 py-2 transition-all duration-300 text-xs uppercase tracking-wider"
                        >
                          VIEW CLUBS
                          <span className="transition-transform group-hover:translate-x-1">→</span>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ColoredSection>
  );
}

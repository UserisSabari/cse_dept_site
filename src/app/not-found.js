'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { FaAngleRight, FaArrowRightLong } from 'react-icons/fa6';

export default function Page() {
    const [showDinoGame, setShowDinoGame] = useState(false);

    useEffect(() => {
        if (document.querySelector('script[src="/dino-files/index.js"]')) return;
        const script = document.createElement('script');
        script.src = '/dino-files/index.js';
        script.type = 'module';
        document.body.appendChild(script);
        return () => {
            script.remove();
        };
    }, []);

    const handleClick = () => {
        setShowDinoGame(true);
    };

    return (
        <div
            className={`relative h-screen flex items-center justify-center ${
                showDinoGame ? 'bg-white' : 'bg-black'
            }`}
        >
            {showDinoGame ? (
                <div className="flex flex-col items-center justify-center z-50">
                    <img
                        src="/errors/error-computer-white.png"
                        alt="Computer Image"
                        className="w-[206px] h-[200px] md:h-[320px] md:w-[330px] object-contain"
                    />
                    <div className="divider mt-28 md:mt-4 invisible md:visible w-[100px] h-[2px] bg-black my-10 md:my-5"></div>
                    <Link
                        href="/"
                        className="flex justify-center md:justify-start items-center group transition-all duration-300 ease-in-out hover:-translate-x-2"
                    >
                        <span className="text-base md:text-xl text-neutral-600 font-light mr-3">
                            GO TO
                        </span>
                        <span className="text-base md:text-xl font-medium text-black inline-flex items-center">
                            HOME
                            <span className="inline-flex items-center justify-center ml-2">
                                <FaAngleRight className="group-hover:hidden" />
                                <FaArrowRightLong className="hidden group-hover:inline-flex" />
                            </span>
                        </span>
                    </Link>
                </div>
            ) : (
                <div className="w-full flex flex-col-reverse md:flex-row justify-center items-center text-center md:text-left text-white">
                    <div className=" flex flex-col items-center justify-center">
                        <h1 className="md:text-4xl xl:text-6xl text-xl font-bold">
                            &apos;404 ERROR&apos;
                        </h1>
                        <p className="text-gray-400 text-base xl:text-lg font-light mt-4">
                            This is not the page you&apos;re looking for
                        </p>
                        <Link
                            href="/"
                            className="flex justify-center md:mt-6 mt-4 items-center group transition-all duration-300 ease-in-out hover:-translate-x-2"
                        >
                            <span className="text-lg md:text-xl text-gray-300 font-light mr-3">
                                GO TO
                            </span>
                            <span className="text-lg md:text-xl font-medium text-white inline-flex items-center">
                                HOME
                                <span className="inline-flex items-center justify-center ml-2">
                                    <FaAngleRight className="group-hover:hidden" />
                                    <FaArrowRightLong className="hidden group-hover:inline-flex" />
                                </span>
                            </span>
                        </Link>
                    </div>
                    <div className="divider md:w-[2px] md:h-[100px] h-[2px] w-[100px] bg-white md:mx-10 xl:mx-20 my-10"></div>
                    <button
                        type="button"
                        aria-label="Play offline Dino mini-game"
                        className="image-container mt-2 md:mt-8 md:ml-5 relative group bg-transparent border-0 p-0 text-left"
                        onClick={handleClick}
                    >
                        <img
                            src="/errors/error-computer.png"
                            alt="Computer Image"
                            className="w-[206px] h-[200px] md:h-[320px] md:w-[330px]  object-contain"
                        />
                        <img
                            src="/errors/error-cse.png"
                            alt="CSE logo"
                            className="w-[102px] h-[57px] md:w-[165px] md:h-[92px] cursor-pointer z-50 absolute left-[45px] top-[24px] md:left-[70px] md:top-[35px] group-hover:hidden transition-all duration-300 ease-in-out"
                        />
                        <img
                            src="/errors/error-cse-hover.png"
                            alt="CSE logo"
                            className="w-[102px] h-[57px] md:w-[165px] md:h-[92px] cursor-pointer z-50 absolute left-[45px] top-[24px] md:left-[70px] md:top-[35px] hidden transition-all duration-300 ease-in-out group-hover:block"
                        />
                        <img
                            src="/errors/error-cap.png"
                            alt="Cap Image"
                            className="w-[33px] h-[23px] md:w-[48px] md:h-[38px] z-50 absolute left-[44px] top-[40px] md:left-[73px] md:top-[43px] opacity-100 md:opacity-0 transition-all duration-300 ease-in-out transform -translate-y-3 group-hover:opacity-100 group-hover:translate-y-0"
                        />
                    </button>
                </div>
            )}
            <div
                id="canvas-container"
                className={`flex absolute md:bottom-5 bottom-[120px] items-center justify-center w-full border-2 ${
                    showDinoGame ? 'z-0' : '-z-10'
                }`}
            >
                <canvas id="game" />
            </div>
        </div>
    );
}

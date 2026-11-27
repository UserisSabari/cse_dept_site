'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import { FaArrowRightLong } from 'react-icons/fa6';
import { MdOutlineArrowOutward } from 'react-icons/md';
import { RiInstagramFill } from 'react-icons/ri';
import { IoLogoLinkedin } from 'react-icons/io';
import ColoredSection from './ColoredSection';
import emailjs from '@emailjs/browser';
import { useToast } from '@/hooks/use-toast';

const routes = [
    {
        name: 'HOME',
        urlPath: '/',
    },
    {
        name: 'ABOUT US',
        urlPath: '/aboutus',
    },
    {
        name: 'ACADEMICS',
        urlPath: '/academics',
    },
    {
        name: 'PEOPLE',
        urlPath: '/people',
    },
    {
        name: 'PLACEMENTS',
        urlPath: '/placements',
    },
    {
        name: 'ACTIVITIES',
        urlPath: '/activity',
    },
    {
        name: 'ACHIEVEMENTS',
        urlPath: '/achievement',
    },
    {
        name: 'GALLERY',
        urlPath: '/gallery',
    },
];

const Footer = () => {
    const currentYear = new Date().getFullYear();
    const [hoveredIndex, setHoveredIndex] = useState(null);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: '',
    });
    const [isLoading, setIsLoading] = useState(false);
    const { toast } = useToast();

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData((prevState) => ({
            ...prevState,
            [name]: value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);

        const name = formData.name.trim();
        const email = formData.email.trim();
        const subject = formData.subject.trim();
        const message = formData.message.trim();

        // Validate required fields
        if (!name || !email || !subject || !message) {
            toast({
                title: 'Error',
                description: 'Please fill in all fields',
                variant: 'destructive',
            });
            setIsLoading(false);
            return;
        }

        // Validate email format
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!re.test(email)) {
            toast({
                title: 'Error',
                description: 'Please enter a valid email address',
                variant: 'destructive',
            });
            setIsLoading(false);
            return;
        }

        const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
        const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
        const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

        if (!serviceId || !templateId || !publicKey) {
            toast({
                title: 'Contact form unavailable',
                description: 'Please email csehod@gecskp.ac.in directly.',
                variant: 'destructive',
            });
            setIsLoading(false);
            return;
        }

        const templateParams = {
            from_name: name,
            from_email: email,
            to_name: 'cse website',
            from_subject: subject,
            message: message,
        };

        try {
            await emailjs.send(serviceId, templateId, templateParams, publicKey);
            toast({
                title: 'Success',
                description: 'Message sent successfully!',
            });
            setFormData({ name: '', email: '', subject: '', message: '' });
        } catch {
            toast({
                title: 'Error',
                description: 'Failed to send message, please try again.',
                variant: 'destructive',
            });
        } finally {
            setIsLoading(false);
        }
    };

    const handleMouseEnter = (index) => {
        setHoveredIndex(index);
    };

    const handleMouseLeave = () => {
        setHoveredIndex(null);
    };

    const squareBlock = (index) =>
        `w-3 h-3 ${
            hoveredIndex === index ? 'bg-black' : 'bg-white'
        } mb-1.5`;
    return (
        <ColoredSection color="BLACK">
            <footer className="container mx-auto flex flex-col sm:flex-row justify-between gap-10 px-6 md:px-12 py-10 pb-12 bg-white text-black border-t border-black/15">
                <div className="flex-1 mb-4 sm:mb-0">
                    <form
                        id="contact-us"
                        onSubmit={handleSubmit}
                        className="mb-4"
                    >
                        <h3 className="text-xl font-bebasneue tracking-wide mb-3 text-neutral-700">
                            SEND YOUR MESSAGES
                        </h3>
                        {[
                            {
                                name: 'name',
                                placeholder: 'YOUR NAME *',
                                type: 'text',
                                label: 'Your Name',
                            },
                            {
                                name: 'email',
                                placeholder: 'YOUR MAIL *',
                                type: 'email',
                                label: 'Your Email',
                            },
                            {
                                name: 'subject',
                                placeholder: 'SUBJECT *',
                                type: 'text',
                                label: 'Subject',
                            },
                        ].map((field) => (
                            <div key={field.name} className="mb-2 max-w-md">
                                <label htmlFor={`footer-${field.name}`} className="sr-only">
                                    {field.label}
                                </label>
                                <input
                                    id={`footer-${field.name}`}
                                    className="p-2 border-b-2 border-black/50 focus:border-black w-full bg-transparent outline-none text-sm"
                                    type={field.type}
                                    name={field.name}
                                    placeholder={field.placeholder}
                                    value={formData[field.name]}
                                    onChange={handleInputChange}
                                    required
                                />
                            </div>
                        ))}
                        <div className="mb-2 max-w-md">
                            <label htmlFor="footer-message" className="sr-only">
                                Message
                            </label>
                            <textarea
                                id="footer-message"
                                rows={2}
                                className="p-2 border-b-2 border-black/50 focus:border-black w-full bg-transparent outline-none text-sm resize-y"
                                name="message"
                                placeholder="MESSAGE *"
                                value={formData.message}
                                onChange={handleInputChange}
                                required
                            />
                        </div>
                        <button
                            type="submit"
                            className="inline-flex items-center group bg-black hover:bg-white text-white hover:text-black text-md border-2 border-black p-1 mt-4 transition-all duration-300 ease-in-out transform hover:pr-3"
                            disabled={isLoading}
                        >
                            {isLoading ? (
                                <>
                                    SENDING...
                                    <span className="ml-2 animate-spin">
                                        &#9696;
                                    </span>
                                </>
                            ) : (
                                <>
                                    SEND
                                    <span className="inline-flex items-center justify-center ml-1 w-auto h-auto transform group-hover:translate-x-2 transition-all duration-300 ease-in-out">
                                        <MdOutlineArrowOutward className="group-hover:hidden text-white transition-all duration-300 ease-in-out" />
                                        <FaArrowRightLong className="hidden group-hover:inline-flex text-black transition-all duration-300 ease-in-out" />
                                    </span>
                                </>
                            )}
                        </button>
                    </form>
                    <p
                        className="text-[#656565] hidden sm:block"
                        suppressHydrationWarning
                    >
                        © {currentYear} CSE ASSOCIATION
                    </p>
                </div>

                <div className="flex-1 flex flex-col justify-between">
                    <div>
                        <h3 className="text-xl font-bebasneue tracking-wide mb-3 text-neutral-700">
                            QUICK LINKS
                        </h3>

                        <div className="grid grid-cols-2 gap-x-8 gap-y-1 font-bebasneue">
                            {routes.map((eachRoute, index) => (
                                <div
                                    key={eachRoute.urlPath}
                                    className="flex items-center"
                                    onMouseEnter={() => handleMouseEnter(index)}
                                    onMouseLeave={handleMouseLeave}
                                >
                                    <div className={squareBlock(index)}></div>
                                    <Link
                                        className="text-base block text-neutral-700 hover:text-[#DD846E] transition-colors min-w-[7.5rem] mb-1 ml-2"
                                        href={eachRoute.urlPath}
                                    >
                                        {eachRoute.name}
                                    </Link>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="flex flex-col mt-8 pt-4 border-t border-black/15">
                        <p
                            className="text-neutral-600 text-xs block sm:hidden mb-2"
                            suppressHydrationWarning
                        >
                            © {currentYear} CSE ASSOCIATION
                        </p>
                        <div className="flex items-center justify-between gap-4 w-full">
                            <div className="text-neutral-600 text-xs">
                                <p>
                                    DESIGN AND POWERED BY{' '}
                                    <Link
                                        className="underline font-bold text-black hover:text-[#DD846E] transition-colors"
                                        href="/developers"
                                    >
                                        CSE STUDENTS
                                    </Link>{' '}
                                </p>
                                <p>
                                    NOT OFFICIALLY AFFILIATED TO CSE DEPARTMENT
                                    OF GEC PALAKKAD.
                                </p>
                            </div>
                            <div className="flex items-center gap-3 shrink-0">
                                <a
                                    href="https://www.instagram.com/cse_gecpkd/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="CSE Instagram"
                                >
                                    <RiInstagramFill className="text-neutral-700 w-5 h-5 hover:text-[#DD846E] transition-colors cursor-pointer" />
                                </a>
                                <a
                                    href="https://www.linkedin.com/company/csegecskp/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="CSE LinkedIn"
                                >
                                    <IoLogoLinkedin className="text-neutral-700 w-5 h-5 hover:text-[#DD846E] transition-colors cursor-pointer" />
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </footer>
        </ColoredSection>
    );
};

export default Footer;

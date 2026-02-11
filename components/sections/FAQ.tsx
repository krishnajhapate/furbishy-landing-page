'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/Button';

const faqs = [
    {
        question: 'What is the typical timeline for a ₹30L+ project?',
        answer: 'For projects in the ₹30L+ range, our typical timeline is 4-6 months from design approval to handover. This includes civil work, furniture manufacturing, and installation. We provide a detailed project schedule during the consultation phase and maintain transparency with regular updates.',
    },
    {
        question: 'Do you handle civil work or only interiors?',
        answer: 'Yes, we provide truly end-to-end services. Furbishy manages everything from civil renovations (false ceilings, electrical, plumbing, flooring) to custom furniture, lighting, and decor. You work with a single team, avoiding the hassle of coordinating multiple vendors.',
    },
    {
        question: 'How are you different from other interior designers?',
        answer: 'Unlike template-driven designers, we create 100% bespoke interiors tailored to your lifestyle. Our differentiators include: (1) End-to-end execution including civil work, (2) Physical experience centers to preview materials, (3) Featured 4x in Architectural Digest, (4) 1-year workmanship warranty, and (5) Dedicated project manager for every client.',
    },
    {
        question: 'Which areas do you serve?',
        answer: 'We primarily serve Bangalore and Hyderabad, with a strong presence in areas like Whitefield, Koramangala, HSR Layout (Bangalore) and Jubilee Hills, Banjara Hills, Gachibowli (Hyderabad). For exceptional projects, we also take on select assignments in other major metros.',
    },
    {
        question: 'What is included in the complimentary consultation?',
        answer: 'Your free consultation includes: (1) A detailed discussion of your vision and requirements, (2) Budget and timeline planning, (3) Tour of our experience centers (Bangalore/Hyderabad), (4) Initial design direction and mood board, and (5) Transparent pricing with no hidden costs. There is absolutely no obligation after the consultation.',
    },
    {
        question: 'Do you work with budgets under ₹30L?',
        answer: 'While we specialize in luxury projects starting at ₹30L, we occasionally take on smaller projects for existing clients or unique spaces. We recommend booking a consultation to discuss your specific requirements and see if we are the right fit.',
    },
];

export const FAQ: React.FC = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const toggleFAQ = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    const scrollToForm = () => {
        document.getElementById('lead-form')?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <section className="py-20 bg-neutral-100">
            <div className="container mx-auto px-4">
                <div className="max-w-4xl mx-auto">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-tenor text-neutral-800 mb-4">
                            Frequently Asked Questions
                        </h2>
                        <p className="text-lg text-neutral-600">
                            Everything you need to know about working with Furbishy
                        </p>
                    </div>

                    <div className="space-y-4">
                        {faqs.map((faq, index) => (
                            <div
                                key={index}
                                className="bg-white rounded-lg shadow-md overflow-hidden"
                            >
                                <button
                                    onClick={() => toggleFAQ(index)}
                                    className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 hover:bg-neutral-50"
                                    aria-expanded={openIndex === index}
                                >
                                    <span className="font-medium text-lg text-neutral-800">
                                        {faq.question}
                                    </span>
                                    <svg
                                        className={`w-6 h-6 text-primary flex-shrink-0 transition-transform ${openIndex === index ? 'rotate-180' : ''}`}
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                    </svg>
                                </button>

                                {openIndex === index && (
                                    <div className="px-6 pb-5 text-neutral-600 leading-relaxed">
                                        {faq.answer}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>

                    {/* CTA Button */}
                    <div className="text-center mt-12">
                        <Button
                            onClick={scrollToForm}
                            size="lg"
                            className="text-lg px-10 py-6"
                        >
                            Book My Free Consultation
                        </Button>
                    </div>
                </div>
            </div>
        </section>
    );
};

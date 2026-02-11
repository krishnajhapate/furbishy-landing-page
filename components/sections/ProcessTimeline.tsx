'use client';

import React from 'react';
import { Button } from '@/components/ui/Button';

const steps = [
    {
        number: '01',
        icon: (
            <svg className="w-16 h-16 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
        ),
        title: 'Complimentary Consultation',
        description: 'We understand your vision, lifestyle, and budget. Visit our experience centers or schedule a home visit.',
    },
    {
        number: '02',
        icon: (
            <svg className="w-16 h-16 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
            </svg>
        ),
        title: 'Bespoke Design Creation',
        description: 'Our design experts craft a personalized plan with 3D visualizations, tailored specifically to your space and style.',
    },
    {
        number: '03',
        icon: (
            <svg className="w-16 h-16 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
        ),
        title: 'Flawless Execution',
        description: 'From civil work to furniture installation, we manage every detail with precision and transparency. Regular updates keep you informed.',
    },
    {
        number: '04',
        icon: (
            <svg className="w-16 h-16 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
            </svg>
        ),
        title: 'Dream Home Handover',
        description: 'Walk into a fully furnished, move-in-ready home. We provide complete documentation and a 1-year warranty on workmanship.',
    },
];

export const ProcessTimeline: React.FC = () => {
    const scrollToForm = () => {
        document.getElementById('lead-form')?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <section className="py-28 bg-neutral-100 relative">
            <div className="container mx-auto px-4">
                {/* Header */}
                <div className="text-center mb-24">
                    <div className="inline-block mb-6">
                        <div className="w-16 h-0.5 bg-primary mx-auto mb-6" />
                    </div>
                    <h2 className="text-5xl md:text-6xl lg:text-7xl font-serif text-neutral-800 mb-8 font-light leading-tight">
                        Your Journey to a Dream Home
                    </h2>
                    <p className="text-xl md:text-2xl text-neutral-600 font-light">
                        A proven 4-step process for seamless luxury interiors
                    </p>
                </div>

                <div className="max-w-6xl mx-auto">
                    {/* Desktop: Horizontal Timeline */}
                    <div className="hidden lg:grid lg:grid-cols-4 gap-10">
                        {steps.map((step, index) => (
                            <div key={index} className="text-center group">
                                <div className="mb-8">
                                    <div className="w-36 h-36 mx-auto rounded-full bg-primary flex items-center justify-center relative shadow-xl group-hover:scale-110 transition-transform duration-500">
                                        <div className="absolute -top-5 -right-5 w-16 h-16 bg-white border-4 border-primary rounded-full flex items-center justify-center text-primary text-xl font-bold">
                                            {step.number}
                                        </div>
                                        {step.icon}
                                    </div>
                                </div>
                                <h3 className="text-2xl font-serif text-neutral-800 mb-4 font-normal">
                                    {step.title}
                                </h3>
                                {/* Burgundy Divider */}
                                <div className="w-10 h-0.5 bg-primary/40 mx-auto mb-4" />
                                <p className="text-neutral-600 leading-relaxed font-light">
                                    {step.description}
                                </p>
                            </div>
                        ))}
                    </div>

                    {/* Mobile: Vertical Timeline */}
                    <div className="lg:hidden space-y-10">
                        {steps.map((step, index) => (
                            <div key={index} className="flex gap-6">
                                <div className="flex-shrink-0">
                                    <div className="w-24 h-24 rounded-full bg-primary flex items-center justify-center relative shadow-xl">
                                        <div className="absolute -top-3 -right-3 w-12 h-12 bg-white border-4 border-primary rounded-full flex items-center justify-center text-primary text-base font-bold">
                                            {step.number}
                                        </div>
                                        <div className="scale-75">
                                            {step.icon}
                                        </div>
                                    </div>
                                </div>
                                <div className="flex-1 pt-2">
                                    <h3 className="text-2xl font-serif text-neutral-800 mb-3 font-normal">
                                        {step.title}
                                    </h3>
                                    <div className="w-10 h-0.5 bg-primary/40 mb-3" />
                                    <p className="text-neutral-600 leading-relaxed font-light">
                                        {step.description}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* CTA Button */}
                <div className="text-center mt-16">
                    <Button
                        onClick={scrollToForm}
                        size="lg"
                        className="text-lg px-10 py-6"
                    >
                        Book My Free Consultation
                    </Button>
                </div>
            </div>
        </section>
    );
};

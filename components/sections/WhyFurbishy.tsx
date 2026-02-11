'use client';

import React from 'react';
import { Button } from '@/components/ui/Button';

const differentiators = [
    {
        icon: (
            <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
        ),
        title: 'Truly End-to-End Service',
        description: 'From civil work to furniture, we handle every detail. No need to coordinate multiple vendors—we are your single point of contact.',
    },
    {
        icon: (
            <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
            </svg>
        ),
        title: 'Bespoke, Not Generic',
        description: 'Every design is crafted exclusively for you. No templates, no shortcuts—just timeless, personalized interiors that reflect your vision.',
    },
    {
        icon: (
            <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
        ),
        title: 'Experience Before You Commit',
        description: 'Visit our luxury experience centers in Bangalore and Hyderabad. Touch materials, see finishes, and envision your dream home.',
    },
    {
        icon: (
            <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
            </svg>
        ),
        title: 'Award-Winning Design Team',
        description: 'Featured 4× in Architectural Digest and recognized by leading publications. Our designs have transformed over 100 luxury homes.',
    },
];

export const WhyFurbishy: React.FC = () => {
    const scrollToForm = () => {
        document.getElementById('lead-form')?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <section className="py-28 bg-neutral-100 relative">

            <div className="container mx-auto px-4">
                {/* Header with Burgundy Accent */}
                <div className="text-center mb-24">
                    <div className="inline-block mb-6">
                        <div className="w-16 h-0.5 bg-primary mx-auto mb-6" />
                    </div>
                    <h2 className="text-5xl md:text-6xl lg:text-7xl font-serif text-neutral-800 mb-8 font-light leading-tight px-4">
                        Why Settle for Ordinary<br className="hidden md:block" />When You Can Have Extraordinary?
                    </h2>
                    <p className="text-xl md:text-2xl text-neutral-600 max-w-3xl mx-auto font-light">
                        Furbishy delivers bespoke luxury that elevates your lifestyle
                    </p>
                </div>

                {/* Features Grid */}
                <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
                    {differentiators.map((item, index) => (
                        <div
                            key={index}
                            className="group relative"
                        >
                            {/* Burgundy Border Card */}
                            <div className="bg-neutral-100 border-2 border-primary/20 rounded-none p-12 h-full hover:border-primary/40 hover:shadow-2xl transition-all duration-500">
                                {/* Icon Container - Burgundy Circle */}
                                <div className="mb-10">
                                    <div className="w-24 h-24 rounded-full bg-primary flex items-center justify-center group-hover:scale-110 transition-transform duration-500 shadow-xl">
                                        {item.icon}
                                    </div>
                                </div>

                                {/* Title */}
                                <h3 className="text-3xl md:text-4xl font-serif text-neutral-800 mb-6 font-normal leading-tight">
                                    {item.title}
                                </h3>

                                {/* Burgundy Divider */}
                                <div className="w-12 h-0.5 bg-primary/30 mb-6" />

                                {/* Description */}
                                <p className="text-neutral-600 leading-relaxed text-lg">
                                    {item.description}
                                </p>
                            </div>
                        </div>
                    ))}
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

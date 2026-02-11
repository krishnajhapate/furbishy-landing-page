'use client';

import React from 'react';
import { Button } from '@/components/ui/Button';

export const Testimonial: React.FC = () => {
    const scrollToForm = () => {
        document.getElementById('lead-form')?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <section className="py-20 bg-neutral-100">
            <div className="container mx-auto px-4">
                <div className="max-w-4xl mx-auto">
                    <div className="flex flex-col md:flex-row items-center gap-8">
                        {/* Client Photo */}
                        <div className="flex-shrink-0">
                            <div className="w-32 h-32 rounded-full bg-primary/90 flex items-center justify-center text-white text-5xl font-tenor">
                                A
                            </div>
                        </div>

                        {/* Quote Content */}
                        <div className="flex-1 text-center md:text-left">
                            {/* 5-Star Rating */}
                            <div className="flex justify-center md:justify-start gap-1 mb-4">
                                {[...Array(5)].map((_, i) => (
                                    <svg key={i} className="w-6 h-6 fill-accent text-primary" viewBox="0 0 20 20">
                                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                    </svg>
                                ))}
                            </div>

                            <blockquote className="text-xl md:text-2xl font-tenor text-neutral-800 mb-6 leading-relaxed">
                                "Furbishy transformed our villa beyond our wildest dreams. Their attention to detail, bespoke approach, and seamless execution made the entire process effortless. Every corner of our home now tells a story of luxury and thoughtful design."
                            </blockquote>

                            <div>
                                <p className="font-medium text-neutral-800 text-lg">
                                    Ananya & Raj Mehta
                                </p>
                                <p className="text-neutral-600">
                                    Villa Amara, Whitefield • ₹45L Project
                                </p>
                            </div>
                        </div>
                    </div>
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
        </section>
    );
};

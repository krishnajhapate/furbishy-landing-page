'use client';

import React from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/Button';

export const FounderCredibility: React.FC = () => {
    const scrollToForm = () => {
        document.getElementById('lead-form')?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <section className="py-28 bg-neutral-100 relative">
            <div className="container mx-auto px-4">
                <div className="max-w-6xl mx-auto">
                    <div className="grid md:grid-cols-2 gap-16 items-center">
                        {/* Left: Photo */}
                        <div>
                            <div className="relative aspect-[3/4] overflow-hidden">
                                <Image
                                    src="https://static.wixstatic.com/media/7b2345_955ce44fcd8945fa99829c070dcc0607~mv2.jpeg"
                                    alt="Tejaswini Pingili - Principal Designer & Founder"
                                    fill
                                    sizes="(max-width: 768px) 100vw, 50vw"
                                    className="object-cover"
                                    priority
                                />
                            </div>
                        </div>

                        {/* Right: Content */}
                        <div>
                            {/* Badge */}
                            <div className="inline-flex items-center gap-2 bg-primary text-white px-5 py-3 rounded-none text-sm mb-8 shadow-lg">
                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                </svg>
                                Featured 4× in Architectural Digest
                            </div>

                            <h2 className="text-4xl md:text-5xl font-serif text-neutral-800 mb-5 font-normal">
                                Meet Tejaswini Pingili
                            </h2>

                            {/* Burgundy Divider */}
                            <div className="w-16 h-0.5 bg-primary mb-8" />

                            <p className="text-xl text-neutral-600 mb-8 font-light">
                                Principal Designer & Founder
                            </p>

                            <div className="space-y-6 text-neutral-700 text-lg font-light leading-relaxed">
                                <p>
                                    With over a decade of experience in luxury interior design, Tejaswini has transformed more than 100 high-end homes across Bangalore and Hyderabad.
                                </p>
                                <p>
                                    Her design philosophy blends timeless elegance with contemporary functionality, creating spaces that are both beautiful and deeply personal. Featured multiple times in Architectural Digest and Elle Decor, her work has set new standards in bespoke interior design.
                                </p>
                                <p>
                                    Under her leadership, Furbishy has become synonymous with thoughtful luxury—where every detail tells a story.
                                </p>
                            </div>

                            {/* CTA Button */}
                            <div className="mt-10">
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
                </div>
            </div>
        </section>
    );
};

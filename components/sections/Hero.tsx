'use client';

import React from 'react';
import { Button } from '@/components/ui/Button';

export const Hero: React.FC = () => {
    const scrollToForm = () => {
        document.getElementById('lead-form')?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <section className="relative min-h-screen bg-primary overflow-hidden">
            {/* Architectural Blueprint Background */}
            <div
                className="absolute inset-0 opacity-[0.08]"
                style={{
                    backgroundImage: 'url(/architectural-bg.png)',
                    backgroundSize: '600px 600px',
                    backgroundRepeat: 'repeat',
                    backgroundPosition: 'center'
                }}
            />

            <div className="container mx-auto px-4 lg:px-8 py-12 lg:py-20 relative">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center min-h-[calc(100vh-6rem)]">

                    {/* Left: Headline & CTA */}
                    <div className="order-2 lg:order-1 text-white space-y-8">
                        {/* Badge */}
                        <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 px-4 py-2 rounded-full text-sm">
                            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                            </svg>
                            <span className="font-medium">Architectural Digest Featured</span>
                        </div>

                        {/* Main Headline */}
                        <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif leading-[1.1] tracking-tight">
                            <span className="block font-light text-white/90 mb-2">Where Luxury</span>
                            <span className="block font-normal">Meets Artistry</span>
                        </h1>

                        {/* Subheadline */}
                        <p className="text-xl md:text-2xl text-white/80 font-light leading-relaxed max-w-xl">
                            Bespoke interior design that transforms high-end villas into timeless masterpieces.
                        </p>

                        {/* Key Points */}
                        <div className="grid sm:grid-cols-2 gap-4 pt-4">
                            <div className="flex items-start gap-3">
                                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-white/20 flex items-center justify-center mt-1">
                                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                </div>
                                <div>
                                    <p className="font-medium text-white">Premium Luxury</p>
                                    <p className="text-sm text-white/70">End-to-end execution</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-3">
                                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-white/20 flex items-center justify-center mt-1">
                                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                </div>
                                <div>
                                    <p className="font-medium text-white">100+ Villas</p>
                                    <p className="text-sm text-white/70">Bangalore & Hyderabad</p>
                                </div>
                            </div>
                        </div>

                        {/* CTA */}
                        <div className="pt-4">
                            <Button
                                onClick={scrollToForm}
                                size="lg"
                                variant="primary"
                                className="text-lg px-10 py-6 bg-white text-primary hover:bg-neutral-100 shadow-2xl font-semibold"
                            >
                                Book Free Design Consultation
                            </Button>
                        </div>
                    </div>

                    {/* Right: VSL Video */}
                    <div className="order-1 lg:order-2">
                        <div className="relative aspect-[4/5] lg:aspect-video">
                            {/* Video Container with elegant frame */}
                            <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm rounded-3xl border border-white/20 shadow-2xl overflow-hidden">
                                {/* Placeholder for VSL */}
                                <div className="absolute inset-0 bg-gradient-to-br from-neutral-900 via-neutral-800 to-neutral-900 flex items-center justify-center">
                                    <div className="text-center px-8">
                                        {/* Play Button */}
                                        <button className="w-20 h-20 rounded-full bg-white/90 hover:bg-white flex items-center justify-center mx-auto mb-6 shadow-2xl transition-all duration-300 hover:scale-110 group">
                                            <svg className="w-8 h-8 text-primary ml-1 group-hover:text-primary-dark transition-colors" fill="currentColor" viewBox="0 0 20 20">
                                                <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                                            </svg>
                                        </button>
                                        <p className="text-white text-lg font-medium mb-2">Watch Our Design Process</p>
                                        <p className="text-neutral-400 text-sm">3-minute transformation tour</p>
                                    </div>
                                </div>
                                {/* Uncomment and add your video URL:
                <video 
                  controls 
                  className="w-full h-full object-cover"
                  poster="https://your-poster-image.jpg"
                >
                  <source src="https://your-vsl-video.mp4" type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
                */}
                            </div>

                            {/* Decorative Elements */}
                            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-white/5 rounded-full blur-3xl" />
                            <div className="absolute -top-6 -left-6 w-32 h-32 bg-white/5 rounded-full blur-3xl" />
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

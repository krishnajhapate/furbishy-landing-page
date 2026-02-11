'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/Button';

const centers = [
    {
        city: 'Bangalore',
        area: 'Koramangala',
        address: '100 Feet Road, Koramangala 4th Block, Bangalore - 560034',
        mapLink: 'https://maps.google.com',
    },
    {
        city: 'Hyderabad',
        area: 'Jubilee Hills',
        address: 'Road No. 36, Jubilee Hills, Hyderabad - 500033',
        mapLink: 'https://maps.google.com',
    },
];

const galleryImages = [
    'https://static.wixstatic.com/media/7b2345_068b608711384817878c3fb01faaccd3~mv2.jpg',
    'https://static.wixstatic.com/media/7b2345_8b1d6197c7e341f09fd4396f4865555f~mv2.jpg',
    'https://static.wixstatic.com/media/7b2345_b85f62ffa71040f2963d55f7668846d4~mv2.jpg',
    'https://static.wixstatic.com/media/7b2345_4965382543484b2aa83a8b8b5e211a98~mv2.jpg',
    'https://static.wixstatic.com/media/7b2345_3557ada846a947688bbd5cc1bd4b9b81~mv2.jpg',
    'https://static.wixstatic.com/media/7b2345_43d62506442048dca80b2b466d7c324a~mv2.jpg',
    'https://static.wixstatic.com/media/7b2345_1cbc2e0978494ca7bf118abc1450386e~mv2.jpg',
    'https://static.wixstatic.com/media/7b2345_d862ca175e30447db4a257609cec08b8~mv2.jpg',
    'https://static.wixstatic.com/media/7b2345_d99c2756cd794978b60c10ea7d5b5bd4~mv2.jpg',
    'https://static.wixstatic.com/media/7b2345_fa6f2037bfbd4b2ba57922e3a70fa407~mv2.jpg',
    'https://static.wixstatic.com/media/7b2345_52978c73556b43da96390e7d315b22a4~mv2.jpg',
    'https://static.wixstatic.com/media/7b2345_22764342c3f746b9b514e0b0bfcfe665~mv2.jpg',
    'https://static.wixstatic.com/media/7b2345_77ae0741bddb4beaa63325435d37d363~mv2.jpg',
    'https://static.wixstatic.com/media/7b2345_ae7659752e3a4a0a96c0f7b66d7779ea~mv2.jpg',
    'https://static.wixstatic.com/media/7b2345_48e41bb8ae614c4eb8bd47c944e5accd~mv2.jpg',
    'https://static.wixstatic.com/media/7b2345_293c6e29220e40068f9a67cb23fd38fd~mv2.jpg',
    'https://static.wixstatic.com/media/7b2345_ec9cf0c7091045e6a23673e5dbc0b6f7~mv2.jpg',
];

export const ExperienceCenters: React.FC = () => {
    const [currentImage, setCurrentImage] = useState(0);

    const nextImage = () => {
        setCurrentImage((prev) => (prev + 1) % galleryImages.length);
    };

    const prevImage = () => {
        setCurrentImage((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);
    };

    return (
        <section className="py-28 bg-neutral-100 relative">
            <div className="container mx-auto px-4">
                <div className="max-w-6xl mx-auto">
                    <div className="grid md:grid-cols-2 gap-16 items-center">
                        {/* Left: Image Carousel */}
                        <div className="relative">
                            <div className="relative aspect-[4/3] overflow-hidden shadow-2xl">
                                <Image
                                    src={galleryImages[currentImage]}
                                    alt={`Experience Center ${currentImage + 1}`}
                                    fill
                                    sizes="(max-width: 768px) 100vw, 50vw"
                                    className="object-cover"
                                    priority={currentImage === 0}
                                />
                            </div>

                            {/* Carousel Controls */}
                            <div className="absolute inset-0 flex items-center justify-between px-4">
                                <button
                                    onClick={prevImage}
                                    className="w-12 h-12 rounded-full bg-white/90 hover:bg-white flex items-center justify-center shadow-xl transition-all duration-300 hover:scale-110"
                                    aria-label="Previous image"
                                >
                                    <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
                                    </svg>
                                </button>
                                <button
                                    onClick={nextImage}
                                    className="w-12 h-12 rounded-full bg-white/90 hover:bg-white flex items-center justify-center shadow-xl transition-all duration-300 hover:scale-110"
                                    aria-label="Next image"
                                >
                                    <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                                    </svg>
                                </button>
                            </div>

                            {/* Image Counter */}
                            <div className="absolute bottom-6 left-0 right-0 flex justify-center">
                                <div className="bg-primary/90 text-white px-5 py-2 rounded-full text-sm font-medium shadow-lg">
                                    {currentImage + 1} / {galleryImages.length}
                                </div>
                            </div>
                        </div>

                        {/* Right: Content */}
                        <div>
                            <div className="inline-block mb-6">
                                <div className="w-16 h-0.5 bg-primary mb-6" />
                            </div>

                            <h2 className="text-4xl md:text-5xl font-serif text-neutral-800 mb-8 font-normal leading-tight">
                                Visit Our Luxury Experience Centers
                            </h2>

                            <p className="text-xl text-neutral-600 mb-10 font-light leading-relaxed">
                                Touch materials, see finishes, and envision your dream home before making any decisions.
                            </p>

                            <div className="space-y-8 mb-10">
                                {centers.map((center, index) => (
                                    <div key={index} className="border-l-4 border-primary pl-6 py-2">
                                        <div className="flex items-start gap-4">
                                            <svg className="w-6 h-6 text-primary flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                            </svg>
                                            <div>
                                                <h3 className="text-2xl font-serif text-neutral-800 mb-2 font-normal">
                                                    {center.city} - {center.area}
                                                </h3>
                                                <p className="text-neutral-600 mb-3 font-light">
                                                    {center.address}
                                                </p>
                                                <a
                                                    href={center.mapLink}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="text-primary hover:text-primary-dark font-medium inline-flex items-center gap-1 transition-colors"
                                                >
                                                    Get Directions
                                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                                    </svg>
                                                </a>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <Button size="lg" className="text-lg px-8">Book Free Design Consultation</Button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

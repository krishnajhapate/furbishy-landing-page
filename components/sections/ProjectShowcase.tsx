'use client';

import React from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/Button';

const projects = [
    {
        id: 1,
        title: 'Villa Amara',
        location: 'Whitefield, Bangalore',
        area: '4,000 sq. ft.',
        description: 'A bold fusion of eclectic and contemporary design, transformed into a modern luxury home with sleek architecture and warm artistic details.',
        image: 'https://static.wixstatic.com/media/7b2345_b743c16bad114930a5e82c188fe2fbfe~mv2.jpg/v1/fill/w_800,h_600,al_c,q_90,enc_avif,quality_auto/BarArea.jpg',
    },
    {
        id: 2,
        title: 'Studio 11',
        location: 'Bengaluru',
        area: '2,250 sq. ft.',
        description: 'Modern industrial duplex with exposed brick, elegant monochrome furnishings, and a perfect balance of casual drama.',
        image: 'https://static.wixstatic.com/media/7b2345_2d7e2496ca2843648c28f57b8ed048d0~mv2.jpg/v1/fill/w_800,h_600,al_c,q_90,enc_avif,quality_auto/living-area.jpg',
    },
    {
        id: 3,
        title: 'Project Asa',
        location: 'Hyderabad',
        area: '3,000 sq. ft.',
        description: 'An urban oasis with stunning textures, a showstopping rust-hued couch, and panoramic views of the city skyline.',
        image: 'https://static.wixstatic.com/media/7b2345_6650d04f64f54f1b85bb1cba4c660b47~mv2.jpg/v1/fill/w_800,h_600,al_c,q_90,enc_avif,quality_auto/living-room.jpg',
    },
];

export const ProjectShowcase: React.FC = () => {
    const scrollToForm = () => {
        document.getElementById('lead-form')?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <section className="py-28 bg-neutral-100 relative">

            <div className="container mx-auto px-4">
                {/* Header with Burgundy Accent */}
                <div className="text-center mb-24">
                    <div className="inline-block mb-6">
                        <div className="w-20 h-0.5 bg-primary mx-auto mb-6" />
                    </div>
                    <h2 className="text-5xl md:text-6xl lg:text-7xl font-serif text-neutral-800 mb-8 font-light leading-tight">
                        Spaces We've Transformed
                    </h2>
                    <p className="text-xl md:text-2xl text-neutral-600 font-light">
                        Award-winning projects that redefine luxury living
                    </p>
                </div>

                {/* Projects Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-7xl mx-auto">
                    {projects.map((project) => (
                        <div
                            key={project.id}
                            className="group bg-primary/5 overflow-hidden  transition-all duration-500"
                        >
                            {/* Image with Burgundy Overlay on Hover */}
                            <div className="relative h-80 overflow-hidden">
                                <Image
                                    src={project.image}
                                    alt={project.title}
                                    fill
                                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                                />
                                {/* Burgundy Overlay on Hover */}
                                <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/10 transition-all duration-500" />
                            </div>

                            {/* Content with Burgundy Accents */}
                            <div className="p-8 relative">
                                {/* Burgundy Top Border */}
                                <div className="absolute top-0 left-8 right-8 h-0.5 bg-primary" />

                                <h3 className="text-3xl font-serif text-neutral-800 mb-3 font-normal mt-4">
                                    {project.title}
                                </h3>

                                <p className="text-base text-primary font-medium mb-4 tracking-wide">
                                    {project.location} • {project.area}
                                </p>

                                <p className="text-neutral-700 leading-relaxed text-lg font-light">
                                    {project.description}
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

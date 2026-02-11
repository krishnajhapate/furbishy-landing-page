'use client';

import React from 'react';

const mediaLogos = [
    { name: 'Architectural Digest', src: 'https://static.wixstatic.com/media/7b2345_7c6fe2c48bcc4dff99e748ec2e79fcda~mv2.png' },
    { name: 'Elle Decor', src: 'https://static.wixstatic.com/media/7b2345_8b94b102b90b434d8d65a5a23ef3083b~mv2.png' },
    { name: 'GoodHomes', src: 'https://static.wixstatic.com/media/7b2345_a39749c3ed484743a72afa255a7477e1~mv2.png' },
    { name: 'Livingetc', src: 'https://static.wixstatic.com/media/7b2345_499302dff90a49fe9ab2e833cb3c2d6f~mv2.png' },
    { name: 'FOAID', src: 'https://static.wixstatic.com/media/7b2345_809afd2863ad44f590e45bd785154c06~mv2.png' },
];

export const TrustBar: React.FC = () => {
    return (
        <section className="bg-neutral-100 py-12">
            <div className="container mx-auto px-4">
                <p className="text-center text-sm text-neutral-800 uppercase tracking-wider mb-8 font-medium">
                    Featured In
                </p>

                <div className="flex flex-wrap justify-center items-center gap-12">
                    {mediaLogos.map((logo, index) => (
                        <div
                            key={index}
                            className="grayscale opacity-70"
                        >
                            <img
                                src={logo.src}
                                alt={logo.name}
                                className="h-12 md:h-16 object-contain"
                            />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

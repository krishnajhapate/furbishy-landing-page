'use client';

import React from 'react';
import { Instagram, Facebook, Mail, Phone, MapPin } from 'lucide-react';
import Image from 'next/image';

export const Footer: React.FC = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-neutral-900 text-neutral-200">
            <div className="container mx-auto px-4 py-16">
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
                    {/* Column 1: Logo & Tagline */}
                    <div>
                        <div className="mb-6">
                            <h3 className="text-2xl font-tenor text-white mb-2">FURBISHY</h3>
                            <p className="text-neutral-400 text-sm">
                                Bespoke Interiors
                            </p>
                        </div>
                        <p className="text-neutral-400 leading-relaxed">
                            Transforming luxury villas into architectural masterpieces with thoughtful, bespoke design.
                        </p>
                    </div>

                    {/* Column 2: Quick Links */}
                    <div>
                        < h4 className="text-lg font-medium text-white mb-6">Quick Links</h4>
                        <ul className="space-y-3">
                            <li>
                                <a href="/about" className="text-neutral-400 hover:text-white transition-colors">
                                    About Us
                                </a>
                            </li>
                            <li>
                                <a href="/projects" className="text-neutral-400 hover:text-white transition-colors">
                                    Our Projects
                                </a>
                            </li>
                            <li>
                                <a href="/process" className="text-neutral-400 hover:text-white transition-colors">
                                    Our Process
                                </a>
                            </li>
                            <li>
                                <a href="/contact" className="text-neutral-400 hover:text-white transition-colors">
                                    Contact Us
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Column 3: Contact Info */}
                    <div>
                        <h4 className="text-lg font-medium text-white mb-6">Contact</h4>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3">
                                <Phone className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                                <div>
                                    <a href="tel:+919876543210" className="text-neutral-400 hover:text-white transition-colors">
                                        +91 98765 43210
                                    </a>
                                </div>
                            </li>
                            <li className="flex items-start gap-3">
                                <Mail className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                                <div>
                                    <a href="mailto:hello@furbishy.com" className="text-neutral-400 hover:text-white transition-colors">
                                        hello@furbishy.com
                                    </a>
                                </div>
                            </li>
                            <li className="flex items-start gap-3">
                                <MapPin className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                                <div>
                                    <p className="text-neutral-400 text-sm">
                                        Bangalore • Hyderabad
                                    </p>
                                </div>
                            </li>
                        </ul>
                    </div>

                    {/* Column 4: Social Media */}
                    <div>
                        <h4 className="text-lg font-medium text-white mb-6">Follow Us</h4>
                        <div className="flex gap-4">
                            <a
                                href="https://instagram.com/furbishy"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-12 h-12 rounded-full bg-neutral-800 flex items-center justify-center hover:bg-primary transition-colors"
                                aria-label="Instagram"
                            >
                                <Instagram className="w-6 h-6" />
                            </a>
                            <a
                                href="https://facebook.com/furbishy"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-12 h-12 rounded-full bg-neutral-800 flex items-center justify-center hover:bg-primary transition-colors"
                                aria-label="Facebook"
                            >
                                <Facebook className="w-6 h-6" />
                            </a>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-neutral-800 pt-8">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                        <p className="text-neutral-400 text-sm">
                            © {currentYear} Furbishy Interiors. All rights reserved.
                        </p>
                        <div className="flex gap-6">
                            <a href="/privacy" className="text-neutral-400 hover:text-white text-sm transition-colors">
                                Privacy Policy
                            </a>
                            <a href="/terms" className="text-neutral-400 hover:text-white text-sm transition-colors">
                                Terms of Service
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

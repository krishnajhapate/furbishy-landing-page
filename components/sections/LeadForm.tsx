'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { leadFormSchema, type LeadFormData } from '@/lib/validations';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Textarea } from '@/components/ui/Textarea';

export const LeadForm: React.FC = () => {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');

    const {
        register,
        handleSubmit,
        formState: { errors },
        reset,
    } = useForm<LeadFormData>({
        resolver: zodResolver(leadFormSchema),
    });

    const onSubmit = async (data: LeadFormData) => {
        setIsSubmitting(true);
        setErrorMessage('');

        try {
            const response = await fetch('/api/submit-lead', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data),
            });

            const result = await response.json();

            if (response.ok) {
                setShowSuccess(true);
                reset();

                // Hide success modal after 5 seconds
                setTimeout(() => {
                    setShowSuccess(false);
                }, 5000);
            } else {
                setErrorMessage(result.error || 'Something went wrong. Please try again.');
            }
        } catch (error) {
            setErrorMessage('Network error. Please check your connection and try again.');
        } finally {
            setIsSubmitting(false);
        }
    };

    const budgetOptions = [
        { value: '30L - 50L', label: '₹30L - ₹50L' },
        { value: '50L - 1Cr', label: '₹50L - ₹1Cr' },
        { value: '1Cr - 2Cr', label: '₹1Cr - ₹2Cr' },
        { value: '2Cr+', label: '₹2Cr+' },
    ];

    const projectTypeOptions = [
        { value: 'Villa', label: 'Villa' },
        { value: 'Luxury Apartment', label: 'Luxury Apartment' },
        { value: 'Full Home Renovation', label: 'Full Home Renovation' },
        { value: 'Commercial Space', label: 'Commercial Space' },
    ];

    return (
        <section id="lead-form" className="py-20 bg-primary">
            <div className="container mx-auto px-4">
                <div className="max-w-3xl mx-auto">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-tenor text-white mb-4">
                            Ready to Transform Your Space?
                        </h2>
                        <p className="text-lg text-neutral-100">
                            Book your complimentary consultation. No obligation, just expert guidance.
                        </p>
                    </div>

                    <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12">
                        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                            <div className="grid md:grid-cols-2 gap-6">
                                <Input
                                    label="Full Name"
                                    placeholder="Rajesh Kumar"
                                    required
                                    error={errors.name?.message}
                                    {...register('name')}
                                />

                                <Input
                                    label="Phone Number"
                                    type="tel"
                                    placeholder="9876543210"
                                    required
                                    error={errors.phone?.message}
                                    {...register('phone')}
                                />
                            </div>

                            <div className="grid md:grid-cols-2 gap-6">
                                <Input
                                    label="Email"
                                    type="email"
                                    placeholder="rajesh@example.com"
                                    required
                                    error={errors.email?.message}
                                    {...register('email')}
                                />

                                <Input
                                    label="City/Location"
                                    placeholder="Bangalore"
                                    required
                                    error={errors.city?.message}
                                    {...register('city')}
                                />
                            </div>

                            <div className="grid md:grid-cols-2 gap-6">
                                <Select
                                    label="Budget Range"
                                    options={budgetOptions}
                                    placeholder="Select budget"
                                    required
                                    error={errors.budgetRange?.message}
                                    {...register('budgetRange')}
                                />

                                <Select
                                    label="Project Type"
                                    options={projectTypeOptions}
                                    placeholder="Select project type"
                                    required
                                    error={errors.projectType?.message}
                                    {...register('projectType')}
                                />
                            </div>

                            <Textarea
                                label="Message (Optional)"
                                placeholder="Tell us about your vision..."
                                error={errors.message?.message}
                                {...register('message')}
                            />

                            {errorMessage && (
                                <div className="bg-red-50 border-2 border-red-500 text-red-700 px-4 py-3 rounded">
                                    {errorMessage}
                                </div>
                            )}

                            <Button
                                type="submit"
                                size="lg"
                                isLoading={isSubmitting}
                                className="w-full"
                            >
                                {isSubmitting ? 'Submitting...' : 'Book My Free Consultation'}
                            </Button>

                            <p className="text-center text-sm text-neutral-600">
                                We respect your privacy. Your information will never be shared.
                            </p>
                        </form>
                    </div>
                </div>
            </div>

            {/* Success Modal */}
            {showSuccess && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50"
                    onClick={() => setShowSuccess(false)}
                >
                    <div
                        className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full relative"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <button
                            onClick={() => setShowSuccess(false)}
                            className="absolute top-4 right-4 text-neutral-400 hover:text-neutral-600"
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>

                        <div className="text-center">
                            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                                <svg className="w-12 h-12 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                </svg>
                            </div>

                            <h3 className="text-2xl font-tenor text-neutral-800 mb-4">
                                Thank You!
                            </h3>
                            <p className="text-neutral-600 mb-6">
                                We&apos;ve received your consultation request. Our team will contact you within 24 hours to schedule your complimentary consultation.
                            </p>

                            <Button onClick={() => setShowSuccess(false)} size="md">
                                Got It
                            </Button>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
};

// TypeScript interfaces for the landing page

export interface Lead {
    id?: string;
    name: string;
    phone: string;
    email: string;
    city: string;
    budgetRange: string;
    projectType: string;
    message?: string;
    createdAt?: string;
    ipAddress?: string;
}

export interface Project {
    id: string;
    title: string;
    location: string;
    area: string;
    description: string;
    images: string[];
    featured?: boolean;
}

export interface Testimonial {
    id: string;
    name: string;
    project: string;
    quote: string;
    rating: number;
    image?: string;
}

export interface ExperienceCenter {
    city: string;
    area: string;
    address: string;
    mapLink?: string;
}

export interface FAQ {
    question: string;
    answer: string;
}

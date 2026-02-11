import React from 'react';
import { cn } from '@/lib/utils';

interface CardProps {
    children: React.ReactNode;
    className?: string;
    variant?: 'default' | 'bordered' | 'elevated';
    hoverable?: boolean;
}

export const Card: React.FC<CardProps> = ({
    children,
    className,
    variant = 'default',
    hoverable = false,
}) => {
    const baseStyles = 'rounded-lg transition-all duration-300';

    const variantStyles = {
        default: 'bg-white',
        bordered: 'bg-white border-2 border-neutral-200',
        elevated: 'bg-white shadow-lg',
    };

    const hoverStyles = hoverable
        ? 'cursor-pointer hover:shadow-2xl hover:-translate-y-2'
        : '';

    return (
        <div className={cn(baseStyles, variantStyles[variant], hoverStyles, className)}>
            {children}
        </div>
    );
};

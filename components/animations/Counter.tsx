'use client';

import React, { useEffect, useRef, useState } from 'react';

interface CounterProps {
    end: number;
    duration?: number;
    suffix?: string;
    className?: string;
}

export const Counter: React.FC<CounterProps> = ({
    end,
    duration = 2000,
    suffix = '',
    className,
}) => {
    const [count, setCount] = useState(0);
    const [hasAnimated, setHasAnimated] = useState(false);
    const ref = useRef<HTMLSpanElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting && !hasAnimated) {
                    setHasAnimated(true);

                    const startTime = Date.now();
                    const endTime = startTime + duration;

                    const updateCount = () => {
                        const now = Date.now();
                        const progress = Math.min((now - startTime) / duration, 1);
                        const easeOutQuad = 1 - Math.pow(1 - progress, 3);
                        const currentCount = Math.floor(easeOutQuad * end);

                        setCount(currentCount);

                        if (now < endTime) {
                            requestAnimationFrame(updateCount);
                        } else {
                            setCount(end);
                        }
                    };

                    requestAnimationFrame(updateCount);
                }
            },
            { threshold: 0.5 }
        );

        if (ref.current) {
            observer.observe(ref.current);
        }

        return () => {
            if (ref.current) {
                observer.unobserve(ref.current);
            }
        };
    }, [end, duration, hasAnimated]);

    return (
        <span ref={ref} className={className}>
            {count}
            {suffix}
        </span>
    );
};

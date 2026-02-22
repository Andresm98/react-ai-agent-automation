import { useEffect, useRef, useState } from 'react';

export function useIntersectionObserver(options = { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }) {
    const [isIntersecting, setIsIntersecting] = useState(false);
    const elementRef = useRef(null);
    const hasRevealed = useRef(false);

    useEffect(() => {
        const el = elementRef.current;
        if (!el) return;

        const observer = new IntersectionObserver(([entry]) => {
            // Trigger only once
            if (entry.isIntersecting && !hasRevealed.current) {
                setIsIntersecting(true);
                hasRevealed.current = true;
            }
        }, options);

        observer.observe(el);
        return () => observer.disconnect();
    }, [options.threshold, options.rootMargin]);

    return [elementRef, isIntersecting];
}

import { useEffect, useState } from 'react';

export function useAnimatedCounter(endValue, startAnimation, duration = 2000) {
    const [count, setCount] = useState(0);

    useEffect(() => {
        if (!startAnimation) return;

        const target = Number(endValue);
        const isDecimal = target === 99.99;
        const increment = target / (duration / 16);
        let current = 0;

        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                setCount(target);
                clearInterval(timer);
            } else {
                setCount(current);
            }
        }, 16);

        return () => clearInterval(timer);
    }, [endValue, startAnimation, duration]);

    // Format return value based on if it's decimal or a large number
    if (count === 99.99 || endValue === 99.99) return count.toFixed(2);
    return Math.round(count).toLocaleString();
}

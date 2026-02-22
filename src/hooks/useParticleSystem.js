import { useEffect, useState } from 'react';

export function useParticleSystem(count = 50) {
    const [particles, setParticles] = useState([]);

    useEffect(() => {
        const generatedParticles = Array.from({ length: count }).map((_, i) => ({
            id: i,
            size: Math.random() * 4 + 1,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 20}s`,
            animationDuration: `${15 + Math.random() * 10}s`,
        }));
        setParticles(generatedParticles);
    }, [count]);

    return particles;
}

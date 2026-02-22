import { useIntersectionObserver } from '../../hooks/useIntersectionObserver';
import { useAnimatedCounter } from '../../hooks/useAnimatedCounter';

export function SocialProof() {
    const [ref, inView] = useIntersectionObserver();
    const transactions = useAnimatedCounter(1000000, inView);

    return (
        <section ref={ref} className="py-16 border-y border-white/5 bg-bg-secondary text-center">
            <div className="container">
                <p className="text-text-tertiary mb-8 font-medium font-mono">
                    Trusted by innovative tech teams processing <span className="text-primary-400 font-bold">{transactions}</span>+ transactions daily
                </p>
                <div className="flex justify-center gap-8 md:gap-16 flex-wrap opacity-60">
                    {['StartupMetrics', 'FinTechPro', 'HealthData AI', 'CyberShield', 'NeuralOps'].map((brand) => (
                        <div key={brand} className="font-display font-extrabold text-2xl text-text-tertiary transition-all duration-300 grayscale hover:grayscale-0 hover:text-text-primary">
                            {brand}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

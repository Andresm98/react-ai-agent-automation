import { useIntersectionObserver } from '../../hooks/useIntersectionObserver';
import { Button } from '../ui/Button';

export function CallToAction() {
    const [ref, inView] = useIntersectionObserver();

    return (
        <section ref={ref} className="py-[120px] bg-[radial-gradient(ellipse_at_center,rgba(59,130,246,0.15)_0%,transparent_70%)] scroll-reveal">
            <div className={`container text-center scroll-reveal ${inView ? 'revealed' : ''}`}>
                <h2 className="mb-6">Ready to revolutionize your workflow?</h2>
                <p className="text-xl text-text-secondary mb-10">Join top-tier tech startups using Nexora AI.</p>

                <Button size="large" className="animate-pulse-glow" style={{ animation: 'pulseGlow 3s ease-in-out infinite, gradientShift 4s ease infinite', backgroundSize: '200% 200%' }}>
                    Start Free Trial
                </Button>
                <p className="text-sm text-text-tertiary mt-4">No credit card required. 14-day full access.</p>
            </div>
        </section>
    );
}

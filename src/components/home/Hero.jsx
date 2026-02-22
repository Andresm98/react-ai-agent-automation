import { useIntersectionObserver } from '../../hooks/useIntersectionObserver';
import { Button } from '../ui/Button';

export function Hero() {
    const [ref, inView] = useIntersectionObserver();

    return (
        <header className="min-h-screen flex items-center pt-24 relative overflow-hidden" id="home">
            <div className="container grid grid-cols-1 lg:grid-cols-2 gap-16 items-center text-center lg:text-left">

                <div ref={ref} className="flex flex-col items-center lg:items-start">
                    <div className={`inline-block px-4 py-1.5 bg-primary-500/10 border border-primary-500/30 rounded-full text-primary-300 text-sm font-medium mb-6 scroll-reveal ${inView ? 'revealed' : ''}`}>
                        🤖 Nexora 2.0 is Live
                    </div>

                    <h1 className={`text-gradient mb-6 scroll-reveal ${inView ? 'revealed' : ''}`} style={{ transitionDelay: '0.1s' }}>
                        Next-Generation AI Intelligence
                    </h1>

                    <p className={`text-xl text-text-secondary mb-10 max-w-lg scroll-reveal ${inView ? 'revealed' : ''}`} style={{ transitionDelay: '0.2s' }}>
                        Enterprise-grade artificial intelligence solutions that automate workflows, predict trends, and accelerate your business growth through advanced neural networks.
                    </p>

                    <div className={`flex flex-col sm:flex-row gap-4 w-full sm:w-auto scroll-reveal ${inView ? 'revealed' : ''}`} style={{ transitionDelay: '0.4s' }}>
                        <Button href="#features" className="animate-pulse-glow" style={{ animation: 'pulseGlow 3s ease-in-out infinite, gradientShift 4s ease infinite', backgroundSize: '200% 200%' }}>
                            Start Automation
                        </Button>
                        <Button variant="outline" href="#docs">
                            Read Documentation
                        </Button>
                    </div>
                </div>

                <div className={`flex justify-center relative scroll-reveal ${inView ? 'revealed' : ''}`} style={{ transitionDelay: '0.6s' }}>
                    <div className="w-[300px] h-[300px] md:w-[450px] md:h-[450px] relative preserve-3d animate-float">
                        <img
                            src="/images/hero_visual.png"
                            alt="Nexora AI Core Structure"
                            className="w-full h-full object-cover rounded-full absolute top-0 left-0 z-10 sphere-mask"
                        />
                        <div className="w-full h-full absolute top-0 left-0 bg-[radial-gradient(circle_at_30%_30%,rgba(59,130,246,0.2)_0%,transparent_60%)] rounded-full border-2 border-primary-500/30 shadow-[0_0_60px_rgba(59,130,246,0.4),0_0_120px_rgba(59,130,246,0.3),inset_0_0_60px_rgba(59,130,246,0.2)] z-0 backdrop-blur-md"></div>
                    </div>
                </div>

            </div>
        </header>
    );
}

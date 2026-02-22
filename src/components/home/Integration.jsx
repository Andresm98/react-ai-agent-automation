import { useIntersectionObserver } from '../../hooks/useIntersectionObserver';
import { useAnimatedCounter } from '../../hooks/useAnimatedCounter';
import { GlassCard } from '../ui/GlassCard';

export function Integration() {
    const [ref1, inView1] = useIntersectionObserver();
    const [ref2, inView2] = useIntersectionObserver();

    const uptime = useAnimatedCounter(99.99, inView2);
    const responseTime = useAnimatedCounter(45, inView2);

    return (
        <section className="py-[100px] bg-bg-secondary" id="platform">
            <div className="container grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                <div ref={ref1} className={`scroll-reveal ${inView1 ? 'revealed' : ''}`}>
                    <h2 className="mb-4">Seamless Integration</h2>
                    <p className="text-text-secondary mb-8 text-lg">Deploy state-of-the-art models in minutes, not months. Our robust API lets you connect your existing infrastructure intuitively.</p>

                    <GlassCard className="!p-0 overflow-hidden font-mono text-sm text-left shadow-[0_0_20px_rgba(59,130,246,0.2),0_0_40px_rgba(59,130,246,0.1)]">
                        <div className="bg-black/30 px-4 py-3 flex items-center border-b border-white/5">
                            <div className="flex gap-1.5 mr-4">
                                <span className="w-3 h-3 rounded-full bg-[#ff5f56]"></span>
                                <span className="w-3 h-3 rounded-full bg-[#ffbd2e]"></span>
                                <span className="w-3 h-3 rounded-full bg-[#27c93f]"></span>
                            </div>
                            <span className="text-text-tertiary text-xs">predict.js</span>
                        </div>
                        <pre className="p-6 overflow-x-auto text-[#e4e4e7]">
                            <code>
                                <span className="text-[#ff7b72]">import</span> {'{ Nexora } '}
                                <span className="text-[#ff7b72]">from</span> <span className="text-[#a5d6ff]">'@nexora/ai'</span>;{'\n\n'}
                                <span className="text-[#ff7b72]">const</span> ai = <span className="text-[#ff7b72]">new</span> Nexora({'{'} apiKey: <span className="text-[#a5d6ff]">'nx_prod_...'</span> {'}'});{'\n\n'}
                                <span className="text-[#8b949e] italic">// Predict user behavior instantly</span>{'\n'}
                                <span className="text-[#ff7b72]">const</span> prediction = <span className="text-[#ff7b72]">await</span> ai.models.predict({'{'}{'\n'}
                                {'    '}dataset: <span className="text-[#a5d6ff]">'user_events'</span>,{'\n'}
                                {'    '}horizon: <span className="text-[#a5d6ff]">'7d'</span>,{'\n'}
                                {'    '}confidence: <span className="text-[#79c0ff]">0.95</span>{'\n'}
                                {'}'});{'\n\n'}
                                console.<span className="text-[#d2a8ff]">log</span>(prediction.trends);
                            </code>
                        </pre>
                    </GlassCard>
                </div>

                <div ref={ref2} className={`flex flex-col gap-6 scroll-reveal ${inView2 ? 'revealed' : ''}`} style={{ transitionDelay: '0.2s' }}>
                    <GlassCard className="text-center py-10">
                        <h3 className="text-text-secondary text-base font-medium mb-2">System Uptime</h3>
                        <div className="text-[64px] font-display font-extrabold leading-none mb-2 text-primary-400">
                            {uptime}%
                        </div>
                        <p className="text-text-tertiary text-sm uppercase tracking-[1px]">SLA Guaranteed</p>
                    </GlassCard>

                    <GlassCard className="text-center py-10">
                        <h3 className="text-text-secondary text-base font-medium mb-2">API Response</h3>
                        <div className="text-[64px] font-display font-extrabold leading-none mb-2 text-primary-400">
                            {responseTime}ms
                        </div>
                        <p className="text-text-tertiary text-sm uppercase tracking-[1px]">Global Average</p>
                    </GlassCard>
                </div>

            </div>
        </section>
    );
}

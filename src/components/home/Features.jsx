import { useIntersectionObserver } from '../../hooks/useIntersectionObserver';
import { GlassCard } from '../ui/GlassCard';

const servicesSet = [
    { img: 'service_1.png', emoji: '🧠', title: 'Machine Learning', fullname: 'Machine Learning Models', desc: 'Deploy custom self-learning algorithms that adapt dynamically to your changing business environmental data over time.', tags: ['AutoML', 'PyTorch', 'TensorFlow'] },
    { img: 'service_2.png', emoji: '🔗', title: 'Neural Networks', fullname: 'Deep Neural Networks', desc: 'Process massive unstructured datasets using multi-layer perceptrons, uncovering deep insights hidden within your data.', tags: ['Deep Learning', 'CNNs', 'Transformers'] },
    { img: 'service_3.png', emoji: '📈', title: 'Predictive Analytics', fullname: 'Predictive Analytics', desc: 'Anticipate market shifts with 94.6% accuracy by leveraging historical data and real-time market signals.', tags: ['Forecasting', 'Big Data', 'BI'] },
    { img: 'service_4.png', emoji: '💬', title: 'NLP Solutions', fullname: 'Natural Language', desc: 'Give your applications the power to understand, process, and generate human language natively and contextually.', tags: ['LLMs', 'Sentiment', 'Semantics'] },
    { img: 'service_5.png', emoji: '👁️', title: 'Computer Vision', fullname: 'Vision Intelligence', desc: 'Extract meaningful information from images, video streams, and visual inputs using cutting-edge spatial recognition.', tags: ['Object Detection', 'OCR', 'Spatial AI'] },
    { img: 'service_6.png', emoji: '⚡', title: 'Process Automation', fullname: 'Cognitive Automation', desc: 'Automate complex decision-making pipelines to run flawlessly 24/7 without human intervention.', tags: ['RPA', 'Workflows', 'Optimization'] }
];

function ServiceCard({ service, delayIndex }) {
    const [ref, inView] = useIntersectionObserver();

    return (
        <div
            ref={ref}
            className={`h-[400px] bg-transparent cursor-pointer group scroll-reveal ${inView ? 'revealed' : ''}`}
            style={{ perspective: '1000px', transitionDelay: `${delayIndex * 0.1}s` }}
        >
            <div className="relative w-full h-full text-center flip-card-inner">

                {/* Front */}
                <div className="absolute w-full h-full rounded-3xl overflow-hidden bg-bg-tertiary flip-card-front">
                    <img src={`/images/${service.img}`} alt={service.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    <div className="absolute bottom-0 left-0 w-full p-8 bg-gradient-to-t from-black/90 to-transparent flex flex-col items-start gap-3">
                        <span className="text-[32px] bg-primary-500/20 w-12 h-12 flex items-center justify-center rounded-xl backdrop-blur-sm">{service.emoji}</span>
                        <h3 className="text-2xl font-bold m-0 text-left">{service.title}</h3>
                    </div>
                </div>

                {/* Back */}
                <GlassCard className="absolute w-full h-full flex items-center justify-center flex-col text-center !p-8 flip-card-back">
                    <h3 className="text-primary-300 mb-4">{service.fullname}</h3>
                    <p className="text-[15px] text-text-secondary mb-6">{service.desc}</p>
                    <div className="flex flex-wrap gap-2 justify-center">
                        {service.tags.map(tag => (
                            <span key={tag} className="bg-primary-500/15 border border-primary-500/30 px-3 py-1 rounded-full text-xs font-medium text-primary-100">
                                {tag}
                            </span>
                        ))}
                    </div>
                </GlassCard>

            </div>
        </div>
    );
}

export function Features() {
    const [ref, inView] = useIntersectionObserver();

    return (
        <section className="py-[120px]" id="features">
            <div className="container">
                <div ref={ref} className={`text-center mb-16 max-w-[600px] mx-auto scroll-reveal ${inView ? 'revealed' : ''}`}>
                    <h2>Our AI Capabilities</h2>
                    <p className="text-text-secondary text-lg mt-4">Advanced machine learning models deployed with a single API call.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {servicesSet.map((service, idx) => (
                        <ServiceCard key={service.title} service={service} delayIndex={idx} />
                    ))}
                </div>
            </div>
        </section>
    );
}

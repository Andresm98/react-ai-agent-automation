import { useState } from 'react';
import { useIntersectionObserver } from '../../hooks/useIntersectionObserver';
import { GlassCard } from '../ui/GlassCard';
import { Button } from '../ui/Button';
import { useChat } from '../../context/ChatContext';

export function Contact() {
    const [ref, inView] = useIntersectionObserver();
    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState(null); // { type: 'success' | 'error', text: '' }
    const { startConversation } = useChat();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setStatus(null);

        const formData = new FormData(e.target);
        const data = {
            nombre_completo: formData.get('fullName'),
            telefono: formData.get('phone'),
            email: formData.get('email'),
            mensaje: formData.get('message'),
            acepta_privacidad: formData.get('privacy') === 'on'
        };

        try {
            await startConversation(data);
            setStatus({ type: 'success', text: '¡Mensaje enviado! El chatbot de Nexora AI te responderá en breve.' });
            e.target.reset();
        } catch (err) {
            setStatus({ type: 'error', text: 'Hubo un error al iniciar el soporte. Por favor, intenta de nuevo.' });
        } finally {
            setLoading(false);
        }
    };

    return (
        <section className="py-[100px]" id="contact">
            <div className="container grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                <div ref={ref} className={`py-10 scroll-reveal ${inView ? 'revealed' : ''}`}>
                    <h2 className="mb-6">Get in Touch</h2>
                    <p className="text-text-secondary text-lg mb-8">Have a question or want to see a custom demo? Fill out the form below and our team will get back to you shortly.</p>
                </div>

                <GlassCard className={`scroll-reveal ${inView ? 'revealed' : ''}`} style={{ transitionDelay: '0.2s' }}>
                    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                        <div className="flex flex-col gap-2">
                            <label htmlFor="fullName" className="text-sm font-medium text-text-secondary">Nombre Completo</label>
                            <input type="text" id="fullName" name="fullName" required placeholder="Ej: Jane Doe" className="bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white text-[15px] focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all" />
                        </div>

                        <div className="flex flex-col gap-2">
                            <label htmlFor="phone" className="text-sm font-medium text-text-secondary">Teléfono</label>
                            <input type="tel" id="phone" name="phone" required placeholder="+1 (555) 000-0000" className="bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white text-[15px] focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all" />
                        </div>

                        <div className="flex flex-col gap-2">
                            <label htmlFor="email" className="text-sm font-medium text-text-secondary">Email</label>
                            <input type="email" id="email" name="email" required placeholder="ejemplo@empresa.com" className="bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white text-[15px] focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all" />
                        </div>

                        <div className="flex flex-col gap-2">
                            <label htmlFor="message" className="text-sm font-medium text-text-secondary">Mensaje</label>
                            <textarea id="message" name="message" rows="4" required placeholder="¿Cómo podemos ayudarte?" className="bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white text-[15px] focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all"></textarea>
                        </div>

                        <div className="flex items-start gap-3 mt-2">
                            <input type="checkbox" id="privacy" name="privacy" required className="mt-1 w-4 h-4 accent-primary-500" />
                            <label htmlFor="privacy" className="text-[13px] text-text-tertiary leading-relaxed cursor-pointer">
                                Acepto las condiciones de privacidad y el tratamiento de datos.
                            </label>
                        </div>

                        <Button type="submit" disabled={loading} className="w-full mt-4">
                            {loading ? 'Enviando...' : 'Enviar'}
                        </Button>

                        {status && (
                            <div className={`mt-4 text-sm font-medium text-center ${status.type === 'success' ? 'text-accent-success' : 'text-accent-warning'}`}>
                                {status.text}
                            </div>
                        )}
                    </form>
                </GlassCard>

            </div>
        </section>
    );
}

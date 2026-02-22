export function Footer() {
    // Definimos las mismas clases de padding que el Layout para mantener la simetría
    const containerClasses = "max-w-7xl mx-auto px-6 md:px-12 lg:px-16";

    return (
        <footer className="border-t border-white/5 pt-20 pb-10 bg-background-primary">
            <div className={containerClasses}>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">

                    {/* Branding & Social */}
                    <div className="lg:col-span-2">
                        <img src="/images/logo.png" alt="Nexora AI Logo" className="h-8 mb-6" />
                        <p className="text-copy-tertiary mb-6 max-w-[250px] leading-relaxed">
                            Enterprise-grade artificial intelligence solutions for the modern era.
                        </p>
                        <div className="flex gap-4">
                            {[
                                { name: '𝕏', label: 'Follow us on X' },
                                { name: 'In', label: 'LinkedIn profile' },
                                { name: 'Gh', label: 'GitHub repository' }
                            ].map(social => (
                                <a
                                    key={social.name}
                                    href="#"
                                    aria-label={social.label}
                                    className="w-10 h-10 rounded-full bg-background-tertiary flex items-center justify-center text-copy-secondary transition-all duration-300 hover:bg-primary-500 hover:text-white hover:-translate-y-1"
                                >
                                    {social.name}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Links Groups */}
                    {[
                        {
                            title: 'Platform',
                            links: ['Machine Learning', 'Predictive API', 'NLP Models', 'Pricing']
                        },
                        {
                            title: 'Resources',
                            links: ['Documentation', 'API Reference', 'Blog', 'Community']
                        },
                        {
                            title: 'Company',
                            links: ['About Us', 'Careers', 'Privacy Policy', 'Terms of Service']
                        }
                    ].map((group) => (
                        <div key={group.title}>
                            <h4 className="text-copy-primary text-base font-semibold mb-6">
                                {group.title}
                            </h4>
                            <ul className="flex flex-col gap-3">
                                {group.links.map(link => (
                                    <li key={link}>
                                        <a
                                            href="#"
                                            className="text-copy-tertiary hover:text-primary-400 transition-colors text-sm"
                                        >
                                            {link}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between text-copy-quaternary text-sm gap-4 text-center md:text-left">
                    <p>&copy; 2026 Nexora AI. Todos los derechos reservados.</p>
                    <p className="flex items-center justify-center md:justify-end gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-success animate-pulse" />
                        San Francisco, CA
                    </p>
                </div>
            </div>
        </footer>
    );
}
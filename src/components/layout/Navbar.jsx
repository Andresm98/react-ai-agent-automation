import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Button } from '../ui/Button';

export function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    // Padding lateral consistente con Layout y Footer
    const containerClasses = "max-w-7xl mx-auto px-6 md:px-12 lg:px-16";

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener('scroll', handleScroll);

        // Bloquear scroll cuando el menú móvil está abierto
        if (mobileMenuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }

        return () => window.removeEventListener('scroll', handleScroll);
    }, [mobileMenuOpen]);

    const navLinks = [
        { name: 'Features', href: '#features' },
        { name: 'Platform', href: '#platform' },
        { name: 'API', href: '#integration' },
        { name: 'Contact', href: '#contact' },
    ];

    return (
        <>
            <nav className={`fixed top-0 w-full z-[60] transition-all duration-300 ${scrolled
                ? 'py-4 bg-background-primary/80 backdrop-blur-xl border-b border-white/5 shadow-2xl'
                : 'py-6 bg-transparent'
                }`}>
                <div className={`${containerClasses} flex justify-between items-center`}>
                    {/* Logo */}
                    <a href="#" className="flex items-center gap-3 group">
                        <div className="relative">
                            <img src="/images/logo.png" alt="Nexora AI" className="h-9 w-auto relative z-10" />
                            <div className="absolute inset-0 bg-primary-500/20 blur-lg rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                        </div>
                        <span className="font-display font-extrabold text-xl tracking-tight text-copy-primary">
                            Nexora AI
                        </span>
                    </a>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex gap-8">
                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                className="text-copy-secondary font-medium text-sm relative pb-1 transition-colors hover:text-copy-primary group"
                            >
                                {link.name}
                                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary-500 transition-all duration-300 group-hover:w-full" />
                            </a>
                        ))}
                    </div>

                    {/* Desktop Actions */}
                    <div className="hidden md:flex items-center gap-4">
                        <Button variant="outline" size="small" className="border-white/10 hover:bg-white/5">
                            Sign In
                        </Button>
                        <Button size="small" className="bg-primary-600 hover:bg-primary-500 shadow-lg shadow-primary-500/20">
                            Get Demo
                        </Button>
                    </div>

                    {/* Mobile Toggle */}
                    <button
                        className="md:hidden text-copy-primary p-2 -mr-2"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        aria-label="Toggle Menu"
                    >
                        {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </nav>

            {/* Mobile Menu Overlay */}
            <div className={`fixed inset-0 bg-background-primary z-[55] flex flex-col items-center justify-center gap-8 transition-all duration-500 ${mobileMenuOpen
                ? 'opacity-100 pointer-events-auto'
                : 'opacity-0 pointer-events-none translate-y-4'
                }`}>
                {navLinks.map((link, index) => (
                    <a
                        key={link.name}
                        href={link.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`text-3xl font-display font-bold text-copy-primary transition-transform duration-500 ${mobileMenuOpen ? 'translate-y-0' : 'translate-y-10'
                            }`}
                        style={{ transitionDelay: `${index * 50}ms` }}
                    >
                        {link.name}
                    </a>
                ))}

                <div className="flex flex-col gap-4 mt-6 w-full px-10 max-w-sm">
                    <Button variant="outline" onClick={() => setMobileMenuOpen(false)} className="w-full">
                        Sign In
                    </Button>
                    <Button onClick={() => setMobileMenuOpen(false)} className="w-full">
                        Get Demo
                    </Button>
                </div>
            </div>
        </>
    );
}
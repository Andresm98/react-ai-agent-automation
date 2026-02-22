import { twMerge } from 'tailwind-merge';

export function Button({ variant = 'primary', size = 'default', className, children, href, ...props }) {
    const baseStyles = "inline-flex items-center justify-center font-medium rounded-xl transition-all duration-300 cursor-pointer";

    const variants = {
        primary: "bg-[linear-gradient(135deg,var(--primary-600)_0%,var(--primary-500)_30%,var(--primary-400)_60%,var(--primary-500)_100%)] text-white hover:-translate-y-0.5 hover:scale-105 hover:brightness-110 shadow-[0_0_0_1px_rgba(59,130,246,0.5),0_4px_24px_rgba(59,130,246,0.4),inset_0_1px_0_rgba(255,255,255,0.2)] hover:shadow-[0_0_0_2px_rgba(59,130,246,0.8),0_8px_40px_rgba(59,130,246,0.6)] animate-gradient-shift bg-[length:200%_200%]",
        outline: "bg-transparent text-text-primary border border-white/20 hover:border-primary-500 hover:bg-primary-500/5",
    };

    const sizes = {
        small: "px-5 py-2.5 text-sm",
        default: "px-8 py-4 text-base",
        large: "px-10 py-5 text-lg",
    };

    const classes = twMerge(baseStyles, variants[variant], sizes[size], className);

    if (href) {
        return (
            <a href={href} className={classes} {...props}>
                {children}
            </a>
        );
    }

    return (
        <button className={classes} {...props}>
            {children}
        </button>
    );
}

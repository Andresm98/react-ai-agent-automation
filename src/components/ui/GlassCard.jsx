import { twMerge } from 'tailwind-merge';

export function GlassCard({ className, children, ...props }) {
    return (
        <div className={twMerge("glass-card", className)} {...props}>
            {children}
        </div>
    );
}

import * as React from "react"
import { cn } from '@/lib/utils'
import { Button } from './button'

interface ResponsiveButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'outline' | 'destructive'
    size?: 'default' | 'sm' | 'lg'
    fullWidth?: boolean
    className?: string
    children?: React.ReactNode
}

export function ResponsiveButton({
    variant = 'primary',
    size = 'default',
    fullWidth = true,
    className,
    children,
    ...props
}: ResponsiveButtonProps) {
    // Map our variants to the Button component's variants
    const buttonVariant = variant === 'primary' ? 'default' : variant

    return (
        <button
            className={cn(
                // Base styles
                'inline-flex items-center justify-center transition-all disabled:opacity-50 disabled:pointer-events-none',
                
                // Size variations
                size === 'default' && 'h-14 rounded-[1.25rem] px-6 text-sm font-bold lg:h-11 lg:rounded-xl lg:px-5 lg:text-xs',
                size === 'sm' && 'h-12 rounded-2xl px-5 text-sm font-bold lg:h-9 lg:rounded-lg lg:px-4 lg:text-xs',
                size === 'lg' && 'h-16 rounded-[1.25rem] px-8 text-base font-bold lg:h-12 lg:rounded-xl lg:px-6 lg:text-sm',
                
                // Variant styles
                variant === 'primary' && 'bg-slate-900 border border-white/10 text-white shadow-xl shadow-black/20 hover:bg-black dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100',
                variant === 'secondary' && 'bg-secondary text-white shadow-lg shadow-secondary/20 hover:bg-secondary/90',
                variant === 'outline' && 'border border-slate-200 bg-white text-slate-900 hover:bg-slate-50 dark:bg-slate-900 dark:border-slate-800 dark:text-white',
                variant === 'destructive' && 'bg-destructive text-white hover:bg-destructive/90',
                
                // Width styles - responsive
                fullWidth 
                    ? 'w-full sm:w-full lg:w-auto lg:min-w-[180px]' 
                    : 'w-auto',
                
                // Active/hover states
                'active:scale-[0.98] lg:hover:scale-[1.02] lg:active:scale-[0.98]',
                
                className
            )}
            {...props}
        >
            {children}
        </button>
    )
}

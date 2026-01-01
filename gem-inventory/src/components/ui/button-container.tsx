import * as React from "react"
import { cn } from '@/lib/utils'

interface ButtonContainerProps {
    children: React.ReactNode
    className?: string
    align?: 'left' | 'center' | 'right'
    sticky?: boolean
}

export function ButtonContainer({
    children,
    className,
    align = 'center',
    sticky = false,
}: ButtonContainerProps) {
    return (
        <div
            className={cn(
                // Base styles
                'w-full py-4',
                
                // Alignment styles
                align === 'left' && 'text-left',
                align === 'center' && 'text-center',
                align === 'right' && 'text-right lg:text-right',
                
                // Sticky styles for mobile
                sticky && 'fixed bottom-0 left-0 right-0 p-6 pb-[calc(1.5rem+env(safe-area-inset-bottom,0px))] bg-white/90 backdrop-blur-xl border-t border-slate-100 shadow-[0_-10px_40px_rgba(0,0,0,0.05)] z-30',
                
                // Responsive styles
                'sm:py-6',
                'lg:py-4 lg:w-auto lg:static lg:shadow-none lg:border-0 lg:bg-transparent lg:backdrop-blur-none lg:p-0',
                
                className
            )}
        >
            <div className={cn(
                // Container width
                'w-full',
                
                // Responsive container
                'lg:w-auto',
                
                // Alignment on desktop
                align === 'center' && 'lg:mx-auto',
                align === 'right' && 'lg:ml-auto',
                
                // Spacing when sticky
                sticky && 'max-w-lg mx-auto'
            )}>
                {children}
            </div>
        </div>
    )
}

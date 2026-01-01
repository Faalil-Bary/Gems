import * as React from "react"
import { cn } from '@/lib/utils'

interface ContainerProps {
    children: React.ReactNode
    className?: string
    size?: 'sm' | 'md' | 'lg' | 'xl' | 'full'
    centered?: boolean
    padded?: boolean
}

export function Container({
    children,
    className,
    size = 'lg',
    centered = true,
    padded = true,
}: ContainerProps) {
    return (
        <div
            className={cn(
                // Base styles
                'w-full',
                
                // Container max-width based on size
                size === 'sm' && 'max-w-container-sm',
                size === 'md' && 'max-w-container-md',
                size === 'lg' && 'max-w-container-lg',
                size === 'xl' && 'max-w-container-xl',
                size === 'full' && 'max-w-none',
                
                // Centering
                centered && 'mx-auto',
                
                // Padding - responsive
                padded && 'px-4 sm:px-6 lg:px-8',
                
                className
            )}
        >
            {children}
        </div>
    )
}

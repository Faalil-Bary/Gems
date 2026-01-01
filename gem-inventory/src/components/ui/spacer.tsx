import * as React from "react"
import { cn } from '@/lib/utils'

interface SpacerProps {
    className?: string
    size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'
    responsive?: boolean
}

export function Spacer({
    className,
    size = 'md',
    responsive = true,
}: SpacerProps) {
    return (
        <div
            className={cn(
                // Base size - mobile first
                size === 'xs' && 'h-2',
                size === 'sm' && 'h-4',
                size === 'md' && 'h-6',
                size === 'lg' && 'h-8',
                size === 'xl' && 'h-12',
                size === '2xl' && 'h-16',
                
                // Responsive sizes - reduce spacing on desktop
                responsive && size === 'xs' && 'lg:h-1',
                responsive && size === 'sm' && 'lg:h-2',
                responsive && size === 'md' && 'lg:h-4',
                responsive && size === 'lg' && 'lg:h-6',
                responsive && size === 'xl' && 'lg:h-8',
                responsive && size === '2xl' && 'lg:h-12',
                
                className
            )}
            aria-hidden="true"
        />
    )
}

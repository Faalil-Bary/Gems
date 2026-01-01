import * as React from "react"
import { cn } from '@/lib/utils'

interface ResponsiveGridProps {
    children: React.ReactNode
    className?: string
    mobileColumns?: 1 | 2
    tabletColumns?: 2 | 3 | 4
    desktopColumns?: 2 | 3 | 4 | 5 | 6
    gap?: 'xs' | 'sm' | 'md' | 'lg'
}

export function ResponsiveGrid({
    children,
    className,
    mobileColumns = 1,
    tabletColumns = 2,
    desktopColumns = 3,
    gap = 'md',
}: ResponsiveGridProps) {
    // Map columns to Tailwind classes
    const mobileClass = `grid-cols-${mobileColumns}`;
    const tabletClass = `sm:grid-cols-${tabletColumns}`;
    const desktopClass = `lg:grid-cols-${desktopColumns}`;
    
    // Map gap to Tailwind classes
    let gapClasses = '';
    if (gap === 'xs') gapClasses = 'gap-2 lg:gap-1';
    if (gap === 'sm') gapClasses = 'gap-4 lg:gap-2';
    if (gap === 'md') gapClasses = 'gap-6 lg:gap-4';
    if (gap === 'lg') gapClasses = 'gap-8 lg:gap-6';
    
    return (
        <div
            className={cn(
                'grid w-full',
                gapClasses,
                mobileClass,
                tabletClass,
                desktopClass,
                className
            )}
        >
            {children}
        </div>
    )
}

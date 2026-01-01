import * as React from "react"
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface PrimaryButtonProps extends React.ComponentPropsWithoutRef<typeof Button> {
    fullWidth?: boolean
}

export function PrimaryButton({
    className,
    fullWidth = true,
    children,
    ...props
}: PrimaryButtonProps) {
    return (
        <Button
            className={cn(
                // Base styles
                'overflow-hidden text-sm font-black tracking-tighter shadow-xl transition-all',
                
                // Mobile styles (default)
                'h-14 rounded-[1.25rem] px-6 active:scale-[0.98]',
                
                // Tablet styles
                'sm:px-8',
                
                // Desktop styles
                'lg:h-12 lg:rounded-xl lg:px-6 lg:text-xs lg:hover:scale-[1.02] lg:active:scale-[0.98]',
                
                // Width styles - responsive
                fullWidth 
                    ? 'w-full sm:w-full lg:w-auto lg:min-w-[180px]' 
                    : 'w-auto',
                
                className
            )}
            {...props}
        >
            {children}
        </Button>
    )
}

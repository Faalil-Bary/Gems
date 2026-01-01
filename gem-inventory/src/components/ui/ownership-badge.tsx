import { Badge } from '@/components/ui/badge'
import { Ownership } from '@/types/gem'
import { cn } from '@/lib/utils'

interface OwnershipBadgeProps {
    ownership: Ownership
    className?: string
}

const ownershipConfig: Record<Ownership, { label: string; className: string }> = {
    SELF: { label: 'Self', className: 'bg-blue-600 hover:bg-blue-700' },
    PARTNER: { label: 'Partner', className: 'bg-purple-600 hover:bg-purple-700' },
    CONSIGNMENT: { label: 'Consignment', className: 'bg-amber-600 hover:bg-amber-700' },
}

export function OwnershipBadge({ ownership, className }: OwnershipBadgeProps) {
    const config = ownershipConfig[ownership]

    return (
        <Badge
            variant="default"
            className={cn(config.className, className)}
        >
            {config.label}
        </Badge>
    )
}

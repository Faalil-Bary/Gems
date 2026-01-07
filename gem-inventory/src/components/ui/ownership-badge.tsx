import { Badge } from '@/components/ui/badge'
import { AcquisitionType, PartnershipType } from '@/types/gem'
import { cn } from '@/lib/utils'

interface OwnershipBadgeProps {
    acquisitionType: AcquisitionType
    partnershipType: PartnershipType
    className?: string
}

export function OwnershipBadge({ acquisitionType, partnershipType, className }: OwnershipBadgeProps) {
    if (acquisitionType === 'CONSIGNMENT') {
        return (
            <Badge className={cn("bg-amber-500/10 text-amber-600 hover:bg-amber-500/20 border-0 text-[10px] font-black uppercase tracking-widest px-2 py-0.5", className)}>
                Consignment
            </Badge>
        )
    }

    if (partnershipType === 'PARTNERED') {
        return (
            <Badge className={cn("bg-blue-500/10 text-blue-600 hover:bg-blue-500/20 border-0 text-[10px] font-black uppercase tracking-widest px-2 py-0.5", className)}>
                Partnered
            </Badge>
        )
    }

    return (
        <Badge className={cn("bg-emerald-500/10 text-emerald-600 hover:bg-emerald-500/20 border-0 text-[10px] font-black uppercase tracking-widest px-2 py-0.5", className)}>
            Bought
        </Badge>
    )
}

'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue, } from '@/components/ui/select'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage, } from '@/components/ui/form'
import { PrimaryButton } from '@/components/ui/primary-button'
import { Gem } from '@/types/gem'
import { ImagePlus, Plus, X, Loader2 } from 'lucide-react'
import { useState } from 'react'
import { api } from '@/lib/api'

const GEM_TYPES = ['Blue Sapphire', 'Yellow Sapphire', 'Pink Sapphire', 'White Sapphire', 'Ruby', 'Emerald', 'Spinel', 'Padparadscha', 'Alexandrite', 'Tsavorite', 'Other']

const gemFormSchema = z.object({
    name: z.string().min(1, 'Name is required'),
    code: z.string().min(1, 'Code is required'),
    type: z.string().min(1, 'Type is required'),
    weight: z.string().optional(),
    color: z.string().optional(),
    treatment: z.enum(['NATURAL', 'HEATED']),
    description: z.string().optional(),
    acquisitionType: z.enum(['BOUGHT', 'CONSIGNMENT']),
    ownerName: z.string().optional(),
    partnershipType: z.enum(['NONE', 'PARTNERED']),
    myPercentage: z.string().min(1, 'Percentage is required'),
    purchasePrice: z.string().optional(),
    purchaseDate: z.string().optional(),
    location: z.string().optional(),
    certificateCost: z.string().optional(),
})

type GemFormValues = z.infer<typeof gemFormSchema>

interface GemFormProps {
    initialData?: Gem
    onSubmit: (data: any) => void
    submitLabel: string
    isSubmitting?: boolean
}

export function GemForm({ initialData, onSubmit, submitLabel, isSubmitting }: GemFormProps) {
    const [images, setImages] = useState<string[]>(initialData?.images || [])
    const [certImage, setCertImage] = useState<string | null>(initialData?.certificateImage || null)
    const [isUploading, setIsUploading] = useState<boolean>(false)

    const form = useForm<GemFormValues>({
        resolver: zodResolver(gemFormSchema), defaultValues: {
            name: initialData?.name || '',
            code: initialData?.code || '',
            type: initialData?.type || '',
            weight: initialData?.weight?.toString() || '',
            color: initialData?.color || '',
            treatment: initialData?.treatment || 'NATURAL',
            description: initialData?.description || '',
            acquisitionType: initialData?.acquisitionType || 'BOUGHT',
            ownerName: initialData?.ownerName || '',
            partnershipType: initialData?.partnershipType || 'NONE',
            myPercentage: initialData?.myPercentage?.toString() || '100',
            purchasePrice: initialData?.purchasePrice?.toString() || '',
            purchaseDate: initialData?.purchaseDate || new Date().toISOString().split('T')[0],
            location: initialData?.location || 'In Hand',
            certificateCost: initialData?.certificateCost?.toString() || '',
        },
    })

    const watchAcquisition = form.watch('acquisitionType')
    const watchPartnership = form.watch('partnershipType')

    const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>, type: 'gem' | 'cert') => {
        const file = e.target.files?.[0]
        if (!file) return

        setIsUploading(true)

        try {
            if (type === 'gem') {
                // Upload gem image
                const response = await api.upload.gemImage(file)
                setImages(prev => [...prev, response.url])
            } else {
                // Upload certificate image
                const response = await api.upload.certificateImage(file)
                setCertImage(response.url)
            }
        } catch (error) {
            console.error('Error uploading image:', error)
            alert('Failed to upload image. Please try again.')
        } finally {
            setIsUploading(false)
        }
    }

    const removeImage = (index: number) => {
        setImages(prev => prev.filter((_, i) => i !== index))
    }

    const handleSubmit = (data: GemFormValues) => {
        // Prepare the form data
        const formData: any = {
            ...data,
            weight: data.weight ? parseFloat(data.weight) : undefined,
            purchasePrice: data.purchasePrice ? parseFloat(data.purchasePrice) : undefined,
            certificateCost: data.certificateCost ? parseFloat(data.certificateCost) : undefined,
            myPercentage: parseFloat(data.myPercentage),
        }

        // Only include images if they exist
        if (images && images.length > 0) {
            formData.images = images;
        }

        // Only include certificate image if it exists
        if (certImage) {
            formData.certificateImage = certImage;
        }

        onSubmit(formData);
    }

    return (<Form {...form}>
        <form onSubmit={form.handleSubmit(handleSubmit)} className="flex flex-col flex-1 pb-32">
            <div className="p-6 space-y-10">
                {/* Image Upload Section */}
                <div className="space-y-4">
                    <div className="flex items-center justify-between">
                        <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">Medias
                            & Assets (Optional)</h3>
                        <span
                            className="text-[9px] font-bold text-muted-foreground/40">{images.length}/5 Images</span>
                    </div>
                    <p className="text-[9px] text-muted-foreground">Images will be automatically compressed to
                        reduce file size.</p>
                    <div className="flex gap-3 overflow-x-auto no-scrollbar py-2">
                        <label
                            className={`flex-shrink-0 w-28 h-28 rounded-[1.5rem] border-2 border-dashed border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 flex flex-col items-center justify-center gap-2 ${isUploading ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer transition-all active:scale-95 hover:border-primary/50 group'}`}>
                            {isUploading ? (
                                <>
                                    <Loader2 className="h-6 w-6 text-primary animate-spin" />
                                    <span className="text-[9px] font-black uppercase tracking-widest text-primary">Uploading...</span>
                                </>
                            ) : (
                                <>
                                    <Plus className="h-6 w-6 text-primary group-hover:scale-110 transition-transform" />
                                    <span className="text-[9px] font-black uppercase tracking-widest text-primary">Add Photo</span>
                                </>
                            )}
                            <input
                                type="file"
                                className="hidden"
                                accept="image/*"
                                onChange={(e) => handleImageUpload(e, 'gem')}
                                disabled={isUploading}
                            />
                        </label>

                        {images.map((img, i) => (<div key={i}
                            className="relative flex-shrink-0 w-28 h-28 rounded-[1.5rem] overflow-hidden group shadow-sm border border-slate-100">
                            <img src={img} className="w-full h-full object-cover" alt={`Upload ${i}`} />
                            <button
                                type="button"
                                onClick={() => removeImage(i)}
                                className="absolute top-2 right-2 p-1.5 rounded-full bg-black/50 text-white opacity-0 group-hover:opacity-100 transition-opacity"
                            >
                                <X className="h-3 w-3" />
                            </button>
                        </div>))}
                    </div>
                </div>

                {/* Basic Identification */}
                <div className="space-y-6">
                    <div className="flex items-center gap-2">
                        <div className="h-4 w-1 bg-primary rounded-full" />
                        <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">Primary
                            Details</h3>
                    </div>

                    <div className="grid grid-cols-1 gap-5">
                        <FormField
                            control={form.control}
                            name="name"
                            render={({ field }) => (<FormItem className="space-y-1.5">
                                <FormLabel
                                    className="text-[10px] font-black uppercase tracking-[0.1em] text-muted-foreground px-1">Gem
                                    Name *</FormLabel>
                                <FormControl>
                                    <Input placeholder="e.g. Royal Blue Ceylon Sapphire"
                                        className="h-14 rounded-2xl border-slate-100 bg-white px-5 font-bold shadow-sm focus:ring-primary/20" {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>)}
                        />

                        <FormField
                            control={form.control}
                            name="code"
                            render={({ field }) => (<FormItem className="space-y-1.5">
                                <FormLabel
                                    className="text-[10px] font-black uppercase tracking-[0.1em] text-muted-foreground px-1">Code *</FormLabel>
                                <FormControl>
                                    <Input placeholder="e.g. S-001"
                                        className="h-14 rounded-2xl border-slate-100 bg-white px-5 font-bold shadow-sm focus:ring-primary/20" {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>)}
                        />

                        <div className="grid grid-cols-2 gap-4">
                            <FormField
                                control={form.control}
                                name="type"
                                render={({ field }) => (<FormItem className="space-y-1.5">
                                    <FormLabel
                                        className="text-[10px] font-black uppercase tracking-[0.1em] text-muted-foreground px-1">Variety
                                        *</FormLabel>
                                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                                        <FormControl>
                                            <SelectTrigger
                                                className="h-14 rounded-2xl border-slate-100 bg-white px-5 font-bold shadow-sm">
                                                <SelectValue placeholder="Select Type" />
                                            </SelectTrigger>
                                        </FormControl>
                                        <SelectContent className="rounded-2xl">
                                            {GEM_TYPES.map(type => (<SelectItem key={type} value={type}
                                                className="font-bold">{type}</SelectItem>))}
                                        </SelectContent>
                                    </Select>
                                    <FormMessage />
                                </FormItem>)}
                            />

                            <FormField
                                control={form.control}
                                name="treatment"
                                render={({ field }) => (<FormItem className="space-y-1.5">
                                    <FormLabel
                                        className="text-[10px] font-black uppercase tracking-[0.1em] text-muted-foreground px-1">Treatment
                                        *</FormLabel>
                                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                                        <FormControl>
                                            <SelectTrigger
                                                className="h-14 rounded-2xl border-slate-100 bg-white px-5 font-bold shadow-sm">
                                                <SelectValue placeholder="Treatment" />
                                            </SelectTrigger>
                                        </FormControl>
                                        <SelectContent className="rounded-2xl">
                                            <SelectItem value="NATURAL" className="font-bold">Natural</SelectItem>
                                            <SelectItem value="HEATED" className="font-bold">Heated</SelectItem>
                                        </SelectContent>
                                    </Select>
                                    <FormMessage />
                                </FormItem>)}
                            />
                        </div>

                        <FormField
                            control={form.control}
                            name="acquisitionType"
                            render={({ field }) => (<FormItem className="space-y-1.5">
                                <FormLabel
                                    className="text-[10px] font-black uppercase tracking-[0.1em] text-muted-foreground px-1">Acquisition
                                    *</FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                    <FormControl>
                                        <SelectTrigger
                                            className="h-14 rounded-2xl border-slate-100 bg-white px-5 font-bold shadow-sm">
                                            <SelectValue placeholder="Method" />
                                        </SelectTrigger>
                                    </FormControl>
                                    <SelectContent className="rounded-2xl">
                                        <SelectItem value="BOUGHT" className="font-bold">Direct
                                            Purchase</SelectItem>
                                        <SelectItem value="CONSIGNMENT"
                                            className="font-bold">Consignment</SelectItem>
                                    </SelectContent>
                                </Select>
                                <FormMessage />
                            </FormItem>)}
                        />
                    </div>

                    {watchAcquisition === 'CONSIGNMENT' && (<FormField
                        control={form.control}
                        name="ownerName"
                        render={({ field }) => (
                            <FormItem className="space-y-1.5 animate-in fade-in slide-in-from-top-2">
                                <FormLabel
                                    className="text-[10px] font-black uppercase tracking-[0.1em] text-muted-foreground px-1">Consignor/Owner
                                    Name</FormLabel>
                                <FormControl>
                                    <Input placeholder="Who provided this gem?"
                                        className="h-14 rounded-2xl border-slate-100 bg-white px-5 font-bold shadow-sm" {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>)}
                    />)}

                    <div className="grid grid-cols-2 gap-4">
                        <FormField
                            control={form.control}
                            name="partnershipType"
                            render={({ field }) => (<FormItem className="space-y-1.5">
                                <FormLabel
                                    className="text-[10px] font-black uppercase tracking-[0.1em] text-muted-foreground px-1">Ownership
                                    Mode *</FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                    <FormControl>
                                        <SelectTrigger
                                            className="h-14 rounded-2xl border-slate-100 bg-white px-5 font-bold shadow-sm">
                                            <SelectValue placeholder="Mode" />
                                        </SelectTrigger>
                                    </FormControl>
                                    <SelectContent className="rounded-2xl">
                                        <SelectItem value="NONE" className="font-bold">Sole
                                            Owner</SelectItem>
                                        <SelectItem value="PARTNERED"
                                            className="font-bold">Partnership</SelectItem>
                                    </SelectContent>
                                </Select>
                                <FormMessage />
                            </FormItem>)}
                        />

                        {watchPartnership === 'PARTNERED' && (<FormField
                            control={form.control}
                            name="myPercentage"
                            render={({ field }) => (
                                <FormItem className="space-y-1.5 animate-in fade-in slide-in-from-top-2">
                                    <FormLabel
                                        className="text-[10px] font-black uppercase tracking-[0.1em] text-muted-foreground px-1">My
                                        Share (%)</FormLabel>
                                    <FormControl>
                                        <Input type="number" placeholder="50"
                                            className="h-14 rounded-2xl border-slate-100 bg-white px-5 font-bold shadow-sm" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>)}
                        />)}
                    </div>
                </div>

                {/* Specification Grid */}
                <div className="space-y-6">
                    <div className="flex items-center gap-2">
                        <div className="h-4 w-1 bg-primary rounded-full" />
                        <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">Specifications</h3>
                    </div>

                    <div className="grid grid-cols-2 gap-5">
                        <FormField
                            control={form.control}
                            name="weight"
                            render={({ field }) => (<FormItem className="space-y-1.5">
                                <FormLabel
                                    className="text-[10px] font-black uppercase tracking-[0.1em] text-muted-foreground px-1">Weight
                                    (ct)</FormLabel>
                                <FormControl>
                                    <Input type="number" step="0.01" placeholder="0.00"
                                        className="h-14 rounded-2xl border-slate-100 bg-white px-5 font-bold shadow-sm" {...field} />
                                </FormControl>
                            </FormItem>)}
                        />
                        <FormField
                            control={form.control}
                            name="color"
                            render={({ field }) => (<FormItem className="space-y-1.5">
                                <FormLabel
                                    className="text-[10px] font-black uppercase tracking-[0.1em] text-muted-foreground px-1">Color
                                    Shade</FormLabel>
                                <FormControl>
                                    <Input placeholder="e.g. Cornflower"
                                        className="h-14 rounded-2xl border-slate-100 bg-white px-5 font-bold shadow-sm" {...field} />
                                </FormControl>
                            </FormItem>)}
                        />
                    </div>
                </div>

                {/* Acquisition Details */}
                <div className="space-y-6">
                    <div className="flex items-center gap-2">
                        <div className="h-4 w-1 bg-primary rounded-full" />
                        <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">Acquisition</h3>
                    </div>

                    <div className="grid grid-cols-1 gap-5">
                        <div className="grid grid-cols-2 gap-4">
                            <FormField
                                control={form.control}
                                name="purchasePrice"
                                render={({ field }) => (<FormItem className="space-y-1.5">
                                    <FormLabel
                                        className="text-[10px] font-black uppercase tracking-[0.1em] text-muted-foreground px-1">Cost
                                        Price ($)</FormLabel>
                                    <FormControl>
                                        <Input type="number" placeholder="0"
                                            className="h-14 rounded-2xl border-slate-100 bg-white px-5 font-bold shadow-sm" {...field} />
                                    </FormControl>
                                </FormItem>)}
                            />
                            <FormField
                                control={form.control}
                                name="purchaseDate"
                                render={({ field }) => (<FormItem className="space-y-1.5">
                                    <FormLabel
                                        className="text-[10px] font-black uppercase tracking-[0.1em] text-muted-foreground px-1">Date</FormLabel>
                                    <FormControl>
                                        <Input type="date"
                                            className="h-14 rounded-2xl border-slate-100 bg-white px-5 font-bold shadow-sm" {...field} />
                                    </FormControl>
                                </FormItem>)}
                            />
                        </div>

                        <FormField
                            control={form.control}
                            name="location"
                            render={({ field }) => (<FormItem className="space-y-1.5">
                                <FormLabel
                                    className="text-[10px] font-black uppercase tracking-[0.1em] text-muted-foreground px-1">Current
                                    Location</FormLabel>
                                <FormControl>
                                    <Input placeholder="e.g. Dubai Safe Box"
                                        className="h-14 rounded-2xl border-slate-100 bg-white px-5 font-bold shadow-sm" {...field} />
                                </FormControl>
                            </FormItem>)}
                        />
                    </div>
                </div>

                {/* Certificate Analysis */}
                <div className="space-y-6">
                    <div className="flex items-center gap-2">
                        <div className="h-4 w-1 bg-primary rounded-full" />
                        <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">Certification
                            (Optional)</h3>
                    </div>
                    <p className="text-[9px] text-muted-foreground">Certificate image will be automatically
                        compressed to reduce file size.</p>

                    <div className="space-y-4">
                        {!certImage ? (<label
                            className="w-full h-32 rounded-[2rem] border-2 border-dashed border-slate-100 dark:border-slate-800 bg-white flex flex-col items-center justify-center gap-2 cursor-pointer transition-all hover:bg-slate-50">
                            <ImagePlus className="h-6 w-6 text-muted-foreground" />
                            <span
                                className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Upload Lab Report</span>
                            <input type="file" className="hidden" accept="image/*"
                                onChange={(e) => handleImageUpload(e, 'cert')} />
                        </label>) : (<div
                            className="relative w-full aspect-[4/3] rounded-[2rem] overflow-hidden border border-slate-100">
                            <img src={certImage} className="w-full h-full object-cover" alt="Certificate" />
                            <button
                                type="button"
                                onClick={() => setCertImage(null)}
                                className="absolute top-4 right-4 p-2 rounded-full bg-black/60 text-white shadow-lg"
                            >
                                <X className="h-4 w-4" />
                            </button>
                        </div>)}

                        <FormField
                            control={form.control}
                            name="certificateCost"
                            render={({ field }) => (<FormItem className="space-y-1.5">
                                <FormLabel
                                    className="text-[10px] font-black uppercase tracking-[0.1em] text-muted-foreground px-1">Lab
                                    Fees ($)</FormLabel>
                                <FormControl>
                                    <Input type="number" placeholder="0"
                                        className="h-14 rounded-2xl border-slate-100 bg-white px-5 font-bold shadow-sm" {...field} />
                                </FormControl>
                            </FormItem>)}
                        />
                    </div>
                </div>
            </div>

            {/* Sticky Action Footer */}
            <div
                className="fixed bottom-0 left-0 right-0 p-6 md:pb-6 pb-[calc(1.5rem+env(safe-area-inset-bottom,20px)+4rem)] bg-white/90 backdrop-blur-xl border-t border-slate-100 shadow-[0_-10px_40px_rgba(0,0,0,0.05)] z-30">
                <div className="max-w-lg mx-auto">
                    <PrimaryButton type="submit" disabled={isSubmitting}
                        className="h-16 rounded-[2rem] text-base font-black uppercase tracking-widest shadow-primary/20 shadow-xl">
                        {isSubmitting ? (<div className="flex items-center gap-3">
                            <div
                                className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            Processing...
                        </div>) : submitLabel}
                    </PrimaryButton>
                </div>
            </div>
        </form>
    </Form>)
}

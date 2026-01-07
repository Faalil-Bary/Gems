'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { LogIn, User, Lock, Loader2 } from 'lucide-react'
import { useAuth } from './auth-context'
import { PrimaryButton } from '@/components/ui/primary-button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { api } from '@/lib/api'

const loginSchema = z.object({
    username: z.string().min(1, 'Username is required'),
    password: z.string().min(1, 'Password is required'),
})

type LoginValues = z.infer<typeof loginSchema>

export function LoginForm() {
    const { login } = useAuth()
    const [loginError, setLoginError] = useState<string | null>(null)
    const [isSubmitting, setIsSubmitting] = useState(false)

    const { register, handleSubmit, formState: { errors } } = useForm<LoginValues>({
        resolver: zodResolver(loginSchema),
        defaultValues: {
            username: '',
            password: '',
        },
    })

    const onSubmit = async (data: LoginValues) => {
        try {
            setLoginError(null)
            setIsSubmitting(true)
            const response = await api.auth.login(data)
            login(response.access_token)
        } catch (err: any) {
            setLoginError(err.message || 'Invalid credentials. Please try again.')
        } finally {
            setIsSubmitting(false)
        }
    }

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8 w-full max-w-sm p-2">
            <div className="space-y-6">
                {loginError && (
                    <div className="p-4 rounded-2xl bg-rose-50 border border-rose-100 text-rose-600 text-xs font-bold animate-in fade-in slide-in-from-top-2">
                        {loginError}
                    </div>
                )}

                <div className="space-y-2.5">
                    <Label htmlFor="username" className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">
                        Business Username
                    </Label>
                    <div className="relative group">
                        <User className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground transition-colors group-focus-within:text-emerald-600" />
                        <Input
                            id="username"
                            placeholder="Enter username"
                            autoComplete="username"
                            className="pl-12 h-14 rounded-2xl bg-white border-slate-100 shadow-sm focus:border-emerald-500/30 focus:bg-white dark:bg-slate-900/50 dark:border-slate-800 transition-all font-bold"
                            {...register('username')}
                        />
                    </div>
                    {errors.username && (
                        <p className="text-[10px] text-rose-500 font-black uppercase tracking-tighter ml-1">{errors.username.message}</p>
                    )}
                </div>

                <div className="space-y-2.5">
                    <Label htmlFor="password" className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">
                        Security Password
                    </Label>
                    <div className="relative group">
                        <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground transition-colors group-focus-within:text-emerald-600" />
                        <Input
                            id="password"
                            type="password"
                            placeholder="••••••••"
                            autoComplete="current-password"
                            className="pl-12 h-14 rounded-2xl bg-white border-slate-100 shadow-sm focus:border-emerald-500/30 focus:bg-white dark:bg-slate-900/50 dark:border-slate-800 transition-all font-bold"
                            {...register('password')}
                        />
                    </div>
                    {errors.password && (
                        <p className="text-[10px] text-rose-500 font-black uppercase tracking-tighter ml-1">{errors.password.message}</p>
                    )}
                </div>
            </div>

            <div className="pt-2">
                <PrimaryButton type="submit" className="h-16 text-lg" disabled={isSubmitting}>
                    {isSubmitting ? (
                        <Loader2 className="h-5 w-5 animate-spin mr-3" />
                    ) : (
                        <LogIn className="h-5 w-5 mr-3 stroke-[2.5]" />
                    )}
                    {isSubmitting ? 'Authenticating...' : 'Authenticate'}
                </PrimaryButton>
            </div>

            <p className="text-center text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground/40 pt-6">
                Privileged Access Only
            </p>
        </form>
    )
}
